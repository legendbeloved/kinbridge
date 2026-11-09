"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { demoSubjects } from "@/lib/demo-data";

export default function NewTeacherPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const nextErrors: Record<string, string> = {};

    if (!String(form.get("name") || "").trim()) nextErrors.name = "Required.";
    if (!String(form.get("employeeId") || "").trim()) nextErrors.employeeId = "Required.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    // Wired to POST /rest/v1/teachers once Supabase is connected — schema.sql already has the table.
    setTimeout(() => router.push("/admin/teachers"), 600);
  }

  return (
    <div className="max-w-xl">
      <h1 className="font-display font-semibold text-2xl mb-6">Add a teacher</h1>

      <form onSubmit={handleSubmit} noValidate className="glass-panel p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1.5">Full name</label>
            <input id="name" name="name" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold" />
            {errors.name && <p role="alert" className="text-xs text-ember mt-1.5">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="employeeId" className="block text-sm font-medium mb-1.5">Employee ID</label>
            <input id="employeeId" name="employeeId" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold" />
            {errors.employeeId && <p role="alert" className="text-xs text-ember mt-1.5">{errors.employeeId}</p>}
          </div>
        </div>
        <div>
          <label htmlFor="subject" className="block text-sm font-medium mb-1.5">Primary subject</label>
          <select id="subject" name="subject" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold">
            {demoSubjects.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="qualification" className="block text-sm font-medium mb-1.5">Qualification</label>
            <input id="qualification" name="qualification" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <div>
            <label htmlFor="joiningDate" className="block text-sm font-medium mb-1.5">Joining date</label>
            <input id="joiningDate" name="joiningDate" type="date" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <Button type="submit" loading={submitting}>Save teacher</Button>
          <Button type="button" variant="secondary" onClick={() => router.push("/admin/teachers")}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}
