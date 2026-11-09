"use client";

import { useEffect, useState } from "react";
import { demoStudents } from "@/lib/demo-data";
import { cbtPapers, isReleased, paperRelease, readAttempts, setPaperRelease, type CbtAttempt, type ReleaseMode } from "@/lib/cbt";

export default function AdminTestsPage() {
  const [attempts, setAttempts] = useState<CbtAttempt[]>([]);
  const [modes, setModes] = useState<Record<string, ReleaseMode>>({});

  useEffect(() => {
    setAttempts(readAttempts());
    const next: Record<string, ReleaseMode> = {};
    for (const paper of cbtPapers) next[paper.id] = paperRelease(paper.id);
    setModes(next);
  }, []);

  return (
    <div className="max-w-3xl">
      <h1 className="font-display font-semibold text-2xl mb-1">Computer-based tests</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-6">
        Choose whether a paper shows the score immediately or waits for the teacher to release it.
      </p>
      <div className="space-y-6">
        {cbtPapers.map((paper) => {
          const rows = attempts.filter((attempt) => attempt.paperId === paper.id);
          const mode = modes[paper.id] ?? "immediate";
          return (
            <section key={paper.id}>
              <div className="flex flex-wrap items-end justify-between gap-3 mb-3">
                <div>
                  <h2 className="font-display font-medium text-lg">{paper.title}</h2>
                  <p className="text-sm text-ink/60 dark:text-mist/60">{paper.className} · {paper.subject}</p>
                </div>
                <select
                  value={mode}
                  onChange={(event) => {
                    const next = event.target.value === "hold" ? "hold" : "immediate";
                    setPaperRelease(paper.id, next);
                    setModes((current) => ({ ...current, [paper.id]: next }));
                  }}
                  className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm"
                >
                  <option value="immediate">Show the score immediately</option>
                  <option value="hold">Hold for the teacher</option>
                </select>
              </div>
              <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10">
                {rows.map((attempt) => {
                  const student = demoStudents.find((item) => item.id === attempt.studentId);
                  return (
                    <div key={attempt.id} className="flex flex-wrap items-center justify-between gap-2 p-4 text-sm">
                      <div>
                        <p>{student ? `${student.firstName} ${student.lastName}` : "Student"}</p>
                        <p className="text-xs text-ink/50 dark:text-mist/50">{new Date(attempt.submittedAt).toLocaleString()}</p>
                      </div>
                      <span className="font-medium">{attempt.score} / {attempt.max} · {isReleased(attempt) ? "Released" : "Held"}</span>
                    </div>
                  );
                })}
                {rows.length === 0 && <p className="p-4 text-sm text-ink/50 dark:text-mist/50">No submissions yet.</p>}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
