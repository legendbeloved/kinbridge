"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { demoStudents, demoTeachers, demoClasses, demoSchools, demoNotices, demoDocuments } from "@/lib/demo-data";
import { useAuth } from "@/lib/auth-context";
import { useParentStore } from "@/lib/parent-store";
import { useExperience } from "@/lib/experience";

type ResultType = "student" | "teacher" | "class" | "page" | "school" | "action";

type SearchResult = {
  id: string;
  type: ResultType;
  title: string;
  subtitle: string;
  href: string;
  studentId?: string;
};

// Category types for the palette tabs
type Category = "go" | "do" | "recent";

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

// The "Do" half of the palette â€” actions a role can start, not just pages to open.
const ACTIONS: Record<string, SearchResult[]> = {
  school_admin: [
    { id: "a-attendance", type: "action", title: "Mark today's attendance", subtitle: "Do", href: "/admin/attendance" },
    { id: "a-notice", type: "action", title: "Post a notice", subtitle: "Do", href: "/admin/notices" },
    { id: "a-broadcast", type: "action", title: "Send an emergency broadcast", subtitle: "Do", href: "/admin/broadcast" },
    { id: "a-doc", type: "action", title: "Generate a document", subtitle: "Do", href: "/admin/documents" },
    { id: "a-admissions", type: "action", title: "Open the admission queue", subtitle: "Do", href: "/admin/admissions" },
  ],
  teacher: [
    { id: "a-attendance", type: "action", title: "Mark attendance", subtitle: "Do", href: "/teacher/attendance" },
    { id: "a-homework", type: "action", title: "Assign homework", subtitle: "Do", href: "/teacher/homework" },
    { id: "a-marks", type: "action", title: "Enter exam marks", subtitle: "Do", href: "/teacher/exams" },
    { id: "a-ptm", type: "action", title: "Open PTM slots", subtitle: "Do", href: "/teacher/ptm" },
  ],
  student: [
    { id: "a-pay", type: "action", title: "Pay fees", subtitle: "Do", href: "/student/fees" },
    { id: "a-hw", type: "action", title: "Open homework", subtitle: "Do", href: "/student/homework" },
    { id: "a-assistant", type: "action", title: "Ask Kinbridge", subtitle: "Do", href: "/student/assistant" },
  ],
  parent: [
    { id: "a-pay", type: "action", title: "Pay fees", subtitle: "Do", href: "/parent/fees" },
    { id: "a-msg", type: "action", title: "Message a teacher", subtitle: "Do", href: "/parent/messages" },
    { id: "a-ptm", type: "action", title: "Book a PTM slot", subtitle: "Do", href: "/parent/ptm" },
    { id: "a-assistant", type: "action", title: "Ask Kinbridge", subtitle: "Do", href: "/parent/assistant" },
  ],
  super_admin: [
    { id: "a-schools", type: "action", title: "Review schools", subtitle: "Do", href: "/super-admin/schools" },
    { id: "a-users", type: "action", title: "Manage users", subtitle: "Do", href: "/super-admin/users" },
  ],
};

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
  const [actionMatches, setActionMatches] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { session } = useAuth();
  const setSelectedChildId = useParentStore((state) => state.setSelectedChildId);
  const recent = useExperience((state) => state.recent);
  const rememberSearch = useExperience((state) => state.rememberSearch);
  const clearRecent = useExperience((state) => state.clearRecent);
  const role = session?.role;
  const suggested = (role ? ACTIONS[role] ?? [] : []).slice(0, 3);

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
    const localActionMatches: SearchResult[] = [];
    (role ? ACTIONS[role] ?? [] : []).forEach((action) => {
      if (action.title.toLowerCase().includes(q) || action.subtitle.toLowerCase().includes(q)) {
        localActionMatches.push(action);
      }
    });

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
            subtitle: `${sectionKey} Â· ${student.admissionNumber}`,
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
              subtitle: `${student.className}-${student.section} Â· your child`,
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
            subtitle: `${teacher.subject} Â· ${teacher.employeeId}`,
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

    demoNotices.forEach((notice, index) => {
      if (notice.title.toLowerCase().includes(q) || notice.body.toLowerCase().includes(q)) {
        searchResults.push({
          id: `notice-${index}`,
          type: "page",
          title: notice.title,
          subtitle: `Notice Â· ${notice.date}`,
          href: role === "school_admin" ? "/admin/notices" : role === "student" ? "/student/notices" : role === "parent" ? "/parent/notices" : "/notices",
        });
      }
    });

    if (role === "school_admin" || role === "student") {
      demoDocuments.forEach((document) => {
        const student = demoStudents.find((item) => item.id === document.studentId);
        const label = `${document.docType.replaceAll("_", " ")} ${student ? student.firstName : ""}`.toLowerCase();
        if (label.includes(q) || document.qrToken.includes(q)) {
          searchResults.push({
            id: document.id,
            type: "page",
            title: document.docType.replaceAll("_", " "),
            subtitle: student ? `${student.firstName} ${student.lastName}` : "Document",
            href: role === "school_admin" ? "/admin/documents" : "/student/documents",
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
            subtitle: `${school.city} Â· ${school.status}`,
            href: `/super-admin/schools/${school.id}`,
          });
        }
      });
    }

    // Actions first â€” the palette should offer to do the thing, then to go to it.
    setActionMatches(localActionMatches);
    setResults([...localActionMatches, ...searchResults].slice(0, 8));
    setSelectedIndex(0);
  }, [query, role, session]);

  function openResult(result: SearchResult) {
    if (result.studentId && role === "parent") {
      setSelectedChildId(result.studentId);
    }
    rememberSearch({ title: result.title, href: result.href, type: result.type });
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

  const getTypeIcon = (type: ResultType) => {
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
      case "action":
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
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

  // Category tabs: Go to / Do / Recent
  const [selectedCategory, setSelectedCategory] = useState<Category>("go");

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="h-10 lg:h-11 px-2.5 sm:px-3 lg:w-full rounded-md glass-panel flex items-center gap-2 text-sm text-ink/60 dark:text-mist/60 hover:text-ink dark:hover:text-mist transition-colors"
        title="Search and actions (Cmd+K)"
      >
        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden lg:inline-flex ml-auto text-xs bg-ink/10 dark:bg-mist/10 px-1.5 py-0.5 rounded">
          Ctrl+K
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
            placeholder={role === "school_admin" ? "Search students, teachers, or type an action..." : role ? "Search pages or type an action..." : "Search the school site..."}
            className="flex-1 h-12 px-3 bg-transparent text-ink dark:text-mist placeholder-ink/40 dark:placeholder-mist/40 focus:outline-none"
            autoFocus
          />
          <kbd className="text-xs bg-ink/10 dark:bg-mist/10 px-1.5 py-0.5 rounded text-ink/60 dark:text-mist/60">
            ESC
          </kbd>
        </div>

        {/* Category Tabs */}
        <div className="flex border-b border-ink/10 dark:border-mist/10">
          <button
            type="button"
            onClick={() => setSelectedCategory("go")}
            className={`px-4 py-2 text-sm font-medium ${
              selectedCategory === "go"
                ? "text-marigold border-b-2 border-marigold"
                : "text-ink/60 dark:text-mist/60 hover:text-marigold"
            }`}
            aria-label="Go to pages"
          >
            Go to
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory("do")}
            className={`px-4 py-2 text-sm font-medium ${
              selectedCategory === "do" ? "text-marigold border-b-2 border-marigold" : "text-ink/60 dark:text-mist/60 hover:text-marigold"
            }`}
            aria-label="Do actions"
          >
            Do
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory("recent")}
            className={`px-4 py-2 text-sm font-medium ${
              selectedCategory === "recent" ? "text-marigold border-b-2 border-marigold" : "text-ink/60 dark:text-mist/60 hover:text-marigold"
            }`}
            aria-label="Recent searches"
          >
            Recent
          </button>
        </div>

        <div className="max-h-[60vh] sm:max-h-96 overflow-y-auto">
          {!query ? (
            <div className="py-2">
              {recent.length > 0 && (
                <div>
                  <div className="px-4 py-2 flex items-center justify-between text-xs text-ink/50">
                    <span>Recent</span>
                    <button type="button" className="underline" onClick={clearRecent}>Clear</button>
                  </div>
                  {recent.map((item) => (
                    <button
                      key={`${item.href}-${item.title}`}
                      type="button"
                      onClick={() => openResult({ id: item.href, type: "page", title: item.title, subtitle: item.type, href: item.href })}
                      className="w-full px-4 py-3 text-left text-sm hover:bg-ink/5 dark:hover:bg-mist/10"
                    >
                      {item.title}
                      <span className="block text-xs text-ink/50">{item.type}</span>
                    </button>
                  ))}
                </div>
              )}
              {suggested.length > 0 && (
                <div>
                  <div className="px-4 py-2 text-xs text-ink/50">Suggested actions</div>
                  {suggested.map((action) => (
                    <button
                      key={action.id}
                      type="button"
                      onClick={() => openResult(action)}
                      className="w-full px-4 py-3 flex items-center gap-3 text-left text-sm hover:bg-ink/5 dark:hover:bg-mist/10"
                    >
                      <span className="flex-shrink-0 p-1.5 rounded bg-marigold/15 text-marigold">{getTypeIcon(action.type)}</span>
                      {action.title}
                    </button>
                  ))}
                </div>
              )}
              {recent.length === 0 && suggested.length === 0 && (
                <div className="py-12 text-center text-ink/50 dark:text-mist/50 text-sm">
                  Type to search students, classes, notices, and pages
                </div>
              )}
            </div>
          ) : selectedCategory === "go" ? results.length === 0 ? (
            <div className="py-12 text-center text-ink/50 dark:text-mist/50 text-sm">No results found</div>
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
          ) : selectedCategory === "do" ? actionMatches.length === 0 ? (
            <div className="py-12 text-center text-ink/50 dark:text-mist/50 text-sm">No actions match</div>
          ) : (
            <div className="py-2">
              {actionMatches.map((action) => (
                <button
                  key={action.id}
                  onClick={() => openResult(action)}
                  className={`w-full px-4 py-3 flex items-center gap-3 text-left text-sm hover:bg-ink/5 dark:hover:bg-mist/10`}
                >
                  <span className="flex-shrink-0 p-1.5 rounded bg-marigold/15 text-marigold">{getTypeIcon(action.type)}</span>
                  {action.title}
                </button>
              ))}
            </div>
          ) : recent.length === 0 && suggested.length === 0 ? (
            <div className="py-12 text-center text-ink/50 dark:text-mist/50 text-sm">No recent searches</div>
          ) : (
            <div className="py-2">
              {recent.map((item) => (
                <button
                  key={`${item.href}-${item.title}`}
                  onClick={() => openResult({ id: item.href, type: "page", title: item.title, subtitle: item.type, href: item.href })}
                  className="w-full px-4 py-3 text-left text-sm hover:bg-ink/5 dark:hover:bg-mist/10"
                >
                  {item.title}
                  <span className="block text-xs text-ink/50">{item.type}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="px-4 py-2 border-t border-ink/10 dark:border-mist/10 hidden sm:flex items-center gap-4 text-xs text-ink/50 dark:text-mist/50">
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