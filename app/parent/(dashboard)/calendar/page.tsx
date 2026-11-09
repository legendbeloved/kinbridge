"use client";

import { Agenda } from "@/components/Agenda";
import { useParentStore } from "@/lib/parent-store";
import { demoFees, demoHomework, demoNotices, demoStudents } from "@/lib/demo-data";
import { papersForClass } from "@/lib/cbt";

const PARENT_PHONE = "9845012345";

export default function ParentCalendarPage() {
  const selectedChildId = useParentStore((state) => state.selectedChildId);
  const children = demoStudents.filter((student) => student.parentPhone === PARENT_PHONE);
  const events = [
    ...children.flatMap((child) => {
      const fee = demoFees[child.id];
      const homework = demoHomework.filter((item) => item.className === `${child.className}-${child.section}`);
      return [
        ...(fee?.status === "pending"
          ? [{ id: `fee-${child.id}`, when: fee.dueDate, title: `${child.firstName}'s fee due`, detail: `₹${fee.amount.toLocaleString("en-IN")} · ${fee.feeName}`, href: "/parent/fees" }]
          : []),
        ...papersForClass(child.className).map((paper) => ({
          id: `${child.id}-${paper.id}`,
          when: paper.opensOn,
          title: `${child.firstName}: ${paper.title}`,
          detail: `${paper.className} · ${paper.subject}`,
          href: "/parent/results",
        })),
        ...homework.map((item) => ({
          id: `${child.id}-${item.id}`,
          when: item.dueDate,
          title: `${child.firstName}: ${item.title}`,
          detail: item.subject,
          href: "/parent/homework",
        })),
      ];
    }),
    ...demoNotices.slice(0, 3).map((notice) => ({
      id: notice.title,
      when: notice.date,
      title: notice.title,
      detail: selectedChildId ? "School notice" : "School notice",
      href: "/parent/notices",
    })),
  ];

  return (
    <div>
      <h1 className="font-display font-semibold text-2xl mb-2">Family calendar</h1>
      <p className="text-sm text-ink/60 dark:text-mist/60 mb-6">Homework, fee dates, and school notices for every child.</p>
      <Agenda events={events} empty="Nothing coming up." />
    </div>
  );
}
