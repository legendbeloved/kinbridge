"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { demoStudents } from "@/lib/demo-data";
import { saveIssuedDocument } from "@/lib/issued-documents";
import {
  allowanceSeconds,
  attemptFor,
  clearDraft,
  draftFor,
  extraTimePercent,
  findPaper,
  formatClock,
  isReleased,
  paperRelease,
  passed,
  saveAttempt,
  saveDraft,
  scoreAttempt,
  secondsLeft,
  type CbtAttempt,
} from "@/lib/cbt";

const STUDENT_ID = "s1";

export default function TakeTestPage({ params }: { params: { id: string } }) {
  const paper = findPaper(params.id);
  const student = demoStudents.find((item) => item.id === STUDENT_ID)!;
  const [ready, setReady] = useState(false);
  const [practice, setPractice] = useState(false);
  const [attempt, setAttempt] = useState<CbtAttempt | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Array<number | null>>([]);
  const [flagged, setFlagged] = useState<number[]>([]);
  const [startedAt, setStartedAt] = useState<string | null>(null);
  const [left, setLeft] = useState<number | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [marksheet, setMarksheet] = useState<string | null>(null);
  const answersRef = useRef(answers);
  const done = useRef(false);
  answersRef.current = answers;

  useEffect(() => {
    if (!paper) return;
    const practiceMode = new URLSearchParams(window.location.search).get("mode") === "practice";
    setPractice(practiceMode);
    const existing = practiceMode ? null : attemptFor(STUDENT_ID, paper.id);
    if (existing) {
      setAttempt(existing);
      setReady(true);
      return;
    }
    const draft = draftFor(STUDENT_ID, paper.id, practiceMode);
    const empty = paper.questions.map(() => null as number | null);
    if (draft && draft.answers.length === paper.questions.length) {
      setAnswers(draft.answers);
      setFlagged(draft.flagged);
      setIndex(Math.min(draft.index, paper.questions.length - 1));
      setStartedAt(draft.startedAt);
    } else {
      setAnswers(empty);
      setStartedAt(new Date().toISOString());
    }
    setReady(true);
  }, [paper]);

  useEffect(() => {
    if (!ready || attempt || !paper || !startedAt) return;
    saveDraft({
      paperId: paper.id,
      studentId: STUDENT_ID,
      practice,
      answers,
      flagged,
      index,
      startedAt,
    });
  }, [ready, attempt, paper, practice, answers, flagged, index, startedAt]);

  const allowance = paper ? allowanceSeconds(paper, STUDENT_ID) : 0;

  function finish(force: boolean) {
    if (!paper || done.current) return;
    const current = answersRef.current;
    const blanks = current.filter((answer) => answer === null).length;
    if (!force && blanks > 0 && !confirming) {
      setConfirming(true);
      return;
    }
    done.current = true;
    const { score, max } = scoreAttempt(paper, current);
    const recorded: CbtAttempt = {
      id: crypto.randomUUID(),
      paperId: paper.id,
      studentId: STUDENT_ID,
      answers: current,
      score,
      max,
      submittedAt: new Date().toISOString(),
      released: practice ? false : paperRelease(paper.id) === "immediate",
    };
    clearDraft(STUDENT_ID, paper.id, practice);
    if (!practice) saveAttempt(recorded);
    setAttempt(recorded);
  }

  useEffect(() => {
    if (!ready || attempt || !startedAt || !paper) return;
    const tick = () => {
      const remaining = secondsLeft(startedAt, allowance);
      setLeft(remaining);
      if (remaining <= 0) finish(true);
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [ready, attempt, startedAt, allowance, paper]);

  const question = paper?.questions[index];
  const blankCount = useMemo(() => answers.filter((answer) => answer === null).length, [answers]);
  const extra = extraTimePercent(STUDENT_ID);

  if (!paper) notFound();
  if (paper.className !== student.className) notFound();
  if (!ready) return <div className="max-w-2xl h-40" />;

  if (attempt && practice) {
    const ok = passed(attempt);
    return (
      <div className="max-w-2xl">
        <p className="text-sm text-marigold mb-2">Practice — not recorded</p>
        <h1 className="font-display font-semibold text-2xl mb-6">{paper.title}</h1>
        <div className="glass-panel p-6 mb-6">
          <p className="text-sm text-ink/60 dark:text-mist/60">Practice score</p>
          <p className={`font-display font-semibold text-4xl mt-1 ${ok ? "text-sage" : "text-ember"}`}>{attempt.score} / {attempt.max}</p>
          <p className="mt-2 text-sm">This sitting stays on this screen. It is not on your record or your parent&apos;s.</p>
        </div>
        <Review paper={paper} attempt={attempt} />
      </div>
    );
  }

  if (attempt && !isReleased(attempt)) {
    return (
      <div className="max-w-2xl">
        <h1 className="font-display font-semibold text-2xl mb-4">{paper.title}</h1>
        <div className="glass-panel p-6">
          <p className="font-medium">Submitted. Your teacher will release the score.</p>
          <p className="text-sm text-ink/60 dark:text-mist/60 mt-2">The mark is stored. It appears on your results once it is released.</p>
        </div>
      </div>
    );
  }

  if (attempt) {
    const ok = passed(attempt);
    return (
      <div className="max-w-2xl">
        <p className="text-sm text-ink/60 dark:text-mist/60 mb-2">{paper.subject}</p>
        <h1 className="font-display font-semibold text-2xl mb-6">{paper.title}</h1>
        <div className="glass-panel p-6 mb-6">
          <p className="text-sm text-ink/60 dark:text-mist/60">Your score</p>
          <p className={`font-display font-semibold text-4xl mt-1 ${ok ? "text-sage" : "text-ember"}`}>{attempt.score} / {attempt.max}</p>
          <p className="mt-2 text-sm">{ok ? "Passed. This result is now on your record." : "Recorded. This is below the pass mark of half the questions."}</p>
          <div className="mt-4 flex flex-wrap gap-3 items-center">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                const token = crypto.randomUUID().replace(/-/g, "").slice(0, 12);
                saveIssuedDocument({
                  id: crypto.randomUUID(),
                  studentId: student.id,
                  studentName: `${student.firstName} ${student.lastName}`,
                  docType: "marksheet",
                  issuedAt: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
                  qrToken: token,
                });
                setMarksheet(token);
              }}
            >
              Download marksheet
            </Button>
            {marksheet && <p className="text-sm">Code <span className="font-mono">{marksheet}</span> is in your documents.</p>}
          </div>
        </div>
        <Review paper={paper} attempt={attempt} />
        <Link href="/student/results" className="text-sm text-bridgewater dark:text-bridgewaterDark hover:underline">
          See it with your other results
        </Link>
      </div>
    );
  }

  if (!question || left === null) return null;
  const selected = answers[index];

  return (
    <div className="max-w-2xl pb-36">
      <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
        <div>
          <p className="text-xs text-ink/50 dark:text-mist/50">{paper.subject}{practice ? " · Practice" : ""}</p>
          <h1 className="font-display font-semibold text-xl">{paper.title}</h1>
          {extra > 0 && <p className="text-xs text-ink/60 dark:text-mist/60 mt-1">Extra time is on.</p>}
          <p className="text-xs text-ink/50 dark:text-mist/50 mt-1">Your answers are saved on this device.</p>
        </div>
        <p className={`text-sm font-medium tabular-nums ${left < 120 ? "text-ember" : ""}`}>{formatClock(left)}</p>
      </div>
      <div className="lg:grid lg:grid-cols-[4.5rem_1fr] lg:gap-6">
        <div className="flex lg:flex-col flex-wrap gap-2 mb-4 lg:mb-0" aria-label="Questions">
          {paper.questions.map((item, position) => {
            const answered = answers[position] !== null;
            const current = position === index;
            const flag = flagged.includes(position);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => { setIndex(position); setConfirming(false); }}
                className={`h-11 w-11 rounded-md border text-sm ${
                  current ? "bg-marigold border-marigold text-ink" : answered ? "border-sage text-sage" : "border-ink/20 dark:border-mist/20"
                } ${flag ? "ring-2 ring-ember" : ""}`}
                aria-label={`Question ${position + 1}`}
              >
                {position + 1}
              </button>
            );
          })}
        </div>
        <fieldset>
          <legend className="font-display text-lg mb-4">{question.prompt}</legend>
          <div className="grid gap-2">
            {question.options.map((option, optionIndex) => {
              const active = selected === optionIndex;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setAnswers((current) => current.map((answer, position) => (position === index ? optionIndex : answer)));
                    setConfirming(false);
                  }}
                  className={`min-h-12 text-left px-4 py-3 rounded-md border text-sm ${
                    active ? "border-marigold bg-marigold/15" : "border-ink/15 dark:border-mist/15"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className="mt-4 text-sm underline"
            onClick={() => setFlagged((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index])}
          >
            {flagged.includes(index) ? "Flagged" : "Flag this question"}
          </button>
        </fieldset>
      </div>
      <div className="fixed bottom-14 lg:bottom-0 inset-x-0 lg:left-60 z-30 border-t border-ink/10 dark:border-mist/10 bg-mist/95 dark:bg-ink/95 backdrop-blur-glass">
        <div className="max-w-2xl mx-auto p-3 flex flex-wrap items-center gap-2">
          <Button type="button" variant="secondary" disabled={index === 0} onClick={() => { setIndex((value) => value - 1); setConfirming(false); }}>
            Back
          </Button>
          {index < paper.questions.length - 1 ? (
            <Button type="button" variant="secondary" onClick={() => { setIndex((value) => value + 1); setConfirming(false); }}>
              Next
            </Button>
          ) : null}
          <span className={`text-sm font-medium tabular-nums sm:ml-auto ${left < 120 ? "text-ember" : ""}`}>{formatClock(left)}</span>
          <Button type="button" onClick={() => finish(false)}>
            {confirming ? "Submit anyway" : "Submit"}
          </Button>
          {confirming && (
            <p className="w-full text-xs text-ember">{blankCount} question{blankCount === 1 ? "" : "s"} still blank. Submit keeps those as unanswered.</p>
          )}
        </div>
      </div>
    </div>
  );
}

function Review({ paper, attempt }: { paper: NonNullable<ReturnType<typeof findPaper>>; attempt: CbtAttempt }) {
  return (
    <ol className="space-y-3 mb-6">
      {paper.questions.map((item, position) => {
        const chosen = attempt.answers[position];
        const correct = chosen === item.answer;
        return (
          <li key={item.id} className="glass-panel p-4">
            <p className="text-sm font-medium">{position + 1}. {item.prompt}</p>
            <p className={`text-sm mt-2 ${correct ? "text-sage" : "text-ember"}`}>
              {correct ? "Correct" : `The answer is ${item.options[item.answer]}`}
              {chosen !== null && chosen !== undefined ? ` · You chose ${item.options[chosen] ?? "—"}` : " · Not answered"}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
