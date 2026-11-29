"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { DashboardShell, type ShellGroup } from "@/components/DashboardShell";
import { demoStudents } from "@/lib/demo-data";

const STUDENT_ID = "s1";

const groups: ShellGroup[] = [
  {
    label: "dashboard",
    items: [
      { href: "/student", label: "dashboard", exact: true },
      { href: "/student/calendar", label: "calendar" },
      { href: "/student/homework", label: "homework" },
      { href: "/student/tests", label: "tests" },
      { href: "/student/results", label: "results" },
      { href: "/student/fees", label: "fees" },
    ],
  },
  {
    label: "learning",
    items: [
      { href: "/student/attendance", label: "attendance" },
      { href: "/student/materials", label: "materials" },
      { href: "/student/online-classes", label: "online" },
      { href: "/student/behavior", label: "behavior" },
      { href: "/student/notices", label: "notices" },
      { href: "/student/documents", label: "documents" },
      { href: "/student/profile", label: "profile" },
      { href: "/student/assistant", label: "ask" },
    ],
  },
];

export default function StudentDashboardLayout({ children }: { children: React.ReactNode }) {
  const { session, loaded, logout } = useAuth();
  const router = useRouter();
  const student = demoStudents.find((item) => item.id === STUDENT_ID)!;

  useEffect(() => {
    if (loaded && session?.role !== "student") router.replace("/student/login");
  }, [loaded, session, router]);

  if (!loaded || session?.role !== "student") {
    return <div className="min-h-screen bg-mist dark:bg-ink" />;
  }

  return (
    <DashboardShell
      homeHref="/student"
      groups={groups}
      mobile={[
        { href: "/student", label: "dashboard", exact: true },
        { href: "/student/homework", label: "homework" },
        { href: "/student/tests", label: "tests" },
        { href: "/student/fees", label: "fees" },
      ]}
      roleLabel="Student"
      personName={session.name}
      onLogout={() => {
        logout();
        router.push("/student/login");
      }}
      ask={{
        studentId: student.id,
        studentName: student.firstName,
        suggestions: ["What's my attendance?", "Do I have homework due?", "What are my latest results?"],
      }}
    >
      {children}
    </DashboardShell>
  );
}
