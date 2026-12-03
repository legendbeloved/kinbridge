"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { demoHomework, demoSubjects, demoClassDetail } from "@/lib/demo-data";

export default function HomeworkPage() {
  const [items, setItems] = useState(demoHomework);
  const [showForm, setShowForm] = useState(false);
  const sections = demoClassDetail.flatMap((c) => c.sections.map((s) => `${c.name}-${s.name}`));

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const title = String(form.get("title") || "").trim();
    if (!title) return;

    setItems((prev) => [
      {
        id: crypto.randomUUID(),
        className: String(form.get("className") || sections[0]),
        subject: String(form.get("subject") || demoSubjects[0]),
        title,
        dueDate: form.get("dueDate") ? new Date(String(form.get("dueDate"))).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "TBD",
        submittedCount: 0,
        totalCount: 0,
      },
      ...prev,
    ]);
    setShowForm(false);
  }

  return (
    <div className="max-w-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="font-display font-semibold text-2xl">Homework</h1>
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? "secondary" : "primary"}>
          {showForm ? "Cancel" : "Assign homework"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="glass-panel p-5 mb-6 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select name="className" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold">
              {sections.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select name="subject" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold">
              {demoSubjects.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <input name="title" placeholder="What's the assignment?" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <div className="flex flex-wrap gap-3 items-end">
            <input name="dueDate" type="date" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
            <Button type="submit" size="sm">Post</Button>
          </div>
        </form>
      )}

      <ul className="space-y-3">
        {items.map((h) => {
          const pct = h.totalCount > 0 ? Math.round((h.submittedCount / h.totalCount) * 100) : null;
          return (
            <li key={h.id} className="glass-panel p-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-medium text-sm">{h.title}</p>
                <p className="text-xs text-ink/60 dark:text-mist/60">
                  {h.className} · {h.subject} · due {h.dueDate}
                </p>
              </div>
              <span className="text-xs font-mono text-ink/50 dark:text-mist/50 shrink-0">
                {pct !== null ? `${h.submittedCount}/${h.totalCount} submitted` : "just posted"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
