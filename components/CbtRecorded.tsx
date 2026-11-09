"use client";

import { useEffect, useState } from "react";
import { findPaper, isReleased, passed, readAttempts, type CbtAttempt } from "@/lib/cbt";

export function CbtRecorded({ studentId }: { studentId: string }) {
  const [attempts, setAttempts] = useState<CbtAttempt[]>([]);

  useEffect(() => {
    setAttempts(readAttempts().filter((attempt) => attempt.studentId === studentId && isReleased(attempt)));
  }, [studentId]);

  if (attempts.length === 0) return null;

  return (
    <section className="space-y-3">
      <h2 className="font-display font-medium text-lg">Computer-based tests</h2>
      {attempts.map((attempt) => {
        const paper = findPaper(attempt.paperId);
        const ok = passed(attempt);
        return (
          <div key={attempt.id} className="glass-panel p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-medium text-sm">{paper?.title ?? "Recorded test"}</p>
                <p className="text-xs text-ink/60 dark:text-mist/60 mt-1">
                  {paper?.subject ?? "Test"} · {new Date(attempt.submittedAt).toLocaleString()}
                </p>
              </div>
              <p className={`font-display font-semibold text-xl ${ok ? "text-sage" : "text-ember"}`}>
                {attempt.score} / {attempt.max}
              </p>
            </div>
            <p className="text-sm mt-3 text-ink/70 dark:text-mist/70">
              {ok ? "Passed." : "Recorded. This score is below the pass mark of half the questions."}
            </p>
          </div>
        );
      })}
    </section>
  );
}
