"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { demoStudents, demoTeachers, demoClasses, demoSchools } from "@/lib/demo-data";
import { useAuth } from "@/lib/auth-context";
import { useParentStore } from "@/lib/parent-store";

type SearchResult = {
  id: string;
  type: "student" | "teacher" | "class" | "page" | "school";
  title: string;
  subtitle: string;
  href: string;
  studentId?: string;
};

const PUBLIC_PAGES: SearchResult[] = [
  { id: "about", type: "page", title: "About", subtitle: "School story", href: "/about" },
  { id: "academics", type: "page", title: "Academics", subtitle: "Nursery through Grade 12", href: "/academics" },
  { id: "faculty", type: "page", title: "Faculty", subtitle: "Teacher directory", href: "/faculty" },
  { id: "events", type: "page", title: "Events", subtitle: "Upcoming and past events", href: "/events" },
  { id: "notices", type: "page", title: "Notices", subtitle: "School notice board", href: "/notices" },
  { id: "admissions", type: "page", title: "Admissions", subtitle: "Apply online", href: "/admissions" },
  { id: "fees", type: "page", title: "Pay fees", subtitle: "Look up what is due", href: "/fees" },
  { id: "results", type: "page", title: "Results", subtitle: "Check an exam result", href: "/results" },
  { id: "verify", type: "page", title: "Verify a document", subtitle: "Check a QR code", href: "/verify" },
  { id: "contact", type: "page", title: "Contact", subtitle: "Reach the school office", href: "/contact" },
];

const ROLE_PAGES: Record<string, SearchResult[]> = {
  school_admin: [
    { id: "admin-students", type: "page", title: "Students", subtitle: "Admin", href: "/admin/students" },
    { id: "admin-attendance", type: "page", title: "Attendance", subtitle: "Admin", href: "/admin/attendance" },
    { id: "admin-fees", type: "page", title: "Fees", subtitle: "Admin", href: "/admin/fees" },
    { id: "admin-exams", type: "page", title: "Exams", subtitle: "Admin", href: "/admin/exams" },
    { id: "admin-tests", type: "page", title: "Computer-based tests", subtitle: "Admin", href: "/admin/tests" },
    { id: "admin-notices", type: "page", title: "Notices", subtitle: "Admin", href: "/admin/notices" },
  ],
  teacher: [
    { id: "teacher-attendance", type: "page", title: "Attendance", subtitle: "Teacher", href: "/teacher/attendance" },
    { id: "teacher-homework", type: "page", title: "Homework", subtitle: "Teacher", href: "/teacher/homework" },
    { id: "teacher-exams", type: "page", title: "Exam marks", subtitle: "Teacher", href: "/teacher/exams" },
    { id: "teacher-tests", type: "page", title: "Computer-based tests", subtitle: "Teacher", href: "/teacher/tests" },
    { id: "teacher-progress", type: "page", title: "Student progress", subtitle: "Teacher", href: "/teacher/progress" },
  ],
  student: [
    { id: "student-profile", type: "page", title: "Profile", subtitle: "Student", href: "/student/profile" },
    { id: "student-homework", type: "page", title: "Homework", subtitle: "Student", href: "/student/homework" },
    { id: "student-results", type: "page", title: "Results", subtitle: "Student", href: "/student/results" },
    { id: "student-tests", type: "page", title: "Tests", subtitle: "Student", href: "/student/tests" },
    { id: "student-fees", type: "page", title: "Fees", subtitle: "Student", href: "/student/fees" },
    { id: "student-documents", type: "page", title: "Documents", subtitle: "Student", href: "/student/documents" },
  ],
  parent: [
    { id: "parent-attendance", type: "page", title: "Attendance", subtitle: "Parent", href: "/parent/attendance" },
    { id: "parent-homework", type: "page", title: "Homework", subtitle: "Parent", href: "/parent/homework" },
    { id: "parent-results", type: "page", title: "Results", subtitle: "Parent", href: "/parent/results" },
    { id: "parent-fees", type: "page", title: "Fees", subtitle: "Parent", href: "/parent/fees" },
    { id: "parent-messages", type: "page", title: "Messages", subtitle: "Parent", href: "/parent/messages" },
  ],
  super_admin: [
    { id: "sa-schools", type: "page", title: "Schools", subtitle: "Super admin", href: "/super-admin/schools" },
    { id: "sa-users", type: "page", title: "Users", subtitle: "Super admin", href: "/super-admin/users" },
    { id: "sa-roles", type: "page", title: "Roles", subtitle: "Super admin", href: "/super-admin/roles" },
  ],
};

export function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { session } = useAuth();
  const setSelectedChildId = useParentStore((state) => state.setSelectedChildId);
  const role = session?.role;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setSelectedIndex(0);
      return;
    }

    const q = query.toLowerCase();
    const searchResults: SearchResult[] = [];
    const pages = role ? ROLE_PAGES[role] ?? [] : PUBLIC_PAGES;
    pages.forEach((page) => {
      if (page.title.toLowerCase().includes(q) || page.subtitle.toLowerCase().includes(q)) {
        searchResults.push(page);
      }
    });

    if (role === "school_admin" || role === "teacher") {
      const teacher = role === "teacher" ? demoTeachers.find((item) => item.name === session?.name) : undefined;
      demoStudents.forEach((student) => {
        const sectionKey = `${student.className}-${student.section}`;
        if (teacher && !teacher.sectionsTeaching.includes(sectionKey)) return;
        const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
        if (
          fullName.includes(q) ||
          student.admissionNumber.toLowerCase().includes(q) ||
          sectionKey.toLowerCase().includes(q)
        ) {
          searchResults.push({
            id: student.id,
            type: "student",
            title: `${student.firstName} ${student.lastName}`,
            subtitle: `${sectionKey} · ${student.admissionNumber}`,
            href: role === "school_admin" ? `/admin/students/${student.id}` : "/teacher/progress",
            studentId: student.id,
          });
        }
      });
    }

    if (role === "parent" && session) {
      demoStudents
        .filter((student) => student.parentName === session.name)
        .forEach((student) => {
          const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
          if (fullName.includes(q) || student.admissionNumber.toLowerCase().includes(q)) {
            searchResults.push({
              id: student.id,
              type: "student",
              title: `${student.firstName} ${student.lastName}`,
              subtitle: `${student.className}-${student.section} · your child`,
              href: "/parent",
              studentId: student.id,
            });
          }
        });
    }

    if (role === "school_admin") {
      demoTeachers.forEach((teacher) => {
        if (
          teacher.name.toLowerCase().includes(q) ||
          teacher.subject.toLowerCase().includes(q) ||
          teacher.employeeId.toLowerCase().includes(q)
        ) {
          searchResults.push({
            id: teacher.id,
            type: "teacher",
            title: teacher.name,
            subtitle: `${teacher.subject} · ${teacher.employeeId}`,
            href: "/admin/teachers",
          });
        }
      });

      demoClasses.forEach((cls) => {
        if (cls.name.toLowerCase().includes(q)) {
          cls.sections.forEach((section) => {
            searchResults.push({
              id: `${cls.name}-${section}`,
              type: "class",
              title: `${cls.name}-${section}`,
              subtitle: "Class & Section",
              href: "/admin/classes",
            });
          });
        }
      });
    }

    if (role === "super_admin") {
      demoSchools.forEach((school) => {
        if (
          school.name.toLowerCase().includes(q) ||
          school.city.toLowerCase().includes(q) ||
          school.slug.toLowerCase().includes(q)
        ) {
          searchResults.push({
            id: school.id,
            type: "school",
            title: school.name,
            subtitle: `${school.city} · ${school.status}`,
            href: `/super-admin/schools/${school.id}`,
          });
        }
      });
    }

    setResults(searchResults.slice(0, 8));
    setSelectedIndex(0);
  }, [query, role, session]);

  function openResult(result: SearchResult) {
    if (result.studentId && role === "parent") {
      setSelectedChildId(result.studentId);
    }
    router.push(result.href);
    setIsOpen(false);
    setQuery("");
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      const selected = results[selectedIndex];
      if (!selected) return;
      e.preventDefault();
      openResult(selected);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "student":
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        );
      case "teacher":
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        );
      case "class":
      case "school":
      case "page":
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        );
      default:
        return null;
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="h-9 px-3 rounded-md glass-panel flex items-center gap-2 text-sm text-ink/60 dark:text-mist/60 hover:text-ink dark:hover:text-mist transition-colors"
        title="Search (Cmd+K)"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden sm:inline-flex ml-auto text-xs bg-ink/10 dark:bg-mist/10 px-1.5 py-0.5 rounded">
          ⌘K
        </kbd>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-3 sm:px-4">
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
      <div className="relative w-full max-w-2xl bg-mist dark:bg-ink rounded-lg shadow-glass border border-ink/10 dark:border-mist/10 overflow-hidden">
        <div className="flex items-center px-4 border-b border-ink/10 dark:border-mist/10">
          <svg className="w-5 h-5 text-ink/40 dark:text-mist/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={role === "school_admin" ? "Search students, teachers, classes..." : role ? "Search your pages..." : "Search the school site..."}
            className="flex-1 h-12 px-3 bg-transparent text-ink dark:text-mist placeholder-ink/40 dark:placeholder-mist/40 focus:outline-none"
            autoFocus
          />
          <kbd className="text-xs bg-ink/10 dark:bg-mist/10 px-1.5 py-0.5 rounded text-ink/60 dark:text-mist/60">
            ESC
          </kbd>
        </div>
        <div className="max-h-96 overflow-y-auto">
          {results.length === 0 ? (
            <div className="py-12 text-center text-ink/50 dark:text-mist/50 text-sm">
              {query ? "No results found" : "Type to search..."}
            </div>
          ) : (
            <div className="py-2">
              {results.map((result, index) => (
                <button
                  key={result.id}
                  onClick={() => openResult(result)}
                  className={`w-full px-4 py-3 flex items-center gap-3 text-left transition-colors ${
                    index === selectedIndex
                      ? "bg-marigold/10 text-marigold"
                      : "hover:bg-ink/5 dark:hover:bg-mist/10 text-ink dark:text-mist"
                  }`}
                >
                  <div className="flex-shrink-0 p-1.5 rounded bg-ink/10 dark:bg-mist/10">
                    {getTypeIcon(result.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm">{result.title}</div>
                    <div className="text-xs text-ink/60 dark:text-mist/60 truncate">{result.subtitle}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="px-4 py-2 border-t border-ink/10 dark:border-mist/10 flex items-center gap-4 text-xs text-ink/50 dark:text-mist/50">
          <span className="flex items-center gap-1">
            <kbd className="bg-ink/10 dark:bg-mist/10 px-1 rounded">↑↓</kbd>
            Navigate
          </span>
          <span className="flex items-center gap-1">
            <kbd className="bg-ink/10 dark:bg-mist/10 px-1 rounded">↵</kbd>
            Select
          </span>
          <span className="flex items-center gap-1">
            <kbd className="bg-ink/10 dark:bg-mist/10 px-1 rounded">ESC</kbd>
            Close
          </span>
        </div>
      </div>
    </div>
  );
}
