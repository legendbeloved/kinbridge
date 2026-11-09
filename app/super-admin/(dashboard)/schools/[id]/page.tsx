"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/Button";
import { GlassSeal } from "@/components/GlassSeal";
import { demoSchools, type School } from "@/lib/demo-data";

const statusStyles: Record<string, string> = {
  approved: "text-sage dark:text-sageDark",
  pending: "text-marigold",
  suspended: "text-ember",
};

export default function SchoolDetailPage({ params }: { params: { id: string } }) {
  const initial = demoSchools.find((s) => s.id === params.id);
  const [school, setSchool] = useState<School | undefined>(initial);
  const [busy, setBusy] = useState(false);
  const [justActed, setJustActed] = useState<"approved" | "suspended" | "reactivated" | null>(null);

  if (!initial || !school) notFound();

  function act(next: School["status"], label: typeof justActed) {
    setBusy(true);
    // In production: calls an approve-school Edge Function — flips schools.status,
    // stamps approved_by/approved_at, and (for new approvals) creates the first
    // school_admin user, per schema.sql and architecture.md.
    setTimeout(() => {
      setSchool((prev) =>
        prev
          ? {
              ...prev,
              status: next,
              approvedAt:
                next === "approved"
                  ? new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
                  : prev.approvedAt,
            }
          : prev
      );
      setBusy(false);
      setJustActed(label);
    }, 600);
  }

  return (
    <div className="max-w-lg">
      <Link href="/super-admin/schools" className="text-sm text-bridgewater dark:text-bridgewaterDark hover:underline">
        ← All schools
      </Link>

      <div className="flex items-center gap-4 mt-4 mb-8">
        <GlassSeal size={56} glowing={school.status === "approved"} />
        <div>
          <h1 className="font-display font-semibold text-2xl">{school.name}</h1>
          <p className={`text-sm capitalize font-medium ${statusStyles[school.status]}`}>{school.status}</p>
        </div>
      </div>

      <div className="glass-panel p-6 space-y-3 mb-6 text-sm">
        <Row label="City" value={school.city} />
        <Row label="Board" value={school.boardType} />
        <Row label="Contact" value={school.contactName} />
        <Row label="Phone" value={school.contactPhone} />
        <Row label="Requested" value={school.requestedAt} />
        {school.approvedAt && <Row label="Approved" value={school.approvedAt} />}
        <Row label="Students" value={school.studentCount > 0 ? school.studentCount.toLocaleString("en-IN") : "Not yet onboarded"} />
      </div>

      {justActed && (
        <p className="text-sm text-sage dark:text-sageDark mb-4">
          {justActed === "approved" && "Approved — a School Admin login has been created and the office will get an email with setup steps."}
          {justActed === "suspended" && "Suspended — this school's admin, teacher, student, and parent logins are now blocked."}
          {justActed === "reactivated" && "Reactivated — access is restored."}
        </p>
      )}

      <div className="flex gap-3">
        {school.status === "pending" && (
          <Button onClick={() => act("approved", "approved")} loading={busy}>Approve school</Button>
        )}
        {school.status === "approved" && (
          <Button onClick={() => act("suspended", "suspended")} loading={busy} variant="destructive">Suspend</Button>
        )}
        {school.status === "suspended" && (
          <Button onClick={() => act("approved", "reactivated")} loading={busy}>Reactivate</Button>
        )}
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-ink/10 dark:border-mist/10 last:border-0 pb-3 last:pb-0">
      <span className="text-ink/60 dark:text-mist/60">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
