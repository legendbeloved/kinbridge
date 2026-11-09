"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { demoClasses, demoTeachers, demoStudents, demoFeeStructures, demoNotices } from "@/lib/demo-data";

const steps = [
  { label: "Add classes", href: "/admin/classes", done: () => demoClasses.length > 0 },
  { label: "Add teachers", href: "/admin/teachers", done: () => demoTeachers.length > 0 },
  { label: "Add students", href: "/admin/students", done: () => demoStudents.some((student) => student.status === "active") },
  { label: "Set the fee structure", href: "/admin/fees", done: () => demoFeeStructures.length > 0 },
  { label: "Post the first notice", href: "/admin/notices", done: () => demoNotices.length > 0 },
];

export function SetupChecklist() {
  const [open, setOpen] = useState(true);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    setHidden(window.localStorage.getItem("kinbridge_setup_hidden") === "1");
  }, []);

  if (hidden) return null;

  const remaining = steps.filter((step) => !step.done()).length;

  return (
    <section className="glass-panel p-5 mb-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display font-medium text-lg">School setup</h2>
          <p className="text-sm text-ink/60 dark:text-mist/60 mt-1">
            {remaining === 0
              ? "Kinbridge Demo School has the records a new school needs. You can hide this list."
              : `${remaining} steps left before families can use the school.`}
          </p>
        </div>
        <button type="button" className="text-sm underline shrink-0" onClick={() => setOpen((value) => !value)}>
          {open ? "Hide steps" : "Show steps"}
        </button>
      </div>
      {open && (
        <ol className="mt-4 space-y-2">
          {steps.map((step) => {
            const complete = step.done();
            return (
              <li key={step.label}>
                <Link href={step.href} className="flex items-center gap-3 text-sm min-h-11">
                  <span className={`h-5 w-5 rounded-full border flex items-center justify-center text-xs ${complete ? "bg-sage text-white border-sage" : "border-ink/30"}`}>
                    {complete ? "✓" : ""}
                  </span>
                  <span className={complete ? "text-ink/50 dark:text-mist/50" : ""}>{step.label}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      )}
      <button
        type="button"
        className="text-xs text-ink/50 dark:text-mist/50 mt-3"
        onClick={() => {
          window.localStorage.setItem("kinbridge_setup_hidden", "1");
          setHidden(true);
        }}
      >
        Dismiss checklist
      </button>
    </section>
  );
}
