"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { demoTeachers, demoStudyMaterials, type StudyMaterial } from "@/lib/demo-data";

const TEACHER_ID = "t1";

export default function TeacherMaterialsPage() {
  const teacher = demoTeachers.find((t) => t.id === TEACHER_ID)!;
  const [materials, setMaterials] = useState<StudyMaterial[]>(
    demoStudyMaterials.filter((m) => teacher.sectionsTeaching.includes(m.className))
  );
  const [showForm, setShowForm] = useState(false);

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const title = String(form.get("title") || "").trim();
    if (!title) return;
    setMaterials((prev) => [
      {
        id: crypto.randomUUID(),
        className: String(form.get("className") || teacher.sectionsTeaching[0]),
        subject: teacher.subject,
        title,
        description: String(form.get("description") || "").trim(),
        linkUrl: String(form.get("linkUrl") || "").trim(),
        postedBy: teacher.name,
        date: "Today",
      },
      ...prev,
    ]);
    setShowForm(false);
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-semibold text-2xl">Study materials</h1>
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? "secondary" : "primary"}>
          {showForm ? "Cancel" : "Post material"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="glass-panel p-5 mb-6 space-y-3">
          <select name="className" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold">
            {teacher.sectionsTeaching.map((s) => <option key={s}>{s}</option>)}
          </select>
          <input name="title" placeholder="Title" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <textarea name="description" placeholder="What's this for?" rows={2} className="w-full px-4 py-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <input name="linkUrl" placeholder="Link (PDF, video, etc.)" className="w-full h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <Button type="submit" size="sm">Post</Button>
        </form>
      )}

      <ul className="space-y-3">
        {materials.map((m) => (
          <li key={m.id} className="glass-panel p-4">
            <div className="flex items-center justify-between mb-1">
              <p className="font-medium text-sm">{m.title}</p>
              <span className="text-xs font-mono text-ink/50 dark:text-mist/50">{m.className}</span>
            </div>
            <p className="text-xs text-ink/60 dark:text-mist/60 mb-2">{m.description}</p>
            <div className="flex items-center justify-between text-xs">
              {m.linkUrl && <span className="text-bridgewater dark:text-bridgewaterDark truncate max-w-[70%]">{m.linkUrl}</span>}
              <span className="text-ink/40 dark:text-mist/40">{m.date}</span>
            </div>
          </li>
        ))}
        {materials.length === 0 && <p className="text-sm text-ink/50 dark:text-mist/50">Nothing posted yet.</p>}
      </ul>
    </div>
  );
}
