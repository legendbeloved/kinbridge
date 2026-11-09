"use client";

import { useEffect, useState } from "react";
import { demoStudents, demoTeachers } from "@/lib/demo-data";
import { cbtPapers, isReleased, readAttempts, releaseAttempt, type CbtAttempt } from "@/lib/cbt";

const TEACHER_ID = "t1";

export default function TeacherTestsPage() {
  const teacher = demoTeachers.find((item) => item.id === TEACHER_ID)!;
  const classes = [...new Set(teacher.sectionsTeaching.map((section) => section.split("-")[0] ?? ""))];
  const papers = cbtPapers.filter((paper) => classes.includes(paper.className) && paper.subject === teacher.subject);
  const [attempts, setAttempts] = useState<CbtAttempt[]>([]);
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  function refresh() {
    setAttempts(readAttempts());
  }

  useEffect(() => {
    refresh();
  }, []);

  return (
    <div className="max-w-3xl">
      <h1 className="font-display font-semibold text-2xl mb-1">Computer-based tests</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-6">
        Scores land here as soon as a student submits. Release a held score when families should see it.
      </p>
      <div className="space-y-8">
        {papers.map((paper) => {
          const rows = attempts.filter((attempt) => attempt.paperId === paper.id);
          const analysis = paper.questions
            .map((question, position) => ({
              question,
              position,
              correct: rows.filter((attempt) => attempt.answers[position] === question.answer).length,
            }))
            .sort((left, right) => left.correct - right.correct || left.position - right.position);
          return (
            <section key={paper.id}>
              <h2 className="font-display font-medium text-lg">{paper.title}</h2>
              <p className="text-sm text-ink/60 dark:text-mist/60 mb-3">{paper.questions.length} questions · pass mark is half</p>
              <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10 mb-4">
                {rows.map((attempt) => {
                  const student = demoStudents.find((item) => item.id === attempt.studentId);
                  return (
                    <div key={attempt.id} className="flex flex-wrap items-center justify-between gap-2 p-4 text-sm">
                      <span>{student ? `${student.firstName} ${student.lastName}` : "Student"}</span>
                      <span className="flex items-center gap-3">
                        <span className="font-medium">{attempt.score} / {attempt.max}</span>
                        {isReleased(attempt) ? (
                          <span className="text-sage">Released</span>
                        ) : (
                          <button
                            type="button"
                            className="underline"
                            onClick={() => {
                              releaseAttempt(attempt.studentId, attempt.paperId);
                              refresh();
                            }}
                          >
                            Release to families
                          </button>
                        )}
                      </span>
                    </div>
                  );
                })}
                {rows.length === 0 && <p className="p-4 text-sm text-ink/50 dark:text-mist/50">No one has submitted yet.</p>}
              </div>
              <div className="space-y-2">
                {analysis.map((item) => {
                  const key = `${paper.id}-${item.position}`;
                  const open = openQuestion === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setOpenQuestion(open ? null : key)}
                      className="glass-panel p-4 w-full text-left"
                    >
                      <span className="flex flex-wrap justify-between gap-2 text-sm">
                        <span>{item.position + 1}. {item.question.prompt}</span>
                        <span className="font-medium">{item.correct} of {rows.length} correct</span>
                      </span>
                      {open && (
                        <span className="block mt-3 space-y-1 text-xs text-ink/70 dark:text-mist/70">
                          {item.question.options.map((option, optionIndex) => {
                            const count = rows.filter((attempt) => attempt.answers[item.position] === optionIndex).length;
                            return <span key={option} className="block">{option} · {count}</span>;
                          })}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
        {papers.length === 0 && <p className="text-sm text-ink/50 dark:text-mist/50">None of your subjects have an open computer-based test.</p>}
      </div>
    </div>
  );
}
