"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { demoTeachers, demoOnlineClasses, type OnlineClass } from "@/lib/demo-data";

const TEACHER_ID = "t1";

export default function TeacherOnlineClassesPage() {
  const teacher = demoTeachers.find((t) => t.id === TEACHER_ID)!;
  const [classes, setClasses] = useState<OnlineClass[]>(
    demoOnlineClasses.filter((c) => teacher.sectionsTeaching.includes(c.className))
  );
  const [showForm, setShowForm] = useState(false);

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const title = String(form.get("title") || "").trim();
    const meetingUrl = String(form.get("meetingUrl") || "").trim();
    if (!title || !meetingUrl) return;
    setClasses((prev) => [
      {
        id: crypto.randomUUID(),
        className: String(form.get("className") || teacher.sectionsTeaching[0]),
        subject: teacher.subject,
        title,
        meetingUrl,
        scheduledAt: String(form.get("scheduledAt") || "").trim() || "TBD",
        teacherName: teacher.name,
      },
      ...prev,
    ]);
    setShowForm(false);
  }

  return (
    <div className="max-w-2xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="font-display font-semibold text-2xl">Online classes</h1>
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? "secondary" : "primary"}>
          {showForm ? "Cancel" : "Schedule a class"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="glass-panel p-5 mb-6 space-y-3">
          <select name="className" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold">
            {teacher.sectionsTeaching.map((s) => <option key={s}>{s}</option>)}
          </select>
          <input name="title" placeholder="What's this session for?" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input name="scheduledAt" placeholder="e.g. 2 Aug 2026, 4:00 PM" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
            <input name="meetingUrl" placeholder="Meeting link" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <Button type="submit" size="sm">Schedule</Button>
        </form>
      )}

      <ul className="space-y-3">
        {classes.map((c) => (
          <li key={c.id} className="glass-panel p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-medium text-sm">{c.title}</p>
              <p className="text-xs text-ink/60 dark:text-mist/60">{c.className} · {c.scheduledAt}</p>
            </div>
            <a href={c.meetingUrl} className="shrink-0 text-xs px-3 py-1.5 rounded-full bg-marigold/20 text-marigold hover:bg-marigold/30">
              Start
            </a>
          </li>
        ))}
        {classes.length === 0 && <p className="text-sm text-ink/50 dark:text-mist/50">Nothing scheduled yet.</p>}
      </ul>
    </div>
  );
}
