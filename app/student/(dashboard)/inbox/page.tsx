"use client";

import { CommunicationHub } from "@/components/CommunicationHub";

const STUDENT_ID = "s1";

export default function StudentInboxPage() {
  return (
    <CommunicationHub
      studentIds={[STUDENT_ID]}
      noticesHref="/student/notices"
      paths={{
        fees: "/student/fees",
        homework: "/student/homework",
        results: "/student/results",
        attendance: "/student/attendance",
      }}
      description="School notices and anything that needs you, in one place."
    />
  );
}
