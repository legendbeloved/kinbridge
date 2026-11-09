"use client";

import Link from "next/link";
import { useParentStore } from "@/lib/parent-store";
import { demoStudents, demoAttendanceSummary, demoFees, demoHomework, demoNotifications } from "@/lib/demo-data";
import { CbtTodayLine } from "@/components/CbtToday";

const PARENT_PHONE = "9845012345";

export default function ParentDashboardHome() {
  const { selectedChildId, setSelectedChildId } = useParentStore();
  const myChildren = demoStudents.filter((student) => student.parentPhone === PARENT_PHONE);
  const child = myChildren.find((student) => student.id === selectedChildId) ?? myChildren[0]!;
  const attendance = demoAttendanceSummary[child.id];
  const attendancePct = attendance ? Math.round((attendance.present / attendance.total) * 100) : null;
  const fee = demoFees[child.id];
  const homework = demoHomework.filter((item) => item.className === `${child.className}-${child.section}`);
  const unread = demoNotifications.filter((item) => !item.read && myChildren.some((kid) => kid.id === item.studentId));

  return (
    <div>
      <h1 className="font-display font-semibold text-2xl mb-1">Today for your children</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-6">The child in the top bar is the one the other pages follow.</p>

      <div className="grid sm:grid-cols-2 gap-3 mb-6">
        {myChildren.map((kid) => {
          const kidFee = demoFees[kid.id];
          const present = demoAttendanceSummary[kid.id];
          return (
            <button
              key={kid.id}
              type="button"
              onClick={() => setSelectedChildId(kid.id)}
              className={`glass-panel p-4 text-left ${kid.id === child.id ? "ring-2 ring-marigold" : ""}`}
            >
              <p className="font-medium">{kid.firstName}</p>
              <p className="text-sm text-ink/70 dark:text-mist/70 mt-1">
                {kid.className}-{kid.section}
                {present ? ` · ${Math.round((present.present / present.total) * 100)}% attendance` : ""}
                {kidFee?.status === "pending" ? ` · ₹${kidFee.amount.toLocaleString("en-IN")} due` : " · fees clear"}
              </p>
            </button>
          );
        })}
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Link href="/parent/attendance" className="glass-panel p-5">
          <p className="text-xs text-ink/50 dark:text-mist/50">Attendance today</p>
          <p className="font-display text-2xl mt-1">{attendancePct !== null ? `${attendancePct}%` : "—"}</p>
          <p className="text-sm mt-2">{child.firstName} is in {child.className}-{child.section}.</p>
        </Link>
        <Link href="/parent/fees" className="glass-panel p-5">
          <p className="text-xs text-ink/50 dark:text-mist/50">Next fee</p>
          <p className={`font-display text-2xl mt-1 ${fee?.status === "pending" ? "text-ember" : "text-sage"}`}>
            {fee?.status === "pending" ? `₹${fee.amount.toLocaleString("en-IN")}` : "Paid"}
          </p>
          <p className="text-sm mt-2">{fee ? `Due ${fee.dueDate}` : "Nothing due"}</p>
        </Link>
        <Link href="/parent/results" className="glass-panel p-5">
          <p className="text-xs text-ink/50 dark:text-mist/50">Latest test</p>
          <p className="font-display text-2xl mt-1">{child.firstName}</p>
          <CbtTodayLine studentId={child.id} className={child.className} />
        </Link>
        <Link href="/parent/inbox" className="glass-panel p-5">
          <p className="text-xs text-ink/50 dark:text-mist/50">Inbox</p>
          <p className="font-display text-2xl mt-1">{unread.length}</p>
          <p className="text-sm mt-2">
            {homework.length === 1 ? `1 homework item for ${child.firstName}.` : `${homework.length} homework items for ${child.firstName}.`}
          </p>
        </Link>
      </div>
    </div>
  );
}
