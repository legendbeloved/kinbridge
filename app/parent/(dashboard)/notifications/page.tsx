"use client";

import { useState } from "react";
import { demoStudents, demoNotifications, type ParentNotification } from "@/lib/demo-data";

const PARENT_PHONE = "9845012345";

const typeLabels: Record<ParentNotification["type"], string> = {
  fee_reminder: "Fees",
  result: "Results",
  homework: "Homework",
  attendance: "Attendance",
  general: "General",
};

export default function ParentNotificationsPage() {
  const myChildren = demoStudents.filter((s) => s.parentPhone === PARENT_PHONE);
  const childIds = new Set(myChildren.map((c) => c.id));
  const [notifications, setNotifications] = useState(
    demoNotifications.filter((n) => childIds.has(n.studentId))
  );

  function markRead(id: string) {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  function childName(studentId: string) {
    return myChildren.find((c) => c.id === studentId)?.firstName ?? "";
  }

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="max-w-xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-semibold text-2xl">Notifications</h1>
        {unreadCount > 0 && (
          <button
            onClick={() => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))}
            className="text-xs text-bridgewater dark:text-bridgewaterDark hover:underline"
          >
            Mark all as read
          </button>
        )}
      </div>

      <ul className="space-y-3">
        {notifications.map((n) => (
          <li
            key={n.id}
            onClick={() => markRead(n.id)}
            className={`glass-panel p-4 cursor-pointer transition-opacity ${n.read ? "opacity-60" : ""}`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-bridgewater/15 text-bridgewater dark:text-bridgewaterDark">
                {typeLabels[n.type]}
              </span>
              <span className="font-mono text-xs text-ink/50 dark:text-mist/50">{n.date}</span>
            </div>
            <p className={`text-sm mb-0.5 ${n.read ? "" : "font-medium"}`}>
              {n.title} · <span className="text-ink/50 dark:text-mist/50 font-normal">{childName(n.studentId)}</span>
            </p>
            <p className="text-xs text-ink/60 dark:text-mist/60">{n.body}</p>
            {!n.read && <span className="inline-block mt-2 h-1.5 w-1.5 rounded-full bg-marigold" />}
          </li>
        ))}
        {notifications.length === 0 && (
          <p className="text-sm text-ink/50 dark:text-mist/50">Nothing yet.</p>
        )}
      </ul>
    </div>
  );
}
