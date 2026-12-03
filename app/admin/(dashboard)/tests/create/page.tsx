"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/Button";
import { demoClasses, demoSubjects } from "@/lib/demo-data";
import { findPaper, setPaperRelease } from "@/lib/cbt";
import { readBank, savePaper, ExtendedCbtPaper, BankQuestion } from "@/lib/cbt";

export default function CreateTestPage() {
  const router = useRouter();
  const editing = useSearchParams().get("paper");
  const [step, setStep] = useState(1);
  const [paperId, setPaperId] = useState(editing ?? "");
  const [formData, setFormData] = useState({
    title: "",
    subject: demoSubjects[0] ?? "Mathematics",
    className: demoClasses[0]?.name ?? "Grade 8",
    durationMinutes: 30,
    opensOn: "",
    closesOn: "",
    passMark: 50,
    releaseMode: "immediate" as "immediate" | "hold",
    instructions: "Read each question. You can flag one and come back. The clock submits the paper at zero.",
    shuffleQuestions: false,
    shuffleOptions: false,
    maxAttempts: 1,
    status: "published" as "draft" | "published",
  });
  const [questions, setQuestions] = useState<Array<{
    id: string;
    prompt: string;
    options: [string, string, string, string];
    correctAnswer: number;
  }>>([]);

  function addQuestion() {
    setQuestions([...questions, {
      id: crypto.randomUUID(),
      prompt: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
    }]);
  }

  function updateQuestion(index: number, field: keyof typeof questions[0], value: string | number) {
    const updated = [...questions];
    const row = updated[index];
    if (!row) return;
    updated[index] = { ...row, [field]: value };
    setQuestions(updated);
  }

  function updateOption(questionIndex: number, optionIndex: number, value: string) {
    const updated = [...questions];
    const question = updated[questionIndex];
    if (!question) return;
    const newOptions = [...question.options] as [string, string, string, string];
    newOptions[optionIndex] = value;
    updated[questionIndex] = { ...question, options: newOptions };
    setQuestions(updated);
  }

  function removeQuestion(index: number) {
    setQuestions(questions.filter((_, i) => i !== index));
  }

  useEffect(() => {
    if (!editing) return;
    const existing = findPaper(editing) as ExtendedCbtPaper | undefined;
    if (!existing) return;
    setPaperId(existing.id);
    setFormData({
      title: existing.title,
      subject: existing.subject,
      className: existing.className,
      durationMinutes: existing.durationMinutes,
      opensOn: existing.opensOn,
      closesOn: existing.closesOn ?? "",
      passMark: 50,
      releaseMode: "immediate",
      instructions: existing.instructions ?? "",
      shuffleQuestions: Boolean(existing.shuffleQuestions),
      shuffleOptions: Boolean(existing.shuffleOptions),
      maxAttempts: existing.maxAttempts ?? 1,
      status: existing.status === "draft" ? "draft" : "published",
    });
    setQuestions(existing.questions.map((question) => ({
      id: question.id,
      prompt: question.prompt,
      options: question.options,
      correctAnswer: question.answer,
    })));
  }, [editing]);

  function importBank(subject: string) {
    const rows = readBank().filter((item: BankQuestion) => item.subject === subject);
    setQuestions((current) => [
      ...current,
      ...rows.map((item: BankQuestion) => ({
        id: crypto.randomUUID(),
        prompt: item.prompt,
        options: item.options,
        correctAnswer: item.answer,
      })),
    ]);
  }

  function importRandom(count: number) {
    const pool = readBank().filter((item: BankQuestion) => item.subject === formData.subject);
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, count);
    setQuestions((current) => [
      ...current,
      ...shuffled.map((item: BankQuestion) => ({
        id: crypto.randomUUID(),
        prompt: item.prompt,
        options: item.options,
        correctAnswer: item.answer,
      })),
    ]);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const id = paperId || `cbt-${crypto.randomUUID()}`;
    savePaper({
      id,
      title: formData.title,
      subject: formData.subject,
      className: formData.className,
      durationMinutes: Number(formData.durationMinutes) || 30,
      opensOn: formData.opensOn || new Date().toISOString().slice(0, 10),
      closesOn: formData.closesOn || undefined,
      status: formData.status,
      instructions: formData.instructions,
      shuffleQuestions: formData.shuffleQuestions,
      shuffleOptions: formData.shuffleOptions,
      maxAttempts: formData.maxAttempts,
      questions: questions.map((question) => ({
        id: question.id,
        prompt: question.prompt,
        options: question.options,
        answer: question.correctAnswer,
      })),
    });
    setPaperRelease(id, formData.releaseMode);
    router.push("/admin/tests");
  }

  return (
    <div className="max-w-4xl">
      <Link href="/admin/tests" className="text-sm text-bridgewater dark:text-bridgewaterDark hover:underline">
        ← Back to tests
      </Link>
      <h1 className="font-display font-semibold text-2xl mt-4 mb-1">Create computer-based test</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-6">
        Step {step} of 3: {step === 1 ? "Test details" : step === 2 ? "Add questions" : "Preview"}
      </p>

      {step === 1 && (
        <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="glass-panel p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Test title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Grade 8 Mathematics Mid-term"
              className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Subject</label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
              >
                {demoSubjects.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Class</label>
              <select
                value={formData.className}
                onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
              >
                {demoClasses.map((c) => c.sections.map((s) => (
                  <option key={`${c.name}-${s}`} value={c.name}>{c.name}</option>
                )))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Duration (minutes)</label>
              <input
                type="number"
                min={5}
                max={180}
                value={formData.durationMinutes}
                onChange={(e) => setFormData({ ...formData, durationMinutes: parseInt(e.target.value) || 30 })}
                className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Pass mark (%)</label>
              <input
                type="number"
                min={0}
                max={100}
                value={formData.passMark}
                onChange={(e) => setFormData({ ...formData, passMark: parseInt(e.target.value) || 50 })}
                className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Opens on</label>
              <input
                type="date"
                value={formData.opensOn}
                onChange={(e) => setFormData({ ...formData, opensOn: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Closes on (optional)</label>
              <input
                type="date"
                value={formData.closesOn}
                onChange={(e) => setFormData({ ...formData, closesOn: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Score release mode</label>
            <select
              value={formData.releaseMode}
              onChange={(e) => setFormData({ ...formData, releaseMode: e.target.value as "immediate" | "hold" })}
              className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
            >
              <option value="immediate">Show score immediately after submission</option>
              <option value="hold">Hold score until teacher releases it</option>
            </select>
          </div>

          <label className="block text-sm font-medium mb-2">Instructions students see before they start</label>
          <textarea value={formData.instructions} onChange={(event) => setFormData({ ...formData, instructions: event.target.value })} rows={3} className="w-full px-3 py-2 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm" />
          <div className="flex flex-wrap gap-4 text-sm">
            <label className="min-h-11 flex items-center gap-2"><input type="checkbox" checked={formData.shuffleQuestions} onChange={(event) => setFormData({ ...formData, shuffleQuestions: event.target.checked })} /> Shuffle questions</label>
            <label className="min-h-11 flex items-center gap-2"><input type="checkbox" checked={formData.shuffleOptions} onChange={(event) => setFormData({ ...formData, shuffleOptions: event.target.checked })} /> Shuffle options</label>
            <label className="min-h-11 flex items-center gap-2">Attempts
              <input type="number" min={1} max={3} value={formData.maxAttempts} onChange={(event) => setFormData({ ...formData, maxAttempts: Number(event.target.value) || 1 })} className="h-11 w-16 px-2 rounded-md border border-ink/20 bg-transparent" />
            </label>
          </div>
          <label className="block text-sm">
            <span className="font-medium">Save as</span>
            <select value={formData.status} onChange={(event) => setFormData({ ...formData, status: event.target.value === "draft" ? "draft" : "published" })} className="mt-1 w-full h-11 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm">
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </label>
          <Button type="submit" className="mt-4">Next: Add questions</Button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="glass-panel p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="font-display font-medium text-lg">Questions ({questions.length})</h2>
              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="secondary" size="sm" onClick={() => importBank(formData.subject)}>
                  Import {formData.subject} bank
                </Button>
                <Button type="button" variant="secondary" size="sm" onClick={() => importRandom(5)}>
                  Add 5 random
                </Button>
                <Button type="button" variant="secondary" size="sm" onClick={addQuestion}>
                  + Add question
                </Button>
              </div>
            </div>

            {questions.length === 0 && (
              <p className="text-sm text-ink/50 dark:text-mist/50 mb-4">No questions added yet.</p>
            )}

            {questions.map((q, qIndex) => (
              <div key={q.id} className="border-t border-ink/10 dark:border-mist/10 pt-4 first:pt-0">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="text-sm font-medium">Question {qIndex + 1}</span>
                  <button
                    type="button"
                    onClick={() => removeQuestion(qIndex)}
                    className="text-sm text-ember hover:underline"
                  >
                    Remove
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-ink/60 dark:text-mist/60 mb-1">Question prompt</label>
                    <textarea
                      value={q.prompt}
                      onChange={(e) => updateQuestion(qIndex, "prompt", e.target.value)}
                      placeholder="Enter the question..."
                      rows={2}
                      className="w-full px-3 py-2 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold resize-none"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs text-ink/60 dark:text-mist/60">Options (select the correct one)</label>
                    {q.options.map((opt, optIndex) => (
                      <div key={optIndex} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`correct-${q.id}`}
                          checked={q.correctAnswer === optIndex}
                          onChange={() => updateQuestion(qIndex, "correctAnswer", optIndex)}
                          className="w-4 h-4 accent-marigold"
                        />
                        <input
                          type="text"
                          value={opt}
                          onChange={(e) => updateOption(qIndex, optIndex, e.target.value)}
                          placeholder={`Option ${optIndex + 1}`}
                          className="flex-1 h-9 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                          required
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button type="button" variant="secondary" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button type="button" disabled={questions.length === 0} onClick={() => setStep(3)}>
              Preview
            </Button>
          </div>
        </form>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <TestPreviewPanel className="glass-panel p-6" formData={formData} questions={questions} />
          <div className="flex flex-wrap gap-3">
            <Button type="button" variant="secondary" onClick={() => setStep(2)}>
              Back
            </Button>
            <Button type="button" onClick={(event) => handleSubmit(event as unknown as React.FormEvent)} disabled={questions.length === 0}>
              {editing ? "Save test" : "Publish test"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function TestPreviewPanel({
  formData,
  questions,
  className,
}: {
  formData: { title: string; subject: string; className: string; durationMinutes: number; opensOn: string; closesOn: string; instructions: string };
  questions: Array<{ prompt: string }>;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="font-display text-lg mb-2">Preview</h2>
      <p className="text-sm text-ink/60 mb-4">{formData.title} · {formData.className} · {formData.subject} · {formData.durationMinutes} min</p>
      <p className="text-sm whitespace-pre-wrap mb-4">{formData.instructions}</p>
      <ol className="list-decimal pl-5 space-y-2 text-sm">
        {questions.map((question, index) => (
          <li key={index}>{question.prompt || <span className="text-ember">Empty prompt</span>}</li>
        ))}
      </ol>
    </div>
  );
}
