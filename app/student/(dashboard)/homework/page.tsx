"use client";

import { useState } from "react";
import { demoStudents, demoHomework } from "@/lib/demo-data";

const STUDENT_ID = "s1";

export default function StudentHomeworkPage() {
  const student = demoStudents.find((s) => s.id === STUDENT_ID)!;
  const relevant = demoHomework.filter((h) => h.className === `${student.className}-${student.section}`);
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});

  return (
    <div className="max-w-xl">
      <h1 className="font-display font-semibold text-2xl mb-6">Homework</h1>

      <ul className="space-y-3">
        {relevant.map((h) => {
          const isDone = submitted[h.id];
          return (
            <li key={h.id} className="glass-panel p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-medium text-sm">{h.title}</p>
                <p className="text-xs text-ink/60 dark:text-mist/60">{h.subject} · due {h.dueDate}</p>
              </div>
              <button
                onClick={() => setSubmitted((prev) => ({ ...prev, [h.id]: !prev[h.id] }))}
                className={`shrink-0 text-xs px-3 py-2 rounded-full font-medium transition-colors ${
                  isDone
                    ? "bg-sage/20 text-sage dark:text-sageDark"
                    : "bg-ink/5 dark:bg-mist/10 text-ink/60 dark:text-mist/60 hover:bg-marigold/15 hover:text-marigold"
                }`}
              >
                {isDone ? "Submitted ✓" : "Mark as submitted"}
              </button>
            </li>
          );
        })}
        {relevant.length === 0 && (
          <p className="text-sm text-ink/50 dark:text-mist/50">Nothing assigned right now.</p>
        )}
      </ul>
    </div>
  );
}
