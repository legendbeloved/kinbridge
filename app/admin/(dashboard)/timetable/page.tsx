"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { demoTimetable } from "@/lib/demo-data";

export default function AdminTimetablePage() {
  const slots = demoTimetable;
  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-semibold text-2xl">Timetable</h1>
          <p className="text-sm text-ink/60 dark:text-mist/60 mt-1">
            View class schedule and slots
          </p>
        </div>
        <Button>Add Slot</Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {slots.map((s) => (
          <div key={s.id} className="glass-panel rounded-md p-3">
            <p className="text-xs font-mono text-marigold">{s.startTime}–{s.endTime}</p>
            <p className="text-xs font-medium">{s.subject}</p>
            <p className="text-xs text-ink/50 dark:text-mist/50">{teacherName(s.teacherId)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function teacherName(id?: string) {
  return id ? "Teacher " + id : "Unassigned";
}