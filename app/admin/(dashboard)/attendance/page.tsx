"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { demoStudents } from "@/lib/demo-data";

export default function AttendancePage() {
  const students = demoStudents.slice(0, 10);
  return (
    <div className="p-6 sm:p-8 max-w-2xl">
      <h1 className="font-display font-semibold text-3xl mb-6">
        Attendance
      </h1>
      <p className="text-sm text-ink/60 dark:text-mist/60">
        Track student attendance for {students.length} students
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {students.map((s) => (
          <div
            key={s.id}
            className="glass-panel rounded-md p-4 border border-ink/10 dark:border-mist/10 hover:bg-ink/5 dark:hover:bg-mist/10 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">{s.firstName} {s.lastName}</span>
              <span className="text-sm text-ink/60 dark:text-mist/60">{s.className}-{s.section}</span>
            </div>
          </div>
        ))}
      </div>
      <Button className="w-full">Mark Attendance</Button>
    </div>
  );
}