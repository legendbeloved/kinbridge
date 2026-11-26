export type HelpArticle = {
  id: string;
  title: string;
  content: string;
  relatedPaths: string[];
};

export type HelpQuestion = {
  id: string;
  question: string;
  steps: string[];
  relatedPaths: string[];
};

export const helpArticles: HelpArticle[] = [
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

/** The "How do I…" half of help: a task, then the exact steps to finish it. */
export const helpQuestions: HelpQuestion[] = [
  {
    id: "mark-attendance",
    question: "How do I mark attendance?",
    steps: [
      "Open Attendance for the section you teach.",
      "Every student starts as present — tap the ones who are absent.",
      "Save once; the register locks for the day and parents are notified.",
    ],
    relatedPaths: ["/teacher/attendance", "/admin/attendance"],
  },
  {
    id: "post-notice",
    question: "How do I post a notice?",
    steps: [
      "Open Notices and write the title and body.",
      "Choose the channels — website, WhatsApp, and email.",
      "Post it. For closures and emergencies, use Emergency instead so it reaches every family at once.",
    ],
    relatedPaths: ["/admin/notices", "/admin/broadcast"],
  },
  {
    id: "pay-fees",
    question: "How do I pay a fee?",
    steps: [
      "Open Fees to see the amount due and the deadline.",
      "Pay online from the dashboard, or pay in instalments if the plan allows it.",
      "Keep the receipt — it carries a QR code you can verify later.",
    ],
    relatedPaths: ["/parent/fees", "/student/fees", "/fees"],
  },
  {
    id: "generate-document",
    question: "How do I generate a document?",
    steps: [
      "Open Documents and pick the type — ID card, marksheet, or certificate.",
      "Choose the student and generate it.",
      "Each document gets a QR code; scanning it opens the matching verified record.",
    ],
    relatedPaths: ["/admin/documents", "/student/documents"],
  },
  {
    id: "book-ptm",
    question: "How do I book a parent-teacher meeting?",
    steps: [
      "Open Meetings for your child's class teacher.",
      "Pick any slot still marked free.",
      "Confirm — the teacher sees the booking and the slot closes for others.",
    ],
    relatedPaths: ["/parent/ptm", "/teacher/ptm"],
  },
  {
    id: "check-result",
    question: "How do I check a result?",
    steps: [
      "Open Results and choose the term.",
      "Read the marks subject by subject, or download the marksheet.",
      "A marksheet with a QR code is the verified copy.",
    ],
    relatedPaths: ["/student/results", "/parent/results", "/teacher/exams"],
  },
  {
    id: "verify-document",
    question: "How do I verify a document?",
    steps: [
      "Open the Verify page.",
      "Enter the QR code printed on the document.",
      "You will see the student and the document it belongs to — or a clear message that nothing matches.",
    ],
    relatedPaths: ["/verify"],
  },
  {
    id: "message-teacher",
    question: "How do I message a teacher?",
    steps: [
      "Open Messages and choose the teacher.",
      "The thread is about one child, so nothing gets mixed up.",
      "Send it; you can come back and read the reply whenever it suits you.",
    ],
    relatedPaths: ["/parent/messages", "/teacher/messages"],
  },
];
