"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { demoStudents, demoPTMSlots, type PTMSlot } from "@/lib/demo-data";

const TEACHER_ID = "t1";

export default function TeacherPTMPage() {
  const [slots, setSlots] = useState<PTMSlot[]>(demoPTMSlots.filter((s) => s.teacherId === TEACHER_ID));
  const [showForm, setShowForm] = useState(false);

  function studentName(id: string | null) {
    if (!id) return null;
    const s = demoStudents.find((st) => st.id === id);
    return s ? `${s.firstName} ${s.lastName}` : null;
  }

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const date = String(form.get("date") || "").trim();
    const time = String(form.get("time") || "").trim();
    if (!date || !time) return;
    setSlots((prev) => [
      ...prev,
      { id: crypto.randomUUID(), teacherId: TEACHER_ID, date, time, durationMinutes: 15, studentId: null, bookedByParentName: null },
    ]);
    setShowForm(false);
  }

  const byDate = slots.reduce<Record<string, PTMSlot[]>>((acc, s) => {
    acc[s.date] = [...(acc[s.date] ?? []), s].sort((a, b) => a.time.localeCompare(b.time));
    return acc;
  }, {});

  return (
    <div className="max-w-xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-semibold text-2xl">Parent-teacher meetings</h1>
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? "secondary" : "primary"}>
          {showForm ? "Cancel" : "Open a slot"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="glass-panel p-5 mb-6 grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
          <input name="date" placeholder="e.g. 2 Aug 2026" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <input name="time" type="time" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <Button type="submit" size="sm" className="col-span-2">Save — 15 minutes</Button>
        </form>
      )}

      {Object.entries(byDate).map(([date, daySlots]) => (
        <div key={date} className="mb-6">
          <h2 className="font-display font-medium text-lg mb-3">{date}</h2>
          <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10">
            {daySlots.map((s) => (
              <div key={s.id} className="flex items-center justify-between p-3.5 text-sm">
                <span className="font-mono text-xs w-16 shrink-0">{s.time}</span>
                {s.studentId ? (
                  <span className="text-ink/70 dark:text-mist/70">
                    {s.bookedByParentName} · re: {studentName(s.studentId)}
                  </span>
                ) : (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-sage/20 text-sage dark:text-sageDark">Open</span>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
      {slots.length === 0 && <p className="text-sm text-ink/50 dark:text-mist/50">No slots open yet.</p>}
    </div>
  );
}
