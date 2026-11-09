"use client";

import { useState } from "react";
import { useParentStore } from "@/lib/parent-store";
import { demoStudents, demoTeachers, demoPTMSlots, type PTMSlot } from "@/lib/demo-data";

const PARENT_PHONE = "9845012345";
const PARENT_NAME = "Imran Rahman";

export default function ParentPTMPage() {
  const { selectedChildId } = useParentStore();
  const myChildren = demoStudents.filter((s) => s.parentPhone === PARENT_PHONE);
  const child = demoStudents.find((s) => s.id === selectedChildId) ?? myChildren[0]!;

  const relevantTeachers = demoTeachers.filter((t) => t.sectionsTeaching.includes(`${child.className}-${child.section}`));
  const relevantTeacherIds = new Set(relevantTeachers.map((t) => t.id));

  const [slots, setSlots] = useState<PTMSlot[]>(demoPTMSlots);
  const visibleSlots = slots.filter((s) => relevantTeacherIds.has(s.teacherId));

  function teacherName(id: string) {
    return demoTeachers.find((t) => t.id === id)?.name ?? "Teacher";
  }

  function book(slotId: string) {
    setSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, studentId: child.id, bookedByParentName: PARENT_NAME } : s))
    );
  }

  function cancel(slotId: string) {
    setSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, studentId: null, bookedByParentName: null } : s))
    );
  }

  const myBookings = visibleSlots.filter((s) => s.bookedByParentName === PARENT_NAME && s.studentId === child.id);
  const byTeacher = relevantTeachers.map((t) => ({
    teacher: t,
    slots: visibleSlots.filter((s) => s.teacherId === t.id).sort((a, b) => a.time.localeCompare(b.time)),
  }));

  return (
    <div className="max-w-xl">
      <h1 className="font-display font-semibold text-2xl mb-1">Parent-teacher meetings</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-8">Book a 15-minute slot with {child.firstName}&apos;s teachers.</p>

      {myBookings.length > 0 && (
        <div className="glass-panel p-5 mb-6 border-marigold/40">
          <p className="text-sm font-medium mb-2">Your bookings for {child.firstName}</p>
          {myBookings.map((s) => (
            <div key={s.id} className="flex items-center justify-between text-sm py-1">
              <span>{teacherName(s.teacherId)} · {s.date}, {s.time}</span>
              <button onClick={() => cancel(s.id)} className="text-xs text-ember hover:underline">Cancel</button>
            </div>
          ))}
        </div>
      )}

      {byTeacher.map(({ teacher, slots: teacherSlots }) => (
        <div key={teacher.id} className="mb-6">
          <h2 className="font-display font-medium text-lg mb-3">{teacher.name} <span className="text-sm text-ink/50 dark:text-mist/50 font-normal">({teacher.subject})</span></h2>
          {teacherSlots.length === 0 ? (
            <p className="text-sm text-ink/50 dark:text-mist/50">No slots open yet.</p>
          ) : (
            <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10">
              {teacherSlots.map((s) => (
                <div key={s.id} className="flex items-center justify-between p-3.5 text-sm">
                  <span className="font-mono text-xs">{s.date}, {s.time}</span>
                  {s.studentId ? (
                    s.studentId === child.id && s.bookedByParentName === PARENT_NAME ? (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-marigold/20 text-marigold">Booked by you</span>
                    ) : (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-ink/10 dark:bg-mist/10 text-ink/50 dark:text-mist/50">Taken</span>
                    )
                  ) : (
                    <button onClick={() => book(s.id)} className="text-xs px-3 py-1 rounded-full bg-sage/20 text-sage dark:text-sageDark hover:bg-sage/30">
                      Book
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
