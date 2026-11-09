import Link from "next/link";
import { demoStudents, demoFees, demoHomework } from "@/lib/demo-data";
import { SetupChecklist } from "@/components/SetupChecklist";

export default function AdminDashboardHome() {
  const pendingFees = Object.values(demoFees).filter((fee) => fee.status === "pending").length;
  const openHomework = demoHomework.filter((item) => item.submittedCount < item.totalCount).length;
  const activeStudents = demoStudents.filter((student) => student.status === "active").length;

  const tasks = [
    { href: "/admin/attendance", title: "Mark today's attendance", detail: "Grade 8-A is the class still open this morning.", action: "Open register" },
    { href: "/admin/fees", title: `${pendingFees} fees still due`, detail: "Families can pay from their own dashboard once you send a reminder.", action: "Review fees" },
    { href: "/admin/notices", title: "Post today's notice", detail: "Rain closure and fee reminders belong on the public board.", action: "Write notice" },
    { href: "/admin/admissions", title: "Admission queue", detail: "Move each application along Received, Review, Documents, Offered, Enrolled.", action: "Open queue" },
  ];

  return (
    <div>
      <h1 className="font-display font-semibold text-2xl mb-1">Good morning, Kavitha.</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-6">
        {activeStudents} students in school. {openHomework} homework tasks still waiting on submissions.
      </p>
      <SetupChecklist />
      <div className="grid md:grid-cols-2 gap-4">
        {tasks.map((task) => (
          <Link key={task.href} href={task.href} className="glass-panel p-5 block hover:border-marigold/40">
            <p className="font-display font-medium text-lg">{task.title}</p>
            <p className="text-sm text-ink/70 dark:text-mist/70 mt-2 mb-4">{task.detail}</p>
            <span className="inline-flex h-11 items-center px-4 rounded-md bg-marigold text-ink text-sm font-medium">
              {task.action}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
