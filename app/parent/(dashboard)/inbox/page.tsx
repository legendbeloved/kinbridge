"use client";

import { useState } from "react";
import Link from "next/link";
import { useParentStore } from "@/lib/parent-store";
import { demoNotices, demoNotifications, demoStudents } from "@/lib/demo-data";

const PARENT_PHONE = "9845012345";
type Filter = "all" | "school" | "action";

export default function ParentInboxPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const selectedChildId = useParentStore((state) => state.selectedChildId);
  const children = demoStudents.filter((student) => student.parentPhone === PARENT_PHONE);
  const child = children.find((student) => student.id === selectedChildId) ?? children[0];

  const school = demoNotices.map((notice) => ({
    id: notice.title,
    kind: "school" as const,
    title: notice.title,
    body: notice.body,
    date: notice.date,
    urgent: Boolean(notice.urgent),
    href: "/parent/notices",
  }));
  const actions = demoNotifications
    .filter((item) => children.some((kid) => kid.id === item.studentId))
    .map((item) => ({
      id: item.id,
      kind: "action" as const,
      title: item.title,
      body: item.body,
      date: item.date,
      urgent: item.type === "fee_reminder" || item.type === "attendance",
      href: item.type === "fee_reminder" ? "/parent/fees" : item.type === "homework" ? "/parent/homework" : "/parent/results",
    }));

  const items = [...school, ...actions]
    .filter((item) => filter === "all" || item.kind === filter)
    .filter((item) => filter !== "action" || !child || item.title.includes(child.firstName) || item.body.includes(child?.firstName ?? "___"));

  return (
    <div>
      <h1 className="font-display font-semibold text-2xl mb-2">Inbox</h1>
      <p className="text-sm text-ink/60 dark:text-mist/60 mb-4">School notices and things that need a reply or a payment.</p>
      <div className="flex gap-2 mb-5">
        {(["all", "school", "action"] as Filter[]).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            className={`h-11 px-4 rounded-full text-sm capitalize ${filter === value ? "bg-marigold/20 text-marigold" : "border border-ink/15 dark:border-mist/15"}`}
          >
            {value === "action" ? "Action needed" : value}
          </button>
        ))}
        <Link href="/parent/messages" className="h-11 px-4 rounded-full text-sm border border-ink/15 dark:border-mist/15 inline-flex items-center">
          Teacher
        </Link>
      </div>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.id}>
            <Link href={item.href} className="glass-panel p-4 block">
              <p className="text-xs font-mono text-ink/50 dark:text-mist/50">{item.date}{item.urgent ? " · Urgent" : ""}</p>
              <p className="font-medium mt-1">{item.title}</p>
              <p className="text-sm text-ink/70 dark:text-mist/70 mt-1">{item.body}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
