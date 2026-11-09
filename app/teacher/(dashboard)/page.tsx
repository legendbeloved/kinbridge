import Link from "next/link";
import { demoTeachers, demoTimetable, demoHomework } from "@/lib/demo-data";

const TEACHER_ID = "t1";

export default function TeacherDashboardHome() {
  const teacher = demoTeachers.find((item) => item.id === TEACHER_ID)!;
  const today = "Monday";
  const nextClass = demoTimetable
    .filter((slot) => slot.teacherId === teacher.id && slot.dayOfWeek === today)
    .sort((a, b) => a.startTime.localeCompare(b.startTime))[0];
  const waiting = demoHomework.filter(
    (item) => teacher.sectionsTeaching.includes(item.className) && item.submittedCount < item.totalCount
  );

  return (
    <div>
      <h1 className="font-display font-semibold text-2xl mb-1">Good morning, {teacher.name.split(" ")[0]}.</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-6">
        {teacher.classTeacherOf ? `Class teacher of ${teacher.classTeacherOf}. ` : ""}
        The register is the first thing to finish.
      </p>
      <div className="grid md:grid-cols-2 gap-4">
        <Link href="/teacher/attendance" className="glass-panel p-5 block">
          <p className="font-display font-medium text-lg">Mark attendance</p>
          <p className="text-sm text-ink/70 dark:text-mist/70 mt-2 mb-4">
            {nextClass ? `Next class is ${nextClass.subject} with ${nextClass.sectionKey} at ${nextClass.startTime}.` : "No class on the Monday timetable."}
          </p>
          <span className="inline-flex h-11 items-center px-4 rounded-md bg-marigold text-ink text-sm font-medium">Open register</span>
        </Link>
        <Link href="/teacher/homework" className="glass-panel p-5 block">
          <p className="font-display font-medium text-lg">{waiting.length} homework items to review</p>
          <p className="text-sm text-ink/70 dark:text-mist/70 mt-2 mb-4">
            {waiting[0] ? `${waiting[0].title} is still open for ${waiting[0].className}.` : "Everything assigned has come in."}
          </p>
          <span className="inline-flex h-11 items-center px-4 rounded-md border border-ink/20 dark:border-mist/20 text-sm font-medium">Review homework</span>
        </Link>
      </div>
    </div>
  );
}
