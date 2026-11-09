"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

interface HelpArticle {
  id: string;
  title: string;
  content: string;
  relatedPaths: string[];
}

const helpArticles: HelpArticle[] = [
  {
    id: "students",
    title: "Managing Students",
    content: "Add new students, view student profiles, track attendance, fees, and academic performance. Use the search to find students by name or admission number.",
    relatedPaths: ["/admin/students", "/admin/students/new", "/admin/students/"],
  },
  {
    id: "teachers",
    title: "Managing Teachers",
    content: "Add teachers, assign subjects and classes, track their teaching schedules. Teachers can mark attendance and enter exam marks for their assigned sections.",
    relatedPaths: ["/admin/teachers", "/admin/teachers/new"],
  },
  {
    id: "attendance",
    title: "Attendance Management",
    content: "Mark daily attendance for each section. Track attendance percentages and identify students with low attendance (below 85%). Attendance records are used for reports and parent notifications.",
    relatedPaths: ["/admin/attendance", "/teacher/attendance", "/student/attendance", "/parent/attendance"],
  },
  {
    id: "fees",
    title: "Fee Management",
    content: "Set up fee structures, track pending payments, and record fee collections. Parents can pay fees online through the public site or their dashboard.",
    relatedPaths: ["/admin/fees", "/student/fees", "/parent/fees", "/fees"],
  },
  {
    id: "exams",
    title: "Exam Management",
    content: "Create exams, enter marks for each student and subject. Results are automatically calculated and displayed to students and parents. Generate report cards with AI summaries.",
    relatedPaths: ["/admin/exams", "/teacher/exams", "/student/results", "/parent/results"],
  },
  {
    id: "notices",
    title: "School Notices",
    content: "Post notices that appear on the public site, student dashboards, and parent dashboards. Urgent notices can be broadcast via email and WhatsApp.",
    relatedPaths: ["/admin/notices", "/admin/broadcast", "/student/notices", "/parent/notices", "/notices"],
  },
  {
    id: "documents",
    title: "Document Generation",
    content: "Generate official documents like transfer certificates, bonafide certificates, and mark sheets. Each document includes a QR code for verification.",
    relatedPaths: ["/admin/documents", "/student/documents", "/verify"],
  },
  {
    id: "homework",
    title: "Homework Management",
    content: "Teachers can assign homework to their sections. Students can view assignments and mark them as submitted. Track submission counts per homework.",
    relatedPaths: ["/admin/homework", "/teacher/homework", "/student/homework", "/parent/homework"],
  },
  {
    id: "timetable",
    title: "Class Timetable",
    content: "View and manage the weekly schedule for each class. Assign subjects and teachers to each time slot. Handle substitute teacher assignments when needed.",
    relatedPaths: ["/admin/timetable", "/teacher/timetable"],
  },
  {
    id: "behavior",
    title: "Behavior & Merit Tracking",
    content: "Record merits and incidents for students. Track behavior points over time. Behavior records are included in AI-generated report summaries.",
    relatedPaths: ["/teacher/behavior", "/student/behavior", "/parent/behavior"],
  },
  {
    id: "ptm",
    title: "Parent-Teacher Meetings",
    content: "Schedule PTM slots, allow parents to book appointments. View booking history and manage meeting schedules.",
    relatedPaths: ["/teacher/ptm", "/parent/ptm"],
  },
  {
    id: "messages",
    title: "Messaging",
    content: "Send messages between teachers and parents. Each conversation is threaded by student. Messages are async and can be read when convenient.",
    relatedPaths: ["/teacher/messages", "/parent/messages"],
  },
  {
    id: "materials",
    title: "Study Materials",
    content: "Teachers can share study materials, notes, and resources with their classes. Students can access these materials anytime.",
    relatedPaths: ["/teacher/materials", "/student/materials"],
  },
  {
    id: "online-classes",
    title: "Online Classes",
    content: "Schedule online class sessions with meeting links. Students can join classes directly from their dashboard.",
    relatedPaths: ["/teacher/online-classes", "/student/online-classes"],
  },
  {
    id: "dashboard",
    title: "Dashboard Overview",
    content: "Your dashboard shows an overview of relevant information based on your role. View attendance, fees, homework, and recent activity at a glance.",
    relatedPaths: ["/admin", "/teacher", "/student", "/parent"],
  },
];

export function ContextualHelp() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const [relevantArticle, setRelevantArticle] = useState<HelpArticle | null>(null);

  useEffect(() => {
    const article = helpArticles.find((a) =>
      a.relatedPaths.some((path) => pathname.startsWith(path))
    );
    setRelevantArticle(article || null);
  }, [pathname]);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 rounded-md hover:bg-ink/5 dark:hover:bg-mist/10 transition-colors text-ink/60 dark:text-mist/60"
        title="Help"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
      <div className="relative w-full max-w-2xl bg-mist dark:bg-ink rounded-lg shadow-glass border border-ink/10 dark:border-mist/10 overflow-hidden max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-ink/10 dark:border-mist/10">
          <h2 className="text-lg font-display font-medium">Help & Documentation</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 rounded hover:bg-ink/5 dark:hover:bg-mist/10"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          {relevantArticle && (
            <div className="mb-6 p-4 bg-marigold/10 rounded-lg border border-marigold/20">
              <h3 className="font-medium text-marigold mb-2">Relevant to this page</h3>
              <h4 className="font-display font-medium text-ink dark:text-mist mb-2">{relevantArticle.title}</h4>
              <p className="text-sm text-ink/70 dark:text-mist/70">{relevantArticle.content}</p>
            </div>
          )}
          <div>
            <h3 className="font-display font-medium text-ink dark:text-mist mb-4">All Topics</h3>
            <div className="space-y-3">
              {helpArticles.map((article) => (
                <div
                  key={article.id}
                  className={`p-4 rounded-lg border transition-colors ${
                    relevantArticle?.id === article.id
                      ? "bg-marigold/10 border-marigold/20"
                      : "bg-ink/5 dark:bg-mist/5 border-ink/10 dark:border-mist/10 hover:bg-ink/10 dark:hover:bg-mist/10"
                  }`}
                >
                  <h4 className="font-medium text-ink dark:text-mist mb-1">{article.title}</h4>
                  <p className="text-sm text-ink/60 dark:text-mist/60">{article.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
