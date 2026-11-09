import Link from "next/link";
import { demoStudents, demoAttendanceSummary, demoFees, demoHomework, demoNotices } from "@/lib/demo-data";
import { CbtTodayLine } from "@/components/CbtToday";

const STUDENT_ID = "s1";

export default function StudentDashboardHome() {
  const student = demoStudents.find((item) => item.id === STUDENT_ID)!;
  const attendance = demoAttendanceSummary[student.id];
  const attendancePct = attendance ? Math.round((attendance.present / attendance.total) * 100) : null;
  const fee = demoFees[student.id];
  const homework = demoHomework.filter((item) => item.className === `${student.className}-${student.section}`);
  const notice = demoNotices[0];

  return (
    <div>
      <h1 className="font-display font-semibold text-2xl mb-1">Hi, {student.firstName}.</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-6">{student.className}-{student.section}. Here is what needs you today.</p>
      <div className="grid md:grid-cols-2 gap-4">
        <Link href="/student/homework" className="glass-panel p-5">
          <p className="font-display text-lg">{homework.length} homework due</p>
          <p className="text-sm mt-2 text-ink/70 dark:text-mist/70">{homework[0] ? `${homework[0].title}, due ${homework[0].dueDate}.` : "Nothing assigned."}</p>
        </Link>
        <Link href="/student/fees" className="glass-panel p-5">
          <p className="font-display text-lg">{fee?.status === "pending" ? `₹${fee.amount.toLocaleString("en-IN")} to pay` : "Fees are clear"}</p>
          <p className="text-sm mt-2 text-ink/70 dark:text-mist/70">{fee ? fee.feeName : "No fee on record."}</p>
        </Link>
        <Link href="/student/attendance" className="glass-panel p-5">
          <p className="font-display text-lg">{attendancePct !== null ? `${attendancePct}% attendance` : "Attendance"}</p>
          <p className="text-sm mt-2 text-ink/70 dark:text-mist/70">{attendance ? `${attendance.present} of ${attendance.total} days.` : "Not recorded yet."}</p>
        </Link>
        <Link href="/student/notices" className="glass-panel p-5">
          <p className="font-display text-lg">Latest notice</p>
          <p className="text-sm mt-2 text-ink/70 dark:text-mist/70">{notice ? notice.title : "The board is empty."}</p>
        </Link>
        <Link href="/student/tests" className="glass-panel p-5 md:col-span-2">
          <p className="font-display text-lg">Tests</p>
          <CbtTodayLine studentId={student.id} className={student.className} />
        </Link>
      </div>
    </div>
  );
}
