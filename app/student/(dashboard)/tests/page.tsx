"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { demoStudents } from "@/lib/demo-data";
import { attemptFor, isReleased, papersForClass, type CbtAttempt } from "@/lib/cbt";

const STUDENT_ID = "s1";

export default function StudentTestsPage() {
  const student = demoStudents.find((item) => item.id === STUDENT_ID)!;
  const papers = papersForClass(student.className);
  const [attempts, setAttempts] = useState<Record<string, CbtAttempt | null>>({});

  useEffect(() => {
    const next: Record<string, CbtAttempt | null> = {};
    for (const paper of papersForClass(student.className)) next[paper.id] = attemptFor(STUDENT_ID, paper.id);
    setAttempts(next);
  }, [student.className]);

  return (
    <div className="max-w-2xl">
      <h1 className="font-display font-semibold text-2xl mb-1">Tests</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-6">
        Sit the test to record a score. Practice uses the same questions and does not touch your record.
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
                <span className={`text-sm font-medium ${visible ? "text-sage" : "text-marigold"}`}>
                  {visible ? `${attempt.score} / ${attempt.max}` : attempt ? "Waiting for release" : "Open"}
                </span>
              </div>
              <div className="flex flex-wrap gap-3 mt-4">
                <Link href={`/student/tests/${paper.id}`} className="min-h-11 inline-flex items-center px-4 rounded-md bg-marigold text-ink text-sm font-medium">
                  Sit the test
                </Link>
                <Link href={`/student/tests/${paper.id}?mode=practice`} className="min-h-11 inline-flex items-center px-4 rounded-md border border-ink/15 dark:border-mist/15 text-sm">
                  Practice
                </Link>
              </div>
            </div>
          );
        })}
        {papers.length === 0 && (
          <p className="text-sm text-ink/50 dark:text-mist/50">No computer-based test is open for your class.</p>
        )}
      </div>
    </div>
  );
}
