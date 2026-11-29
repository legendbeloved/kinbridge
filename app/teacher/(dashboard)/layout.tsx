"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { DashboardShell, type ShellGroup } from "@/components/DashboardShell";
import { KeyboardShortcutsButton } from "@/components/KeyboardShortcuts";
import { QuickActions, useTeacherQuickActions } from "@/components/QuickActions";

const groups: ShellGroup[] = [
  {
    label: "schoolDay",
    items: [
      { href: "/teacher", label: "dashboard", exact: true },
      { href: "/teacher/calendar", label: "calendar" },
      { href: "/teacher/attendance", label: "attendance" },
      { href: "/teacher/timetable", label: "timetable" },
      { href: "/teacher/homework", label: "homework" },
      { href: "/teacher/exams", label: "exams" },
      { href: "/teacher/tests", label: "tests" },
    ],
  },
  {
    label: "classroom",
    items: [
      { href: "/teacher/materials", label: "materials" },
      { href: "/teacher/online-classes", label: "online" },
      { href: "/teacher/progress", label: "progress" },
      { href: "/teacher/behavior", label: "behavior" },
    ],
  },
  {
    label: "families",
    items: [
      { href: "/teacher/ptm", label: "meetings" },
      { href: "/teacher/messages", label: "messages" },
    ],
  },
];

export default function TeacherDashboardLayout({ children }: { children: React.ReactNode }) {
  const { session, loaded, logout } = useAuth();
  const router = useRouter();
  const quickActions = useTeacherQuickActions();

  useEffect(() => {
    if (loaded && session?.role !== "teacher") router.replace("/teacher/login");
  }, [loaded, session, router]);

  if (!loaded || session?.role !== "teacher") {
    return <div className="min-h-screen bg-mist dark:bg-ink" />;
  }

  return (
    <>
      <DashboardShell
        homeHref="/teacher"
        groups={groups}
        mobile={[
          { href: "/teacher", label: "dashboard", exact: true },
          { href: "/teacher/attendance", label: "attendance" },
          { href: "/teacher/homework", label: "homework" },
          { href: "/teacher/calendar", label: "calendar" },
        ]}
        roleLabel="Teacher"
        personName={session.name}
        onLogout={() => {
          logout();
          router.push("/teacher/login");
        }}
        tools={<KeyboardShortcutsButton />}
      >
        {children}
      </DashboardShell>
      <QuickActions actions={quickActions} />
    </>
  );
}
