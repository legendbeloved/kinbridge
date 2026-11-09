import { Agenda } from "@/components/Agenda";
import { demoHomework, demoTeachers, demoTimetable } from "@/lib/demo-data";
import { cbtPapers } from "@/lib/cbt";

const TEACHER_ID = "t1";

export default function TeacherCalendarPage() {
  const teacher = demoTeachers.find((item) => item.id === TEACHER_ID)!;
  const classes = demoTimetable
    .filter((slot) => slot.teacherId === teacher.id)
    .map((slot) => ({
      id: slot.id,
      when: slot.dayOfWeek,
      title: `${slot.startTime} ${slot.subject}`,
      detail: slot.sectionKey,
      href: "/teacher/timetable",
    }));
  const homework = demoHomework
    .filter((item) => teacher.sectionsTeaching.includes(item.className))
    .map((item) => ({
      id: item.id,
      when: item.dueDate,
      title: item.title,
      detail: item.className,
      href: "/teacher/homework",
    }));

  return (
    <div>
      <h1 className="font-display font-semibold text-2xl mb-2">Your week</h1>
      <p className="text-sm text-ink/60 dark:text-mist/60 mb-6">Classes by weekday, then homework due dates.</p>
      <Agenda events={[...classes, ...homework, ...cbtPapers.filter((paper) => teacher.sectionsTeaching.some((section) => section.startsWith(paper.className)) && paper.subject === teacher.subject).map((paper) => ({
        id: paper.id,
        when: paper.opensOn,
        title: paper.title,
        detail: `${paper.className} · ${paper.subject}`,
        href: "/teacher/tests",
      }))]} empty="No classes or homework yet." />
    </div>
  );
}
