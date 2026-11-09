"use client";

import { useState, FormEvent, useMemo } from "react";
import { Button } from "@/components/Button";
import { demoTimetable, demoClassDetail, demoTeachers, demoSubjects, type TimetableSlot } from "@/lib/demo-data";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export default function AdminTimetablePage() {
  const sections = demoClassDetail.flatMap((c) => c.sections.map((s) => `${c.name}-${s.name}`));
  const [section, setSection] = useState(sections[0] ?? "");
  const [slots, setSlots] = useState<TimetableSlot[]>(demoTimetable);
  const [showForm, setShowForm] = useState(false);
  const [editingSubFor, setEditingSubFor] = useState<string | null>(null);

  const sectionSlots = useMemo(() => slots.filter((s) => s.sectionKey === section), [slots, section]);

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const teacherId = String(form.get("teacherId") || "");
    const subject = String(form.get("subject") || "");
    const day = String(form.get("day") || "");
    const startTime = String(form.get("startTime") || "");
    const endTime = String(form.get("endTime") || "");
    if (!teacherId || !subject || !day || !startTime || !endTime) return;

    setSlots((prev) => [
      ...prev,
      { id: crypto.randomUUID(), sectionKey: section, subject, teacherId, dayOfWeek: day, startTime, endTime },
    ]);
    setShowForm(false);
  }

  function setSubstitute(slotId: string, substituteTeacherId: string) {
    setSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, substituteTeacherId: substituteTeacherId || undefined } : s))
    );
    setEditingSubFor(null);
  }

  function teacherName(id?: string) {
    if (!id) return "Unassigned";
    return demoTeachers.find((t) => t.id === id)?.name ?? "Unassigned";
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-semibold text-2xl">Timetable</h1>
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? "secondary" : "primary"}>
          {showForm ? "Cancel" : "Add slot"}
        </Button>
      </div>

      <select
        value={section}
        onChange={(e) => { setSection(e.target.value); setShowForm(false); setEditingSubFor(null); }}
        className="h-10 px-3 mb-5 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
      >
        {sections.map((s) => <option key={s} value={s}>{s}</option>)}
      </select>

      {showForm && (
        <form onSubmit={handleAdd} className="glass-panel p-5 mb-6 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select name="subject" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold">
              {demoSubjects.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select name="teacherId" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold">
              {demoTeachers.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <select name="day" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold">
              {DAYS.map((d) => <option key={d}>{d}</option>)}
            </select>
            <input name="startTime" type="time" defaultValue="09:00" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
            <input name="endTime" type="time" defaultValue="09:45" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <Button type="submit" size="sm">Save</Button>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {DAYS.map((day) => {
          const daySlots = sectionSlots
            .filter((s) => s.dayOfWeek === day)
            .sort((a, b) => a.startTime.localeCompare(b.startTime));
          return (
            <div key={day} className="glass-panel p-4">
              <h2 className="font-display font-medium text-sm mb-3">{day}</h2>
              <div className="space-y-2">
                {daySlots.map((s) => (
                  <div key={s.id} className="bg-marigold/10 rounded-md p-2.5">
                    <p className="text-xs font-mono text-marigold mb-0.5">{s.startTime}–{s.endTime}</p>
                    <p className="text-xs font-medium">{s.subject}</p>
                    <p className="text-xs text-ink/50 dark:text-mist/50">{teacherName(s.teacherId)}</p>
                    {s.substituteTeacherId && (
                      <p className="text-xs text-ember mt-1">Covered by {teacherName(s.substituteTeacherId)}</p>
                    )}
                    {editingSubFor === s.id ? (
                      <select
                        autoFocus
                        defaultValue={s.substituteTeacherId ?? ""}
                        onChange={(e) => setSubstitute(s.id, e.target.value)}
                        onBlur={() => setEditingSubFor(null)}
                        className="w-full mt-1.5 h-7 px-1.5 rounded border border-ink/20 dark:border-mist/20 bg-transparent text-[10px]"
                      >
                        <option value="">No substitute</option>
                        {demoTeachers.filter((t) => t.id !== s.teacherId).map((t) => (
                          <option key={t.id} value={t.id}>{t.name}</option>
                        ))}
                      </select>
                    ) : (
                      <button
                        onClick={() => setEditingSubFor(s.id)}
                        className="text-[10px] text-bridgewater dark:text-bridgewaterDark hover:underline mt-1.5"
                      >
                        {s.substituteTeacherId ? "Change substitute" : "Assign substitute"}
                      </button>
                    )}
                  </div>
                ))}
                {daySlots.length === 0 && <p className="text-xs text-ink/40 dark:text-mist/40">Free</p>}
              </div>
            </div>
          );
        })}
      </div>

      {sectionSlots.length === 0 && (
        <p className="text-sm text-ink/50 dark:text-mist/50 mt-4">
          Nothing scheduled for {section} yet — this section doesn&apos;t have subject-teacher
          assignments in place. Add a slot above once staffing is settled.
        </p>
      )}
    </div>
  );
}
