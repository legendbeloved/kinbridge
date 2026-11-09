import { demoTimetable, demoTeachers, type TimetableSlot } from "@/lib/demo-data";

const TEACHER_ID = "t1"; // Rohan Mehta
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

function teacherName(id?: string) {
  if (!id) return "Unassigned";
  return demoTeachers.find((t) => t.id === id)?.name ?? "Unassigned";
}

export default function TeacherTimetablePage() {
  const teacher = demoTeachers.find((t) => t.id === TEACHER_ID)!;

  return (
    <div>
      <h1 className="font-display font-semibold text-2xl mb-1">Timetable</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-8">
        Your teaching schedule for the week — including any classes you&apos;re covering for someone else.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {DAYS.map((day) => {
          // Own slots (as primary teacher) plus any slot where this teacher
          // is filling in as a substitute — both need to show up here.
          const slots = demoTimetable
            .filter((s) => (s.teacherId === teacher.id || s.substituteTeacherId === teacher.id) && s.dayOfWeek === day)
            .sort((a, b) => a.startTime.localeCompare(b.startTime));
          return (
            <div key={day} className="glass-panel p-4">
              <h2 className="font-display font-medium text-sm mb-3">{day}</h2>
              <div className="space-y-2">
                {slots.map((s: TimetableSlot) => {
                  const isSubbing = s.substituteTeacherId === teacher.id;
                  const isCoveredByOther = s.teacherId === teacher.id && s.substituteTeacherId && !isSubbing;
                  return (
                    <div key={s.id} className={`rounded-md p-2.5 ${isCoveredByOther ? "bg-ink/5 dark:bg-mist/10 opacity-70" : "bg-marigold/10"}`}>
                      <p className="text-xs font-mono text-marigold mb-0.5">{s.startTime}–{s.endTime}</p>
                      <p className="text-xs font-medium">{s.subject}</p>
                      <p className="text-xs text-ink/50 dark:text-mist/50">{s.sectionKey}</p>
                      {isSubbing && (
                        <p className="text-xs text-bridgewater dark:text-bridgewaterDark mt-0.5">
                          Substituting for {teacherName(s.teacherId)}
                        </p>
                      )}
                      {isCoveredByOther && (
                        <p className="text-xs text-ember mt-0.5">Covered by {teacherName(s.substituteTeacherId)}</p>
                      )}
                    </div>
                  );
                })}
                {slots.length === 0 && (
                  <p className="text-xs text-ink/40 dark:text-mist/40">Free</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
