"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { demoHomework, demoTeachers } from "@/lib/demo-data";

const TEACHER_ID = "t1";

export default function TeacherHomeworkPage() {
  const teacher = demoTeachers.find((t) => t.id === TEACHER_ID)!;
  const [items, setItems] = useState(
    demoHomework.filter((h) => teacher.sectionsTeaching.includes(h.className))
  );
  const [showForm, setShowForm] = useState(false);

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const title = String(form.get("title") || "").trim();
    if (!title) return;

    setItems((prev) => [
      {
        id: crypto.randomUUID(),
        className: String(form.get("className") || teacher.sectionsTeaching[0]),
        subject: teacher.subject,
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
          <select name="className" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold">
            {teacher.sectionsTeaching.map((s) => <option key={s}>{s}</option>)}
          </select>
          <input name="title" placeholder={`${teacher.subject} — what's the assignment?`} className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <div className="flex flex-wrap gap-3 items-end">
            <input name="dueDate" type="date" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
            <Button type="submit" size="sm">Post</Button>
          </div>
        </form>
      )}

      <ul className="space-y-3">
        {items.map((h) => (
          <li key={h.id} className="glass-panel p-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-medium text-sm">{h.title}</p>
              <p className="text-xs text-ink/60 dark:text-mist/60">{h.className} · due {h.dueDate}</p>
            </div>
            <span className="text-xs font-mono text-ink/50 dark:text-mist/50 shrink-0">
              {h.totalCount > 0 ? `${h.submittedCount}/${h.totalCount} submitted` : "just posted"}
            </span>
          </li>
        ))}
        {items.length === 0 && (
          <p className="text-sm text-ink/50 dark:text-mist/50">Nothing assigned yet.</p>
        )}
      </ul>
    </div>
  );
}
