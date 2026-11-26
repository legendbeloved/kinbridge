"use client";

import { useAuth } from "@/lib/auth-context";
import { demoStudents, demoTeachers } from "@/lib/demo-data";
import { CommunicationHub } from "@/components/CommunicationHub";

export default function TeacherInboxPage() {
  const { session } = useAuth();
  const teacher = demoTeachers.find((item) => item.name === session?.name);
  const studentIds = teacher
    ? demoStudents
        .filter((student) => teacher.sectionsTeaching.includes(`${student.className}-${student.section}`))
        .map((student) => student.id)
    : [];

  return (
    <CommunicationHub
      studentIds={studentIds}
      noticesHref="/notices"
      messagesHref="/teacher/messages"
      paths={{
        fees: "/notices",
        homework: "/teacher/homework",
        results: "/teacher/exams",
        attendance: "/teacher/attendance",
      }}
      description={teacher ? `School notices and reminders for ${teacher.sectionsTeaching.join(", ")}.` : "School notices and reminders for your classes."}
    />
  );
}
