"use client";

import { useEffect, useState } from "react";
import { demoStudents } from "@/lib/demo-data";
import { findPaper, isReleased, papersForClass, readAttempts, type CbtAttempt } from "@/lib/cbt";
import { useParentStore } from "@/lib/parent-store";

export default function ParentTestsPage() {
  const { selectedChildId } = useParentStore();
  const [attempts, setAttempts] = useState<Record<string, CbtAttempt | null>>({});

  const child = demoStudents.find((s) => s.id === selectedChildId);
  const papers = child ? papersForClass(child.className) : [];

  useEffect(() => {
    if (!child) return;
    const next: Record<string, CbtAttempt | null> = {};
    for (const paper of papersForClass(child.className)) {
      next[paper.id] = readAttempts().find((a) => a.studentId === child.id && a.paperId === paper.id) ?? null;
    }
    setAttempts(next);
  }, [child]);

  if (!child) {
    return (
      <div className="max-w-2xl">
        <h1 className="font-display font-semibold text-2xl mb-1">Tests</h1>
        <p className="text-sm text-ink/50 dark:text-mist/50">Select a child to view their test results.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-display font-semibold text-2xl mb-1">{child.firstName}'s tests</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-6">
        Computer-based test results and practice attempts
      </p>

      <div className="space-y-3">
        {papers.map((paper) => {
          const attempt = attempts[paper.id];
          const visible = attempt && isReleased(attempt);

          return (
            <div key={paper.id} className="glass-panel p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{paper.title}</p>
                  <p className="text-sm text-ink/60 dark:text-mist/60 mt-1">
                    {paper.subject} · {paper.questions.length} questions · {paper.durationMinutes} min
                  </p>
                </div>
                {visible ? (
                  <div className="text-right">
                    <p className={`font-display font-semibold text-xl ${
                      attempt && attempt.score / attempt.max >= 0.5 ? "text-sage" : "text-ember"
                    }`}>
                      {attempt?.score} / {attempt?.max}
                    </p>
                    <p className="text-xs text-ink/60 dark:text-mist/60 mt-1">
                      {new Date(attempt?.submittedAt ?? "").toLocaleDateString()}
                    </p>
                  </div>
                ) : attempt ? (
                  <span className="text-sm text-ink/50 dark:text-mist/50">Score pending release</span>
                ) : (
                  <span className="text-sm text-marigold">Not attempted</span>
                )}
              </div>
              {visible && attempt && (
                <div className="mt-3 pt-3 border-t border-ink/10 dark:border-mist/10">
                  <p className="text-sm text-ink/70 dark:text-mist/70">
                    {attempt.score / attempt.max >= 0.5
                      ? "Passed. This result is on their record."
                      : "Below pass mark. Consider reviewing with your child."}
                  </p>
                </div>
              )}
            </div>
          );
        })}
        {papers.length === 0 && (
          <p className="text-sm text-ink/50 dark:text-mist/50">No computer-based tests are open for {child.firstName}'s class.</p>
        )}
      </div>
    </div>
  );
}
