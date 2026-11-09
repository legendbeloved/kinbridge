"use client";

import { useParentStore } from "@/lib/parent-store";
import { demoStudents, demoAttendanceSummary } from "@/lib/demo-data";

const PARENT_PHONE = "9845012345";

export default function ParentAttendancePage() {
  const { selectedChildId } = useParentStore();
  const myChildren = demoStudents.filter((s) => s.parentPhone === PARENT_PHONE);
  const child = demoStudents.find((s) => s.id === selectedChildId) ?? myChildren[0]!;
  const attendance = demoAttendanceSummary[child.id];
  const pct = attendance ? Math.round((attendance.present / attendance.total) * 100) : null;
  const absent = attendance ? attendance.total - attendance.present : null;

  return (
    <div className="max-w-lg">
      <h1 className="font-display font-semibold text-2xl mb-6">{child.firstName}&apos;s attendance</h1>

      <div className="glass-panel p-6 mb-6 text-center">
        <p className="font-display font-semibold text-5xl text-marigold mb-1">
          {pct !== null ? `${pct}%` : "—"}
        </p>
        <p className="text-sm text-ink/60 dark:text-mist/60">
          {attendance ? `${attendance.present} of ${attendance.total} school days` : "No data yet"}
        </p>
      </div>

      {pct !== null && pct < 85 && (
        <div className="glass-panel p-4 border-ember/40 text-sm">
          <p className="text-ember font-medium mb-1">Below the 85% mark</p>
          <p className="text-ink/70 dark:text-mist/70">
            Most schools ask for 85% attendance to sit board-pattern exams without a formal
            exemption. {absent} day{absent === 1 ? "" : "s"} missed so far this term.
          </p>
        </div>
      )}
    </div>
  );
}
