"use client";

import { CommunicationHub } from "@/components/CommunicationHub";

export default function AdminInboxPage() {
  return (
    <CommunicationHub
      noticesHref="/admin/notices"
      paths={{
        fees: "/admin/fees",
        homework: "/admin/homework",
        results: "/admin/exams",
        attendance: "/admin/attendance",
      }}
      description="Every notice, reminder, and broadcast that has gone out, in one feed."
    />
  );
}
