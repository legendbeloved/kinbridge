"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/Button";
import { GlassSeal } from "@/components/GlassSeal";
import { demoStudents, type Student } from "@/lib/demo-data";

const GRADE_ORDER = ["Grade 6", "Grade 7", "Grade 8", "Grade 9"];

function nextGrade(current: string): string | null {
  const i = GRADE_ORDER.indexOf(current);
  if (i === -1 || i === GRADE_ORDER.length - 1) return null; // top grade — graduates instead
  return GRADE_ORDER[i + 1]!;
}

type PromotionBatch = { fromYear: string; toYear: string; count: number; executedAt: string };

export default function PromotionPage() {
  const [roster, setRoster] = useState<Student[]>(demoStudents);
  const [confirming, setConfirming] = useState(false);
  const [running, setRunning] = useState(false);
  const [history, setHistory] = useState<PromotionBatch[]>([]);

  const fromYear = "2026-27";
  const toYear = "2027-28";

  const bySection = useMemo(() => {
    const groups = new Map<string, Student[]>();
    for (const s of roster) {
      if (s.status !== "active") continue; // already-graduated/transferred students aren't part of this year's run
      const key = `${s.className}-${s.section}`;
      groups.set(key, [...(groups.get(key) ?? []), s]);
    }
    return Array.from(groups.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [roster]);

  const eligibleCount = roster.filter((s) => s.status === "active").length;

  function runPromotion() {
    setRunning(true);
    // In production: a bulk update against `students` (class_id/section_id),
    // logged as one row in `promotion_batches` for the audit trail —
    // schema.sql already has that table. This demo updates the in-memory
    // roster on this page only; it won't propagate to the other dashboards
    // built from the static demo data, the same way it will once this reads
    // from a live database instead.
    setTimeout(() => {
      setRoster((prev) =>
        prev.map((s) => {
          if (s.status !== "active") return s;
          const next = nextGrade(s.className);
          return next ? { ...s, className: next } : { ...s, status: "active" as const }; // top grade: no demo students reach this yet
        })
      );
      setHistory((prev) => [
        { fromYear, toYear, count: eligibleCount, executedAt: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) },
        ...prev,
      ]);
      setRunning(false);
      setConfirming(false);
    }, 700);
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-display font-semibold text-2xl mb-1">Promotion</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-8">
        Moves every active student up one grade, keeping their section letter — {fromYear} into {toYear}.
      </p>

      <div className="glass-panel p-5 mb-6">
        <p className="text-sm font-medium mb-4">What will change</p>
        <div className="space-y-2.5">
          {bySection.map(([key, students]) => {
            const [className] = key.split("-");
            const to = nextGrade(className!);
            return (
              <div key={key} className="flex items-center justify-between text-sm">
                <span>{key} <span className="text-ink/40 dark:text-mist/40">({students.length})</span></span>
                <span className="text-ink/40 dark:text-mist/40">→</span>
                <span className={to ? "font-medium text-marigold" : "font-medium text-bridgewater dark:text-bridgewaterDark"}>
                  {to ? `${to}-${key.split("-")[1]}` : "Graduates (alumni)"}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {!confirming ? (
        <Button onClick={() => setConfirming(true)}>Run promotion ({eligibleCount} students)</Button>
      ) : (
        <div className="glass-panel p-5 border-marigold/40">
          <p className="text-sm font-medium mb-1">Promote all {eligibleCount} students as shown above?</p>
          <p className="text-xs text-ink/60 dark:text-mist/60 mb-4">
            This runs once per year, right after final results are in. It can be re-run, but each
            run is logged below.
          </p>
          <div className="flex gap-3">
            <Button onClick={runPromotion} loading={running}>Confirm</Button>
            <Button variant="secondary" onClick={() => setConfirming(false)} disabled={running}>Cancel</Button>
          </div>
        </div>
      )}

      {history.length > 0 && (
        <div className="mt-8">
          <h2 className="font-display font-medium text-lg mb-3">History</h2>
          <ul className="glass-panel divide-y divide-ink/10 dark:divide-mist/10">
            {history.map((h, i) => (
              <li key={i} className="flex items-center gap-4 p-3.5 text-sm">
                <GlassSeal size={28} glowing={false} />
                <span>{h.count} students promoted, {h.fromYear} → {h.toYear} · {h.executedAt}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
