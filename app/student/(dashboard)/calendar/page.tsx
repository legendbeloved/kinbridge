import { Agenda } from "@/components/Agenda";
import { demoFees, demoHomework, demoNotices, demoStudents } from "@/lib/demo-data";
import { papersForClass } from "@/lib/cbt";

const STUDENT_ID = "s1";

export default function StudentCalendarPage() {
  const student = demoStudents.find((item) => item.id === STUDENT_ID)!;
  const fee = demoFees[student.id];
  const events = [
    ...demoHomework
      .filter((item) => item.className === `${student.className}-${student.section}`)
      .map((item) => ({ id: item.id, when: item.dueDate, title: item.title, detail: item.subject, href: "/student/homework" })),
    ...(fee?.status === "pending"
      ? [{ id: "fee", when: fee.dueDate, title: fee.feeName, detail: `₹${fee.amount.toLocaleString("en-IN")} due`, href: "/student/fees" }]
      : []),
    ...demoNotices.slice(0, 2).map((notice) => ({ id: notice.title, when: notice.date, title: notice.title, detail: "School notice", href: "/student/notices" })),
    ...papersForClass(student.className).map((paper) => ({
      id: paper.id,
      when: paper.opensOn,
      title: paper.title,
      detail: `${paper.className} · ${paper.subject}`,
      href: `/student/tests/${paper.id}`,
    })),
  ];

  return (
    <div>
      <h1 className="font-display font-semibold text-2xl mb-2">My calendar</h1>
      <p className="text-sm text-ink/60 dark:text-mist/60 mb-6">What is due, and what the school has announced.</p>
      <Agenda events={events} empty="Your week is clear." />
    </div>
  );
}
