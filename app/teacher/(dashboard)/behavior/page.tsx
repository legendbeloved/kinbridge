"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { demoStudents, demoTeachers, demoBehaviorRecords, type BehaviorRecord } from "@/lib/demo-data";

const TEACHER_ID = "t1";

export default function TeacherBehaviorPage() {
  const teacher = demoTeachers.find((t) => t.id === TEACHER_ID)!;
  const myStudents = demoStudents.filter((s) => teacher.sectionsTeaching.includes(`${s.className}-${s.section}`));
  const myStudentIds = new Set(myStudents.map((s) => s.id));

  const [records, setRecords] = useState<BehaviorRecord[]>(
    demoBehaviorRecords.filter((r) => myStudentIds.has(r.studentId))
  );
  const [showForm, setShowForm] = useState(false);

  function studentName(id: string) {
    const s = demoStudents.find((st) => st.id === id);
    return s ? `${s.firstName} ${s.lastName}` : "Unknown";
  }

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const studentId = String(form.get("studentId") || "");
    const type = String(form.get("type") || "merit") as "merit" | "incident";
    const description = String(form.get("description") || "").trim();
    const points = Number(form.get("points")) || (type === "merit" ? 1 : -1);
    if (!studentId || !description) return;

    setRecords((prev) => [
      {
        id: crypto.randomUUID(),
        studentId,
        type,
        points: type === "merit" ? Math.abs(points) : -Math.abs(points),
        description,
        recordedBy: teacher.name,
        date: "Today",
      },
      ...prev,
    ]);
    setShowForm(false);
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-semibold text-2xl">Behavior &amp; merit</h1>
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? "secondary" : "primary"}>
          {showForm ? "Cancel" : "Log an entry"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="glass-panel p-5 mb-6 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select name="studentId" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold">
              {myStudents.map((s) => <option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>)}
            </select>
            <select name="type" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold">
              <option value="merit">Merit</option>
              <option value="incident">Incident</option>
            </select>
          </div>
          <textarea name="description" placeholder="What happened?" rows={2} className="w-full px-4 py-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <div className="flex gap-3 items-end">
            <input name="points" type="number" min={1} max={10} defaultValue={3} placeholder="Points" className="w-24 h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
            <Button type="submit" size="sm">Save</Button>
          </div>
        </form>
      )}

      <ul className="space-y-3">
        {records.map((r) => (
          <li key={r.id} className="glass-panel p-4 flex items-start justify-between gap-4">
            <div>
              <p className="font-medium text-sm">{studentName(r.studentId)}</p>
              <p className="text-xs text-ink/60 dark:text-mist/60 mt-0.5">{r.description}</p>
              <p className="text-xs text-ink/40 dark:text-mist/40 mt-1">{r.recordedBy} · {r.date}</p>
            </div>
            <span className={`text-sm font-medium shrink-0 ${r.type === "merit" ? "text-sage dark:text-sageDark" : "text-ember"}`}>
              {r.points > 0 ? "+" : ""}{r.points}
            </span>
          </li>
        ))}
        {records.length === 0 && (
          <p className="text-sm text-ink/50 dark:text-mist/50">No entries logged yet for your students.</p>
        )}
      </ul>
    </div>
  );
}
