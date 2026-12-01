"use client";

import { Agenda } from "@/components/Agenda";
import { demoExams, demoHomework, demoNotices } from "@/lib/demo-data";

export default function AdminCalendarPage() {
  const events = [
    ...demoNotices.map((notice) => ({
      id: notice.title,
      when: notice.date,
      title: notice.title,
      detail: notice.urgent ? "Urgent school notice" : "School notice",
      href: "/admin/notices",
    })),
    ...demoHomework.map((item) => ({
      id: item.id,
      when: item.dueDate,
      title: item.title,
      detail: `${item.className} · ${item.subject}`,
      href: "/admin/homework",
    })),
    ...demoExams.map((exam) => ({
      id: exam.id,
      when: exam.startDate,
      title: exam.name,
      detail: `Runs until ${exam.endDate}`,
      href: "/admin/exams",
    })),
  ];

  return (
    <div className="p-6 sm:p-8 max-w-2xl">
      <h1 className="font-display font-semibold text-2xl mb-2">
        School calendar
      </h1>
      <p className="text-sm text-ink/60 dark:text-mist/60 mb-6">
        Notices, homework deadlines, and exams in one list
      </p>
      <Agenda events={events} empty="Nothing is scheduled." />
    </div>
  );
}