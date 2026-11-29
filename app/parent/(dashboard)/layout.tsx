"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useParentStore } from "@/lib/parent-store";
import { demoStudents } from "@/lib/demo-data";
import { DashboardShell, type ShellGroup } from "@/components/DashboardShell";

const PARENT_PHONE = "9845012345";

const groups: ShellGroup[] = [
  {
    label: "dashboard",
    items: [
      { href: "/parent", label: "dashboard", exact: true },
      { href: "/parent/calendar", label: "calendar" },
      { href: "/parent/inbox", label: "inbox" },
      { href: "/parent/fees", label: "fees" },
      { href: "/parent/documents", label: "documents" },
    ],
  },
  {
    label: "learning",
    items: [
      { href: "/parent/attendance", label: "attendance" },
      { href: "/parent/homework", label: "homework" },
      { href: "/parent/results", label: "results" },
      { href: "/parent/behavior", label: "behavior" },
      { href: "/parent/ptm", label: "meetings" },
      { href: "/parent/messages", label: "messages" },
      { href: "/parent/notices", label: "notices" },
      { href: "/parent/notifications", label: "inbox" },
      { href: "/parent/assistant", label: "ask" },
    ],
  },
];

export default function ParentDashboardLayout({ children }: { children: React.ReactNode }) {
  const { session, loaded, logout } = useAuth();
  const router = useRouter();
  const { selectedChildId, setSelectedChildId } = useParentStore();
  const myChildren = demoStudents.filter((student) => student.parentPhone === PARENT_PHONE);
  const child = myChildren.find((student) => student.id === selectedChildId) ?? myChildren[0];

  useEffect(() => {
    if (loaded && session?.role !== "parent") router.replace("/parent/login");
  }, [loaded, session, router]);

  if (!loaded || session?.role !== "parent" || !child) {
    return <div className="min-h-screen bg-mist dark:bg-ink" />;
  }

  return (
    <DashboardShell
      homeHref="/parent"
      groups={groups}
      mobile={[
        { href: "/parent", label: "dashboard", exact: true },
        { href: "/parent/calendar", label: "calendar" },
        { href: "/parent/inbox", label: "inbox" },
        { href: "/parent/fees", label: "fees" },
      ]}
      roleLabel="Parent"
      personName={session.name}
      onLogout={() => {
        logout();
        router.push("/parent/login");
      }}
      headerExtra={
        myChildren.length > 1 ? (
          <label className="text-sm">
            <span className="sr-only">Viewing</span>
            <select
              value={child.id}
              onChange={(event) => setSelectedChildId(event.target.value)}
              className="h-9 w-full sm:max-w-[14rem] px-2 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm"
            >
              {myChildren.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.firstName} · {item.className}-{item.section}
                </option>
              ))}
            </select>
          </label>
        ) : null
      }
      ask={{
        studentId: child.id,
        studentName: child.firstName,
        suggestions: [
          `How is ${child.firstName}'s attendance?`,
          "What fee is due?",
          "What homework is left?",
        ],
      }}
    >
      {children}
    </DashboardShell>
  );
}
