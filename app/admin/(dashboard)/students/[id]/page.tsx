"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/Button";
import { demoStudents, demoAttendanceSummary, demoResults, demoFees, demoResultHistory } from "@/lib/demo-data";
import { ResultTrend } from "@/components/ResultTrend";
import { CbtRecorded } from "@/components/CbtRecorded";
import { CbtExtraTime } from "@/components/CbtExtraTime";
import { StudentIDCard } from "@/components/StudentIDCard";

export default function StudentDetailPage({ params }: { params: { id: string } }) {
  const student = demoStudents.find((s) => s.id === params.id);
  const [summary, setSummary] = useState<string | null>(null);
  const [summarySource, setSummarySource] = useState<"gemini" | "demo" | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [showIdCard, setShowIdCard] = useState(false);

  if (!student) notFound();

  const attendance = demoAttendanceSummary[student.id];
  const results = demoResults[student.id];
  const fee = demoFees[student.id];
  const attendancePct = attendance ? Math.round((attendance.present / attendance.total) * 100) : null;

  async function handleGenerateSummary() {
    setLoadingSummary(true);
    try {
      const res = await fetch("/api/ai/report-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: student!.id }),
      });
      const data = await res.json();
      if (data.summary) {
        setSummary(data.summary);
        setSummarySource(data.source);
      }
    } finally {
      setLoadingSummary(false);
    }
  }

  return (
    <div className="max-w-2xl">
      <Link href="/admin/students" className="text-sm text-bridgewater dark:text-bridgewaterDark hover:underline">
        ← All students
      </Link>

      <div className="flex items-center justify-between mt-4 mb-8">
        <div>
          <h1 className="font-display font-semibold text-2xl">{student.firstName} {student.lastName}</h1>
          <p className="text-ink/60 dark:text-mist/60 text-sm">
            {student.className}-{student.section} · {student.admissionNumber}
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="secondary" onClick={() => setShowIdCard(true)}>ID Card</Button>
          <Link href={`/admin/students/${student.id}/report-card`}>
            <Button variant="secondary">Report Card</Button>
          </Link>
          <Link href={`/admin/documents?student=${student.id}`}>
            <Button variant="secondary">Generate document</Button>
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="glass-panel p-4">
          <p className="text-xs text-ink/60 dark:text-mist/60 mb-1">Attendance</p>
          <p className="font-display font-semibold text-xl">
            {attendancePct !== null ? `${attendancePct}%` : "—"}
          </p>
          {attendance && (
            <p className="text-xs text-ink/50 dark:text-mist/50">{attendance.present} / {attendance.total} days</p>
          )}
        </div>
        <div className="glass-panel p-4">
          <p className="text-xs text-ink/60 dark:text-mist/60 mb-1">Fee status</p>
          <p className={`font-display font-semibold text-xl ${fee?.status === "pending" ? "text-ember" : "text-sage"}`}>
            {fee ? (fee.status === "pending" ? "Pending" : "Paid") : "—"}
          </p>
          {fee && <p className="text-xs text-ink/50 dark:text-mist/50">₹{fee.amount.toLocaleString("en-IN")}</p>}
        </div>
        <div className="glass-panel p-4">
          <p className="text-xs text-ink/60 dark:text-mist/60 mb-1">Parent contact</p>
          <p className="font-medium text-sm">{student.parentName}</p>
          <p className="text-xs text-ink/50 dark:text-mist/50">{student.parentPhone}</p>
        </div>
      </div>

      <CbtExtraTime studentId={student.id} editable />

      <h2 className="font-display font-medium text-lg mb-3">Latest results</h2>
      {results ? (
        <div className="glass-panel p-5 mb-8">
          <div className="space-y-1.5">
            {results.map((r) => (
              <div key={r.subject} className="flex justify-between text-sm">
                <span>{r.subject}</span>
                <span className="font-medium">{r.marks} / {r.max}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-sm text-ink/50 dark:text-mist/50 mb-8">No results published yet.</p>
      )}

      {demoResultHistory[student.id] && (
        <div className="mb-8">
          <ResultTrend history={demoResultHistory[student.id]!} />
        </div>
      )}

      <div className="mb-8">
        <CbtRecorded studentId={student.id} />
      </div>

      {results && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-medium text-lg">AI report summary</h2>
            <Button size="sm" variant="secondary" onClick={handleGenerateSummary} loading={loadingSummary}>
              {summary ? "Regenerate" : "Generate"}
            </Button>
          </div>
          {summary ? (
            <div className="glass-panel p-5">
              <p className="text-sm leading-relaxed">{summary}</p>
              {summarySource === "demo" && (
                <p className="text-xs text-ink/40 dark:text-mist/40 mt-3">
                  Demo mode — set GEMINI_API_KEY to get a live model-generated summary instead.
                </p>
              )}
            </div>
          ) : (
            <p className="text-sm text-ink/50 dark:text-mist/50">
              Turns {student.firstName}&apos;s raw marks into a plain-language note for parents.
            </p>
          )}
        </div>
      )}
      {showIdCard && (
        <StudentIDCard
          studentName={`${student.firstName} ${student.lastName}`}
          admissionNo={student.admissionNumber}
          className={student.className}
          section={student.section}
          dob={student.dob ?? ""}
          onClose={() => setShowIdCard(false)}
        />
      )}
    </div>
  );
}
