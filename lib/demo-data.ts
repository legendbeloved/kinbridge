export type Student = {
  id: string;
  admissionNumber: string;
  firstName: string;
  lastName: string;
  className: string;
  section: string;
  dob: string;
  gender: "Female" | "Male";
  parentName: string;
  parentPhone: string;
  status: "active" | "alumni" | "transferred";
  picture?: string; // URL to profile picture
  bio?: string; // Short biography
};

export const demoStudents: Student[] = [
  { id: "s1", admissionNumber: "KB2026-014", firstName: "Aisha", lastName: "Rahman", className: "Grade 8", section: "A", dob: "2016-03-12", gender: "Female", parentName: "Imran Rahman", parentPhone: "9845012345", status: "active", picture: "/images/avatars/student1.jpg", bio: "President of the Science Club, passionate about robotics and space exploration." },
  { id: "s2", admissionNumber: "KB2026-015", firstName: "Rohan", lastName: "Patil", className: "Grade 8", section: "A", dob: "2016-05-02", gender: "Male", parentName: "Sunita Patil", parentPhone: "9845012346", status: "active", picture: "/images/avatars/student2.jpg", bio: "Captain of the football team, also plays cricket and volunteers at the community center." },
  { id: "s3", admissionNumber: "KB2026-021", firstName: "Meera", lastName: "Krishnan", className: "Grade 7", section: "B", dob: "2017-01-18", gender: "Female", parentName: "Arun Krishnan", parentPhone: "9845012347", status: "active", picture: "/images/avatars/student3.jpg", bio: "Class topper in Mathematics, participates in the school debate team." },
  { id: "s4", admissionNumber: "KB2026-022", firstName: "Vivaan", lastName: "Shetty", className: "Grade 7", section: "B", dob: "2017-02-27", gender: "Male", parentName: "Divya Shetty", parentPhone: "9845012348", status: "active", picture: "/images/avatars/student4.jpg", bio: "President of the Math Club, aspiring engineer, loves solving puzzles." },
  { id: "s5", admissionNumber: "KB2026-030", firstName: "Zoya", lastName: "Khan", className: "Grade 7", section: "A", dob: "2017-06-09", gender: "Female", parentName: "Farhan Khan", parentPhone: "9845012349", status: "active", picture: "/images/avatars/student5.jpg", bio: "Violinist in the school orchestra, avid reader of sci-fi novels." },
  { id: "s6", admissionNumber: "KB2026-041", firstName: "Aditya", lastName: "Rao", className: "Grade 6", section: "A", dob: "2018-04-14", gender: "Male", parentName: "Lakshmi Rao", parentPhone: "9845012350", status: "active" },
  { id: "s7", admissionNumber: "KB2026-042", firstName: "Ishita", lastName: "Bose", className: "Grade 6", section: "A", dob: "2018-08-30", gender: "Female", parentName: "Sandeep Bose", parentPhone: "9845012351", status: "active" },
  { id: "s8", admissionNumber: "KB2026-008", firstName: "Kabir", lastName: "Malhotra", className: "Grade 8", section: "A", dob: "2016-11-05", gender: "Male", parentName: "Neha Malhotra", parentPhone: "9845012352", status: "active" },
  { id: "s9", admissionNumber: "KB2026-050", firstName: "Zainab", lastName: "Rahman", className: "Grade 6", section: "A", dob: "2018-09-22", gender: "Female", parentName: "Imran Rahman", parentPhone: "9845012345", status: "active" },
  { id: "s10", admissionNumber: "KB2013-006", firstName: "Rhea", lastName: "Sharma", className: "Grade 12", section: "A", dob: "2008-01-30", gender: "Female", parentName: "Anil Sharma", parentPhone: "9845019001", status: "alumni" },
];

export const demoClasses = [
  { name: "Grade 6", sections: ["A"] },
  { name: "Grade 7", sections: ["A", "B"] },
  { name: "Grade 8", sections: ["A"] },
  { name: "Grade 9", sections: ["A"] },
];

export const demoAttendanceSummary: Record<string, { present: number; total: number }> = {
  s1: { present: 42, total: 45 },
  s2: { present: 44, total: 45 },
  s3: { present: 38, total: 45 },
  s4: { present: 41, total: 45 },
  s5: { present: 45, total: 45 },
  s6: { present: 39, total: 42 },
  s7: { present: 40, total: 42 },
  s8: { present: 43, total: 45 },
  s9: { present: 40, total: 42 },
};

export const demoResults: Record<string, { subject: string; marks: number; max: number }[]> = {
  s1: [
    { subject: "Mathematics", marks: 88, max: 100 },
    { subject: "Science", marks: 91, max: 100 },
    { subject: "English", marks: 85, max: 100 },
    { subject: "Social Studies", marks: 79, max: 100 },
  ],
  s9: [
    { subject: "Mathematics", marks: 74, max: 100 },
    { subject: "Science", marks: 80, max: 100 },
    { subject: "English", marks: 88, max: 100 },
  ],
};

export const demoFees: Record<string, { feeName: string; amount: number; dueDate: string; status: "paid" | "pending" }> = {
  s1: { feeName: "Term 2 Tuition Fee", amount: 18500, dueDate: "31 Jul 2026", status: "pending" },
  s2: { feeName: "Term 2 Tuition Fee", amount: 18500, dueDate: "31 Jul 2026", status: "paid" },
  s3: { feeName: "Term 2 Tuition Fee", amount: 17200, dueDate: "31 Jul 2026", status: "paid" },
  s4: { feeName: "Term 2 Tuition Fee", amount: 17200, dueDate: "31 Jul 2026", status: "pending" },
  s5: { feeName: "Term 2 Tuition Fee", amount: 17200, dueDate: "31 Jul 2026", status: "paid" },
  s6: { feeName: "Term 2 Tuition Fee", amount: 15800, dueDate: "31 Jul 2026", status: "pending" },
  s7: { feeName: "Term 2 Tuition Fee", amount: 15800, dueDate: "31 Jul 2026", status: "paid" },
  s8: { feeName: "Term 2 Tuition Fee", amount: 18500, dueDate: "31 Jul 2026", status: "paid" },
  s9: { feeName: "Term 2 Tuition Fee", amount: 15800, dueDate: "31 Jul 2026", status: "pending" },
};

export type Teacher = {
  id: string;
  employeeId: string;
  name: string;
  subject: string;
  qualification: string;
  joiningDate: string;
  status: "active";
  sectionsTeaching: string[];
  classTeacherOf?: string;
  picture?: string; // URL to profile picture
  bio?: string; // Short biography
};

export const demoTeachers: Teacher[] = [
  { id: "t1", employeeId: "EMP-101", name: "Rohan Mehta", subject: "Mathematics", qualification: "M.Sc Mathematics, B.Ed", joiningDate: "2014-06-01", status: "active", sectionsTeaching: ["Grade 7-A", "Grade 7-B", "Grade 8-A"], classTeacherOf: "Grade 7-A", picture: "/images/avatars/teacher1.jpg", bio: "Math department lead, coaches the school quiz team, believes every student can love numbers with the right approach." },
  { id: "t2", employeeId: "EMP-102", name: "Fatima Sheikh", subject: "Science", qualification: "M.Sc Physics, B.Ed", joiningDate: "2017-06-01", status: "active", sectionsTeaching: ["Grade 7-A", "Grade 7-B", "Grade 8-A"], classTeacherOf: "Grade 7-B", picture: "/images/avatars/teacher2.jpg", bio: "Science teacher and lab coordinator, runs the annual science fair, loves making complex concepts simple." },
  { id: "t3", employeeId: "EMP-103", name: "Arjun Desai", subject: "Social Studies", qualification: "M.A History, B.Ed", joiningDate: "2020-06-01", status: "active", sectionsTeaching: ["Grade 7-A", "Grade 7-B", "Grade 8-A"], classTeacherOf: "Grade 8-A", picture: "/images/avatars/teacher3.jpg", bio: "History teacher and debate club mentor, passionate about connecting past events to present-day civic life." },
  { id: "t4", employeeId: "EMP-104", name: "Priya Iyer", subject: "English", qualification: "M.A English, B.Ed", joiningDate: "2019-06-01", status: "active", sectionsTeaching: ["Grade 6-A", "Grade 7-A", "Grade 7-B"], classTeacherOf: "Grade 6-A", picture: "/images/avatars/teacher4.jpg", bio: "English teacher and drama coach, runs the school literary magazine, believes stories build empathy." },
  { id: "t5", employeeId: "EMP-105", name: "Suresh Kumar", subject: "Computer Science", qualification: "M.Tech CSE", joiningDate: "2021-06-01", status: "active", sectionsTeaching: ["Grade 7-A", "Grade 7-B", "Grade 8-A"], picture: "/images/avatars/teacher5.jpg", bio: "Computer science teacher and IT coordinator, manages the school computer lab, teaches coding from scratch." },
];

export type SchoolClass = { name: string; sections: { name: string; classTeacher: string }[] };

export const demoClassDetail: SchoolClass[] = [
  { name: "Grade 6", sections: [{ name: "A", classTeacher: "Priya Iyer" }] },
  { name: "Grade 7", sections: [{ name: "A", classTeacher: "Rohan Mehta" }, { name: "B", classTeacher: "Fatima Sheikh" }] },
  { name: "Grade 8", sections: [{ name: "A", classTeacher: "Arjun Desai" }] },
  { name: "Grade 9", sections: [{ name: "A", classTeacher: "Unassigned" }] },
];

export type Homework = {
  id: string;
  className: string;
  subject: string;
  title: string;
  dueDate: string;
  submittedCount: number;
  totalCount: number;
};

export const demoHomework: Homework[] = [
  { id: "h1", className: "Grade 8-A", subject: "Mathematics", title: "Chapter 6 exercises 1–10", dueDate: "24 Jul 2026", submittedCount: 5, totalCount: 8 },
  { id: "h2", className: "Grade 7-B", subject: "Science", title: "Lab report — plant cells", dueDate: "23 Jul 2026", submittedCount: 2, totalCount: 2 },
  { id: "h3", className: "Grade 7-A", subject: "English", title: "Essay — 'My Favourite Season'", dueDate: "25 Jul 2026", submittedCount: 0, totalCount: 5 },
];

export type Exam = {
  id: string;
  name: string;
  academicYear: string;
  startDate: string;
  endDate: string;
};

export const demoExams: Exam[] = [
  { id: "e1", name: "Term 2 Mid-term", academicYear: "2026-27", startDate: "2026-07-10", endDate: "2026-07-18" },
  { id: "e2", name: "Term 1 Final", academicYear: "2026-27", startDate: "2026-03-15", endDate: "2026-03-25" },
];

export const demoSubjects = ["Mathematics", "Science", "English", "Social Studies", "Computer Science"];

export type FeeStructure = {
  id: string;
  name: string;
  className: string;
  amount: number;
  dueDate: string;
  academicYear: string;
  totalInstallments?: number; // omitted or 1 = pay in full
};

export const demoFeeStructures: FeeStructure[] = [
  { id: "fs1", name: "Term 2 Tuition Fee", className: "Grade 8", amount: 18500, dueDate: "31 Jul 2026", academicYear: "2026-27" },
  { id: "fs2", name: "Term 2 Tuition Fee", className: "Grade 7", amount: 17200, dueDate: "31 Jul 2026", academicYear: "2026-27" },
  { id: "fs3", name: "Term 2 Tuition Fee", className: "Grade 6", amount: 15800, dueDate: "31 Jul 2026", academicYear: "2026-27" },
];

export type Activity = {
  id: string;
  type: "attendance" | "homework" | "fees" | "notice" | "document" | "result";
  title: string;
  description: string;
  timestamp: Date;
  user?: string;
};

export const demoActivities: Activity[] = [
  {
    id: "a1",
    type: "attendance",
    title: "Attendance marked",
    description: "Grade 8-A attendance for 31 Jul 2026",
    timestamp: new Date(Date.now() - 5 * 60000),
    user: "Rohan Mehta",
  },
  {
    id: "a2",
    type: "homework",
    title: "Homework submitted",
    description: "Aisha Rahman submitted Mathematics homework",
    timestamp: new Date(Date.now() - 30 * 60000),
    user: "Aisha Rahman",
  },
  {
    id: "a3",
    type: "fees",
    title: "Fee payment received",
    description: "Term 2 Tuition Fee paid by Rohan Patil",
    timestamp: new Date(Date.now() - 2 * 3600000),
    user: "Admin",
  },
  {
    id: "a4",
    type: "notice",
    title: "New notice posted",
    description: "School closed on 2 Aug 2026 for maintenance",
    timestamp: new Date(Date.now() - 4 * 3600000),
    user: "Admin",
  },
  {
    id: "a5",
    type: "document",
    title: "Document generated",
    description: "Transfer certificate issued to Rhea Sharma",
    timestamp: new Date(Date.now() - 24 * 3600000),
    user: "Admin",
  },
  {
    id: "a6",
    type: "result",
    title: "Results published",
    description: "Term 2 Mid-term results for Grade 8-A",
    timestamp: new Date(Date.now() - 48 * 3600000),
    user: "Admin",
  },
];

export type School = {
  id: string;
  name: string;
  slug: string;
  boardType: string;
  city: string;
  status: "pending" | "approved" | "suspended";
  studentCount: number;
  requestedAt: string;
  approvedAt?: string;
  contactName: string;
  contactPhone: string;
};

export const demoSchools: School[] = [
  { id: "sch1", name: "Kinbridge Demo School", slug: "kinbridge-demo", boardType: "CBSE", city: "Bengaluru", status: "approved", studentCount: 9, requestedAt: "1 Jan 2026", approvedAt: "3 Jan 2026", contactName: "Kavitha Nair", contactPhone: "9845000001" },
  { id: "sch2", name: "Sunrise Public School", slug: "sunrise-public", boardType: "ICSE", city: "Pune", status: "pending", studentCount: 0, requestedAt: "22 Jul 2026", contactName: "Ramesh Iyer", contactPhone: "9845000002" },
  { id: "sch3", name: "Green Valley Academy", slug: "green-valley", boardType: "State Board", city: "Hyderabad", status: "pending", studentCount: 0, requestedAt: "23 Jul 2026", contactName: "Sowmya Reddy", contactPhone: "9845000003" },
  { id: "sch4", name: "Lotus International School", slug: "lotus-intl", boardType: "IB", city: "Mumbai", status: "approved", studentCount: 340, requestedAt: "10 Feb 2026", approvedAt: "12 Feb 2026", contactName: "Anand Kulkarni", contactPhone: "9845000004" },
  { id: "sch5", name: "Riverside Convent", slug: "riverside-convent", boardType: "CBSE", city: "Chennai", status: "suspended", studentCount: 210, requestedAt: "5 Mar 2026", approvedAt: "8 Mar 2026", contactName: "Fr. Thomas Mathew", contactPhone: "9845000005" },
];

export type TimetableSlot = {
  id: string;
  sectionKey: string; // "Grade 7-A" — matches the className-section pattern used everywhere else
  subject: string;
  teacherId: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  substituteTeacherId?: string; // schema-ready; Substitute Teacher Assignment (still queued) is what actually sets this
};

const WEEK_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const PERIOD_TIMES: [string, string][] = [
  ["09:00", "09:45"],
  ["09:45", "10:30"],
  ["11:00", "11:45"],
  ["11:45", "12:30"],
];

// What each section is actually staffed for right now — pulled from
// teachers' own sectionsTeaching, not invented separately. Grade 6-A and
// the brand-new Grade 9-A (from Promotion) are genuinely thin on staffing
// still; that's a real gap, not a data-generation oversight.
const SECTION_STAFFING: Record<string, { subject: string; teacherId: string }[]> = {
  "Grade 6-A": [{ subject: "English", teacherId: "t4" }],
  "Grade 7-A": [
    { subject: "Mathematics", teacherId: "t1" },
    { subject: "Science", teacherId: "t2" },
    { subject: "English", teacherId: "t4" },
    { subject: "Social Studies", teacherId: "t3" },
    { subject: "Computer Science", teacherId: "t5" },
  ],
  "Grade 7-B": [
    { subject: "Mathematics", teacherId: "t1" },
    { subject: "Science", teacherId: "t2" },
    { subject: "English", teacherId: "t4" },
    { subject: "Social Studies", teacherId: "t3" },
    { subject: "Computer Science", teacherId: "t5" },
  ],
  "Grade 8-A": [
    { subject: "Mathematics", teacherId: "t1" },
    { subject: "Science", teacherId: "t2" },
    { subject: "Social Studies", teacherId: "t3" },
    { subject: "Computer Science", teacherId: "t5" },
  ],
};

function buildDemoTimetable(): TimetableSlot[] {
  const slots: TimetableSlot[] = [];
  let n = 1;
  // Builds slot-by-slot across ALL sections together (not section-by-section)
  // so a teacher who covers multiple sections — Rohan Mehta teaches Math in
  // three of them — never ends up double-booked at the same day/period.
  WEEK_DAYS.forEach((day, dayIndex) => {
    PERIOD_TIMES.forEach((period, periodIndex) => {
      const busyTeachers = new Set<string>();
      for (const [sectionKey, pairs] of Object.entries(SECTION_STAFFING)) {
        if (pairs.length === 0) continue;
        let assigned: { subject: string; teacherId: string } | null = null;
        for (let attempt = 0; attempt < pairs.length; attempt++) {
          const candidate = pairs[(periodIndex + dayIndex + attempt) % pairs.length]!;
          if (!busyTeachers.has(candidate.teacherId)) {
            assigned = candidate;
            break;
          }
        }
        if (assigned) {
          busyTeachers.add(assigned.teacherId);
          slots.push({
            id: `tt${n++}`,
            sectionKey,
            subject: assigned.subject,
            teacherId: assigned.teacherId,
            dayOfWeek: day,
            startTime: period[0],
            endTime: period[1],
          });
        }
        // else: every option for this section is already teaching elsewhere
        // this period — left free rather than forced into a double-booking.
      }
    });
  });
  return slots;
}

// Rotates each section's actually-assigned subject/teacher pairs across the
// week (round-robin by day+period) rather than repeating one subject in the
// same slot all week — closer to how a real timetable reads.
export const demoTimetable: TimetableSlot[] = buildDemoTimetable();

// Substitute Teacher Assignment (queued item #12) — one real assignment
// seeded here so the feature has genuine data from the start.
// First attempt hardcoded a specific teacher pair (Fatima out, Rohan
// covers her Grade 8-A Science slot) without checking Rohan's own
// schedule first — turned out every one of her slots in that section
// landed at a time he was already teaching something else, which would
// have silently double-booked him, the same class of bug the base
// generator had. Fixed by searching for a slot/substitute pair that's
// actually free at that exact day and time, preferring a scenario
// involving Rohan (the demo persona) so the feature is visible on the
// page usually checked, falling back to any valid pair otherwise.
{
  const teacherIds = demoTeachers.map((t) => t.id);
  const isFree = (teacherId: string, day: string, time: string) =>
    !demoTimetable.some((s) => s.teacherId === teacherId && s.dayOfWeek === day && s.startTime === time);

  let target: TimetableSlot | undefined;
  let substituteId: string | undefined;

  for (const slot of demoTimetable) {
    if (slot.teacherId === "t1") {
      const sub = teacherIds.find((id) => id !== "t1" && isFree(id, slot.dayOfWeek, slot.startTime));
      if (sub) { target = slot; substituteId = sub; break; }
    } else if (isFree("t1", slot.dayOfWeek, slot.startTime)) {
      target = slot; substituteId = "t1"; break;
    }
  }
  if (!target) {
    outer: for (const slot of demoTimetable) {
      for (const id of teacherIds) {
        if (id === slot.teacherId) continue;
        if (isFree(id, slot.dayOfWeek, slot.startTime)) { target = slot; substituteId = id; break outer; }
      }
    }
  }
  if (target && substituteId) target.substituteTeacherId = substituteId;
}

export type Notice = { date: string; title: string; body: string; urgent?: boolean };

export const demoNotices: Notice[] = [
  {
    date: "24 Jul 2026",
    title: "Heavy rain warning — school closed today",
    body: "Following the district's heavy rain advisory, the school will remain closed today for the safety of students and staff. Regular classes resume tomorrow.",
    urgent: true,
  },
  {
    date: "20 Jul 2026",
    title: "Mid-term results published for Grades 6–8",
    body: "Results are available on the Student and Parent dashboards, and marksheets are ready to download with a QR verification code attached.",
  },
  {
    date: "18 Jul 2026",
    title: "Annual Day rehearsal schedule — all sections",
    body: "Rehearsals run 3:30–5:00 PM this week for Grades 4 and above. Sections not performing continue regular dismissal.",
  },
  {
    date: "15 Jul 2026",
    title: "Fee payment window for Term 2 now open",
    body: "Term 2 fees can be paid online from the Parent dashboard. The window closes 31 July; a reminder will be sent a few days before the deadline.",
  },
  {
    date: "10 Jul 2026",
    title: "New library hours starting next week",
    body: "The library will stay open until 4:30 PM on weekdays starting Monday, to give students more time after class.",
  },
];

export type IssuedDocument = {
  id: string;
  studentId: string;
  docType: string;
  issuedAt: string;
  qrToken: string;
};

export const demoDocuments: IssuedDocument[] = [
  { id: "d1", studentId: "s1", docType: "id_card", issuedAt: "1 Apr 2026", qrToken: "a1b2c3d4e5f6" },
  { id: "d2", studentId: "s1", docType: "marksheet", issuedAt: "20 Jul 2026", qrToken: "f6e5d4c3b2a1" },
  { id: "d3", studentId: "s2", docType: "id_card", issuedAt: "1 Apr 2026", qrToken: "112233445566" },
  { id: "d4", studentId: "s10", docType: "transfer_certificate", issuedAt: "15 May 2025", qrToken: "alum2025rhea" },
];

export type ParentNotification = {
  id: string;
  studentId: string;
  type: "fee_reminder" | "result" | "homework" | "attendance" | "general";
  title: string;
  body: string;
  date: string;
  read: boolean;
};

export const demoNotifications: ParentNotification[] = [
  { id: "pn1", studentId: "s1", type: "result", title: "Term 2 Mid-term results published", body: "Aisha's results are ready to view, with a downloadable marksheet.", date: "20 Jul 2026", read: false },
  { id: "pn2", studentId: "s9", type: "fee_reminder", title: "Term 2 fee due in 8 days", body: "Zainab's Term 2 Tuition Fee (₹15,800) is due 31 Jul.", date: "23 Jul 2026", read: false },
  { id: "pn3", studentId: "s1", type: "homework", title: "New Mathematics homework assigned", body: "Chapter 6 exercises 1–10, due 24 Jul.", date: "19 Jul 2026", read: true },
  { id: "pn4", studentId: "s1", type: "general", title: "Happy birthday, Aisha! 🎉", body: "Everyone at Kinbridge Demo School wishes Aisha a wonderful year ahead.", date: "12 Mar 2026", read: true },
  { id: "pn5", studentId: "s9", type: "attendance", title: "Zainab marked absent today", body: "If this was unplanned, reply to let the class teacher know.", date: "16 Jul 2026", read: true },
];

// ============================================
// Phase 10 additions — Staff, Transport, Hostel, Library, Inventory,
// Payroll, Accounts (the modules deferred from day one).
// ============================================

export type StaffMember = {
  id: string;
  employeeId: string;
  name: string;
  department: string;
  roleTitle: string;
  phone: string;
};

export const demoStaff: StaffMember[] = [
  { id: "st1", employeeId: "STF-201", name: "Lakshmi Menon", department: "Accounts", roleTitle: "Accountant", phone: "9845020001" },
  { id: "st2", employeeId: "STF-202", name: "Ganesh Pillai", department: "Library", roleTitle: "Librarian", phone: "9845020002" },
  { id: "st3", employeeId: "STF-203", name: "Vijay Kumar", department: "Transport", roleTitle: "Driver", phone: "9845020003" },
  { id: "st4", employeeId: "STF-204", name: "Radha Krishnan", department: "Front Office", roleTitle: "Receptionist", phone: "9845020004" },
];

export type TransportRoute = {
  id: string;
  routeName: string;
  vehicleNumber: string;
  driverName: string;
  capacity: number;
  ridersCount: number;
};

export const demoTransportRoutes: TransportRoute[] = [
  { id: "tr1", routeName: "Route 1 — Indiranagar", vehicleNumber: "KA-01-AB-1234", driverName: "Vijay Kumar", capacity: 40, ridersCount: 28 },
  { id: "tr2", routeName: "Route 2 — Whitefield", vehicleNumber: "KA-01-AB-5678", driverName: "Suresh Babu", capacity: 40, ridersCount: 32 },
];

export type HostelRoom = {
  id: string;
  roomNumber: string;
  capacity: number;
  occupied: number;
  wardenName: string;
};

export const demoHostelRooms: HostelRoom[] = [
  { id: "hr1", roomNumber: "A-101", capacity: 4, occupied: 3, wardenName: "Meena Joseph" },
  { id: "hr2", roomNumber: "A-102", capacity: 4, occupied: 4, wardenName: "Meena Joseph" },
  { id: "hr3", roomNumber: "B-201", capacity: 2, occupied: 1, wardenName: "Suresh Nair" },
];

export type LibraryBook = {
  id: string;
  title: string;
  author: string;
  copiesTotal: number;
  copiesAvailable: number;
};

export const demoLibraryBooks: LibraryBook[] = [
  { id: "lb1", title: "The Discovery of India", author: "Jawaharlal Nehru", copiesTotal: 5, copiesAvailable: 3 },
  { id: "lb2", title: "Wings of Fire", author: "A.P.J. Abdul Kalam", copiesTotal: 8, copiesAvailable: 8 },
  { id: "lb3", title: "NCERT Mathematics — Grade 8", author: "NCERT", copiesTotal: 20, copiesAvailable: 12 },
];

export type InventoryItem = {
  id: string;
  name: string;
  quantity: number;
  category: string;
};

export const demoInventory: InventoryItem[] = [
  { id: "inv1", name: "Whiteboard markers (box)", quantity: 34, category: "Classroom supplies" },
  { id: "inv2", name: "Lab coats (Grade 9-12)", quantity: 60, category: "Science lab" },
  { id: "inv3", name: "Basketballs", quantity: 12, category: "Sports" },
  { id: "inv4", name: "Projector bulbs", quantity: 6, category: "AV equipment" },
];

export type PayrollRecord = {
  id: string;
  staffName: string;
  month: string;
  amount: number;
  status: "paid" | "pending";
};

export const demoPayroll: PayrollRecord[] = [
  { id: "pr1", staffName: "Lakshmi Menon", month: "Jul 2026", amount: 42000, status: "paid" },
  { id: "pr2", staffName: "Ganesh Pillai", month: "Jul 2026", amount: 32000, status: "paid" },
  { id: "pr3", staffName: "Rohan Mehta", month: "Jul 2026", amount: 58000, status: "pending" },
];

export type LedgerEntry = {
  id: string;
  entryType: "income" | "expense";
  category: string;
  amount: number;
  date: string;
};

export const demoLedger: LedgerEntry[] = [
  { id: "le1", entryType: "income", category: "Tuition fees", amount: 148000, date: "20 Jul 2026" },
  { id: "le2", entryType: "expense", category: "Staff salaries", amount: 132000, date: "1 Jul 2026" },
  { id: "le3", entryType: "expense", category: "Electricity", amount: 8400, date: "5 Jul 2026" },
  { id: "le4", entryType: "income", category: "Transport fees", amount: 21000, date: "18 Jul 2026" },
];

// ============================================
// Behavior / merit tracking (queued item #3)
// ============================================
export type BehaviorRecord = {
  id: string;
  studentId: string;
  type: "merit" | "incident";
  points: number;
  description: string;
  recordedBy: string;
  date: string;
};

export const demoBehaviorRecords: BehaviorRecord[] = [
  { id: "b1", studentId: "s1", type: "merit", points: 5, description: "Helped organize the class library shelf without being asked", recordedBy: "Priya Iyer", date: "15 Jul 2026" },
  { id: "b2", studentId: "s1", type: "merit", points: 3, description: "Strong participation in the Science quiz", recordedBy: "Fatima Sheikh", date: "10 Jul 2026" },
  { id: "b3", studentId: "s2", type: "incident", points: -2, description: "Talking during mid-term exam instructions", recordedBy: "Rohan Mehta", date: "12 Jul 2026" },
  { id: "b4", studentId: "s5", type: "merit", points: 4, description: "Stood up for a classmate being teased at recess", recordedBy: "Arjun Desai", date: "18 Jul 2026" },
  { id: "b5", studentId: "s8", type: "incident", points: -1, description: "Late to class three times this week", recordedBy: "Rohan Mehta", date: "20 Jul 2026" },
];

// ============================================
// Parent-teacher meeting scheduler (queued item #4)
// ============================================
export type PTMSlot = {
  id: string;
  teacherId: string;
  date: string;
  time: string;
  durationMinutes: number;
  studentId: string | null;
  bookedByParentName: string | null;
};

export const demoPTMSlots: PTMSlot[] = [
  // Rohan Mehta (t1) — Saturday 2 Aug 2026
  { id: "ptm1", teacherId: "t1", date: "2 Aug 2026", time: "10:00", durationMinutes: 15, studentId: "s2", bookedByParentName: "Sunita Patil" },
  { id: "ptm2", teacherId: "t1", date: "2 Aug 2026", time: "10:15", durationMinutes: 15, studentId: null, bookedByParentName: null },
  { id: "ptm3", teacherId: "t1", date: "2 Aug 2026", time: "10:30", durationMinutes: 15, studentId: null, bookedByParentName: null },
  { id: "ptm4", teacherId: "t1", date: "2 Aug 2026", time: "10:45", durationMinutes: 15, studentId: null, bookedByParentName: null },
  // Arjun Desai (t3) — class teacher of Grade 8-A, Aisha's class teacher
  { id: "ptm5", teacherId: "t3", date: "2 Aug 2026", time: "10:00", durationMinutes: 15, studentId: null, bookedByParentName: null },
  { id: "ptm6", teacherId: "t3", date: "2 Aug 2026", time: "10:15", durationMinutes: 15, studentId: "s8", bookedByParentName: "Neha Malhotra" },
  { id: "ptm7", teacherId: "t3", date: "2 Aug 2026", time: "10:30", durationMinutes: 15, studentId: null, bookedByParentName: null },
  // Priya Iyer (t4) — class teacher of Grade 6-A, Zainab's class teacher
  { id: "ptm8", teacherId: "t4", date: "2 Aug 2026", time: "10:00", durationMinutes: 15, studentId: null, bookedByParentName: null },
  { id: "ptm9", teacherId: "t4", date: "2 Aug 2026", time: "10:15", durationMinutes: 15, studentId: null, bookedByParentName: null },
];

// ============================================
// Chat with Teacher (queued item #5)
// Async message threads, not simulated live chat — consistent with not
// having a live Supabase Realtime connection to actually back that with.
// A thread is identified by the (teacherId, studentId) pair.
// ============================================
export type Message = {
  id: string;
  senderRole: "teacher" | "parent";
  senderName: string;
  teacherId: string;
  studentId: string;
  body: string;
  timestamp: string;
  read: boolean;
};

export const demoMessages: Message[] = [
  { id: "m1", senderRole: "parent", senderName: "Imran Rahman", teacherId: "t1", studentId: "s1", body: "Hi, just checking in on how Aisha's doing with the new algebra unit.", timestamp: "22 Jul, 4:10 PM", read: true },
  { id: "m2", senderRole: "teacher", senderName: "Rohan Mehta", teacherId: "t1", studentId: "s1", body: "She's doing well — a bit hesitant with word problems but the mechanics are solid. A few extra word problems at home this week would help.", timestamp: "22 Jul, 6:45 PM", read: true },
  { id: "m3", senderRole: "parent", senderName: "Imran Rahman", teacherId: "t1", studentId: "s1", body: "Got it, thank you! We'll work on that.", timestamp: "23 Jul, 8:02 AM", read: true },
  { id: "m4", senderRole: "teacher", senderName: "Priya Iyer", teacherId: "t4", studentId: "s9", body: "Zainab's settling in really well — she's one of the more active voices in our reading circle already.", timestamp: "20 Jul, 3:30 PM", read: false },
];

// ============================================
// Study Materials (queued item #6) — standing resources, distinct from
// homework: no due date, no submission tracking.
// ============================================
export type StudyMaterial = {
  id: string;
  className: string;
  subject: string;
  title: string;
  description: string;
  linkUrl: string;
  postedBy: string;
  date: string;
};

export const demoStudyMaterials: StudyMaterial[] = [
  { id: "sm1", className: "Grade 8-A", subject: "Mathematics", title: "Algebra basics — revision notes", description: "Covers linear equations and word problems from this term.", linkUrl: "https://example.com/algebra-notes.pdf", postedBy: "Rohan Mehta", date: "18 Jul 2026" },
  { id: "sm2", className: "Grade 8-A", subject: "Science", title: "Photosynthesis — explainer video", description: "A 10-minute walkthrough for revision before the next unit test.", linkUrl: "https://example.com/photosynthesis-video", postedBy: "Fatima Sheikh", date: "16 Jul 2026" },
  { id: "sm3", className: "Grade 8-A", subject: "Social Studies", title: "Map work practice sheet", description: "Practice outline maps for the upcoming geography topic.", linkUrl: "https://example.com/map-practice.pdf", postedBy: "Arjun Desai", date: "14 Jul 2026" },
];

// ============================================
// Online Classes (queued item #7) — scheduled sessions with an external
// meeting link; Kinbridge doesn't host the call itself.
// ============================================
export type OnlineClass = {
  id: string;
  className: string;
  subject: string;
  title: string;
  meetingUrl: string;
  scheduledAt: string;
  teacherName: string;
};

export const demoOnlineClasses: OnlineClass[] = [
  { id: "oc1", className: "Grade 8-A", subject: "Mathematics", title: "Algebra doubt-clearing session", meetingUrl: "https://meet.example.com/kinbridge-8a-math", scheduledAt: "29 Jul 2026, 4:00 PM", teacherName: "Rohan Mehta" },
  { id: "oc2", className: "Grade 8-A", subject: "Science", title: "Photosynthesis revision", meetingUrl: "https://meet.example.com/kinbridge-8a-science", scheduledAt: "30 Jul 2026, 4:30 PM", teacherName: "Fatima Sheikh" },
];

// ============================================
// Fee installments (queued item #8) — an opt-in extension of the existing
// single-fee model, not a replacement. Most students still pay in full
// (demoFees, unchanged); a student on a payment plan also gets an entry
// here, and the detailed fee pages check for one before falling back to
// the simple view. Aisha's total (₹18,500) is unchanged, just split.
// ============================================
export type FeeInstallment = {
  id: string;
  installmentNumber: number;
  totalInstallments: number;
  amount: number;
  dueDate: string;
  status: "paid" | "pending";
};

export const demoFeeInstallments: Record<string, FeeInstallment[]> = {
  s1: [
    { id: "fi1", installmentNumber: 1, totalInstallments: 3, amount: 6200, dueDate: "15 Jun 2026", status: "paid" },
    { id: "fi2", installmentNumber: 2, totalInstallments: 3, amount: 6200, dueDate: "15 Jul 2026", status: "paid" },
    { id: "fi3", installmentNumber: 3, totalInstallments: 3, amount: 6100, dueDate: "31 Jul 2026", status: "pending" },
  ],
};

// ============================================
// Longitudinal result trends (queued item #10) — an addition alongside
// demoResults, not a replacement. Most students only have one term on
// record so far (matches demoResults); Aisha has two, which is what
// makes a genuine trend view possible for her specifically.
// ============================================
export type HistoricalResult = { examName: string; subject: string; marks: number; max: number };

export const demoResultHistory: Record<string, HistoricalResult[]> = {
  s1: [
    { examName: "Term 1 Final", subject: "Mathematics", marks: 78, max: 100 },
    { examName: "Term 1 Final", subject: "Science", marks: 85, max: 100 },
    { examName: "Term 1 Final", subject: "English", marks: 88, max: 100 },
    { examName: "Term 1 Final", subject: "Social Studies", marks: 72, max: 100 },
    { examName: "Term 2 Mid-term", subject: "Mathematics", marks: 88, max: 100 },
    { examName: "Term 2 Mid-term", subject: "Science", marks: 91, max: 100 },
    { examName: "Term 2 Mid-term", subject: "English", marks: 85, max: 100 },
    { examName: "Term 2 Mid-term", subject: "Social Studies", marks: 79, max: 100 },
  ],
};

// ============================================
// Cross-school User Management (queued item #14)
// ============================================
export type PlatformUser = {
  id: string;
  name: string;
  email: string;
  role: "super_admin" | "school_admin" | "teacher" | "student" | "parent";
  schoolName: string;
  status: "active" | "suspended";
};

export const demoPlatformUsers: PlatformUser[] = [
  { id: "u1", name: "Legendbeloved Ops", email: "owner@kinbridge.example", role: "super_admin", schoolName: "—", status: "active" },
  { id: "u2", name: "Kavitha Nair", email: "admin@kinbridgedemoschool.example", role: "school_admin", schoolName: "Kinbridge Demo School", status: "active" },
  { id: "u3", name: "Rohan Mehta", email: "rohan.mehta@kinbridgedemoschool.example", role: "teacher", schoolName: "Kinbridge Demo School", status: "active" },
  { id: "u4", name: "Aisha Rahman", email: "aisha.rahman@kinbridgedemoschool.example", role: "student", schoolName: "Kinbridge Demo School", status: "active" },
  { id: "u5", name: "Imran Rahman", email: "imran.rahman@kinbridgedemoschool.example", role: "parent", schoolName: "Kinbridge Demo School", status: "active" },
  { id: "u6", name: "Anand Kulkarni", email: "admin@lotusintl.example", role: "school_admin", schoolName: "Lotus International School", status: "active" },
  { id: "u7", name: "Fr. Thomas Mathew", email: "admin@riversideconvent.example", role: "school_admin", schoolName: "Riverside Convent", status: "suspended" },
];
