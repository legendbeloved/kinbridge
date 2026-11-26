"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { demoSubjects } from "@/lib/demo-data";
import { readBank, saveBank, BankQuestion } from "@/lib/cbt";

export default function QuestionBankPage() {
  const [showForm, setShowForm] = useState(false);
  const [filterSubject, setFilterSubject] = useState("all");
  const [filterDifficulty, setFilterDifficulty] = useState("all");
  const [formData, setFormData] = useState({
    subject: demoSubjects[0] ?? "Mathematics",
    topic: "",
    difficulty: "medium" as "easy" | "medium" | "hard",
    prompt: "",
    options: ["", "", "", ""] as [string, string, string, string],
    correctAnswer: 0,
    tags: "",
  });
  const [questions, setQuestions] = useState<BankQuestion[]>([]);

  useEffect(() => {
    setQuestions(readBank());
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next = [
      {
        id: crypto.randomUUID(),
        subject: formData.subject,
        topic: formData.topic,
        difficulty: formData.difficulty,
        prompt: formData.prompt,
        options: formData.options,
        answer: formData.correctAnswer,
        tags: formData.tags
          .split(",")
          .map((tag: string) => tag.trim())
          .filter(Boolean),
      },
      ...questions,
    ];
    saveBank(next);
    setQuestions(next);
    setShowForm(false);
    setFormData({
      subject: demoSubjects[0] ?? "Mathematics",
      topic: "",
      difficulty: "medium",
      prompt: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
      tags: "",
    });
  }

  function updateOption(index: number, value: string) {
    const newOptions = [...formData.options] as [string, string, string, string];
    newOptions[index] = value;
    setFormData({ ...formData, options: newOptions });
  }

  const filtered = questions.filter((q) => {
    if (filterSubject !== "all" && q.subject !== filterSubject) return false;
    if (filterDifficulty !== "all" && q.difficulty !== filterDifficulty) return false;
    return true;
  });

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-semibold text-2xl mb-1">Question bank</h1>
          <p className="text-sm text-ink/60 dark:text-mist/60">
            Build a reusable library of questions for your tests
          </p>
        </div>
        <Button
          onClick={() => setShowForm((v) => !v)}
          variant={showForm ? "secondary" : "primary"}
        >
          {showForm ? "Cancel" : "+ Add question"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-panel p-6 mb-6 space-y-4">
          <h2 className="font-display font-medium text-lg">Add new question</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Subject</label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
              >
                {demoSubjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Topic (optional)</label>
              <input
                type="text"
                value={formData.topic}
                onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                placeholder="e.g., Algebra, Photosynthesis"
                className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Difficulty</label>
              <select
                value={formData.difficulty}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    difficulty: e.target.value as "easy" | "medium" | "hard",
                  })
                }
                className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Question prompt</label>
            <textarea
              value={formData.prompt}
              onChange={(e) => setFormData({ ...formData, prompt: e.target.value })}
              placeholder="Enter the question..."
              rows={2}
              className="w-full px-3 py-2 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold resize-none"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium mb-2">
              Options (select the correct one)
            </label>
            {formData.options.map((opt, index) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="correct-answer"
                  checked={formData.correctAnswer === index}
                  onChange={() => setFormData({ ...formData, correctAnswer: index })}
                  className="w-4 h-4 accent-marigold"
                />
                <input
                  type="text"
                  value={opt}
                  onChange={(e) => updateOption(index, e.target.value)}
                  placeholder={`Option ${index + 1}`}
                  className="flex-1 h-9 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                  required
                />
              </div>
            ))}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Tags (comma-separated, optional)
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="e.g., equations, linear, algebra"
              className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
            />
          </div>

          <Button type="submit">Add to question bank</Button>
        </form>
      )}

      <div className="flex gap-3 mb-4">
        <select
          value={filterSubject}
          onChange={(e) => setFilterSubject(e.target.value)}
          className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        >
          <option value="all">All subjects</option>
          {demoSubjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          value={filterDifficulty}
          onChange={(e) => setFilterDifficulty(e.target.value)}
          className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        >
          <option value="all">All difficulties</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10">
        {filtered.map((q) => (
          <div key={q.id} className="p-5">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    q.difficulty === "easy"
                      ? "bg-sage/20 text-sage"
                      : q.difficulty === "medium"
                      ? "bg-marigold/20 text-marigold"
                      : "bg-ember/20 text-ember"
                  }`}
                >
                  {q.difficulty}
                </span>
                <span className="ml-2 text-sm font-medium">{q.subject}</span>
                {q.topic && (
                  <span className="ml-2 text-xs text-ink/60 dark:text-mist/60">
                    · {q.topic}
                  </span>
                )}
              </div>
              <span className="text-xs text-ink/50 dark:text-mist/50">
                {q.topic || "General"}
              </span>
            </div>
            <p className="text-sm mb-3">{q.prompt}</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {q.options.map((opt: string, i: number) => (
                <span
                  key={i}
                  className={`text-xs px-2 py-1 rounded ${
                    i === q.answer
                      ? "bg-sage/20 text-sage border border-sage/30"
                      : "bg-ink/5 dark:bg-mist/5 text-ink/70 dark:text-mist/70"
                  }`}
                >
                  {i === q.answer ? "✓ " : ""}
                  {opt}
                </span>
              ))}
            </div>
            {(q.tags ?? []).length > 0 && (
              <div className="flex flex-wrap gap-1">
                {(q.tags ?? []).map((tag: string) => (
                  <span key={tag} className="text-xs text-ink/50 dark:text-mist/50">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="p-6 text-sm text-ink/50 dark:text-mist/50 text-center">
            No questions match your filters.
          </p>
        )}
      </div>
    </div>
  );
}
