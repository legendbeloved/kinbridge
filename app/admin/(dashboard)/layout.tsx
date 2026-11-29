"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { DashboardShell, type ShellGroup } from "@/components/DashboardShell";
import { KeyboardShortcutsButton } from "@/components/KeyboardShortcuts";
import { QuickActions, useAdminQuickActions } from "@/components/QuickActions";
import { ActivityFeed } from "@/components/ActivityFeed";
import { ContextualHelp } from "@/components/ContextualHelp";
import { demoActivities } from "@/lib/demo-data";
import { AnnouncementBanner } from "@/components/AnnouncementBanner";

const groups: ShellGroup[] = [
  {
    label: "schoolDay",
    items: [
      { href: "/admin", label: "dashboard", exact: true },
      { href: "/admin/calendar", label: "calendar" },
      { href: "/admin/attendance", label: "attendance" },
      { href: "/admin/timetable", label: "timetable" },
      { href: "/admin/homework", label: "homework" },
      { href: "/admin/exams", label: "exams" },
      { href: "/admin/tests", label: "tests" },
      { href: "/admin/promotion", label: "promotion" },
    ],
  },
  {
    label: "people",
    items: [
      { href: "/admin/students", label: "students" },
      { href: "/admin/admissions", label: "admissions" },
      { href: "/admin/alumni", label: "alumni" },
      { href: "/admin/teachers", label: "teachers" },
      { href: "/admin/staff", label: "staff" },
      { href: "/admin/classes", label: "classes" },
    ],
  },
  {
    label: "money",
    items: [
      { href: "/admin/fees", label: "fees" },
      { href: "/admin/accounts", label: "accounts" },
      { href: "/admin/payroll", label: "payroll" },
    ],
  },
  {
    label: "campus",
    items: [
      { href: "/admin/transport", label: "transport" },
      { href: "/admin/hostel", label: "hostel" },
      { href: "/admin/library", label: "library" },
      { href: "/admin/inventory", label: "inventory" },
    ],
  },
  {
    label: "communicate",
    items: [
      { href: "/admin/notices", label: "notices" },
      { href: "/admin/broadcast", label: "broadcast" },
      { href: "/admin/documents", label: "documents" },
      { href: "/admin/analytics", label: "analytics" },
      { href: "/admin/audit-log", label: "auditLog" },
      { href: "/admin/settings", label: "settings" },
    ],
  },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { session, loaded, logout } = useAuth();
  const router = useRouter();
  const quickActions = useAdminQuickActions();

  useEffect(() => {
    if (loaded && session?.role !== "school_admin") router.replace("/admin/login");
  }, [loaded, session, router]);

  if (!loaded || session?.role !== "school_admin") {
    return <div className="min-h-screen bg-mist dark:bg-ink" />;
  }

  return (
    <>
      <AnnouncementBanner />
      <DashboardShell
        homeHref="/admin"
        groups={groups}
        mobile={[
          { href: "/admin", label: "dashboard", exact: true },
          { href: "/admin/attendance", label: "attendance" },
          { href: "/admin/students", label: "students" },
          { href: "/admin/fees", label: "fees" },
        ]}
        roleLabel="School admin"
        personName={session.name}
        onLogout={() => {
          logout();
          router.push("/admin/login");
        }}
        tools={
          <>
            <ActivityFeed activities={demoActivities} />
            <ContextualHelp />
            <KeyboardShortcutsButton />
          </>
        }
      >
        {children}
      </DashboardShell>
      <QuickActions actions={quickActions} />
    </>
  );
}
