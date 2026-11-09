"use client";

import { useParentStore } from "@/lib/parent-store";
import { demoStudents, demoHomework } from "@/lib/demo-data";

const PARENT_PHONE = "9845012345";

export default function ParentHomeworkPage() {
  const { selectedChildId } = useParentStore();
  const myChildren = demoStudents.filter((s) => s.parentPhone === PARENT_PHONE);
  const child = demoStudents.find((s) => s.id === selectedChildId) ?? myChildren[0]!;
  const relevant = demoHomework.filter((h) => h.className === `${child.className}-${child.section}`);

  return (
    <div className="max-w-xl">
      <h1 className="font-display font-semibold text-2xl mb-6">{child.firstName}&apos;s homework</h1>
      <ul className="space-y-3">
        {relevant.map((h) => (
          <li key={h.id} className="glass-panel p-4">
            <p className="font-medium text-sm">{h.title}</p>
            <p className="text-xs text-ink/60 dark:text-mist/60 mt-1">
              {h.subject} · due {h.dueDate} · {h.submittedCount}/{h.totalCount} submitted in class
            </p>
          </li>
        ))}
        {relevant.length === 0 && (
          <p className="text-sm text-ink/50 dark:text-mist/50">Nothing assigned right now.</p>
        )}
      </ul>
    </div>
  );
}
