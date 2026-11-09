"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import { demoClasses } from "@/lib/demo-data";

export default function NewStudentPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const nextErrors: Record<string, string> = {};

    if (!String(form.get("firstName") || "").trim()) nextErrors.firstName = "Required.";
    if (!String(form.get("lastName") || "").trim()) nextErrors.lastName = "Required.";
    if (!form.get("className")) nextErrors.className = "Choose a class.";
    if (!/^\d{10}$/.test(String(form.get("parentPhone") || "").trim())) {
      nextErrors.parentPhone = "Enter a 10-digit phone number.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    // Wired to POST /rest/v1/students once Supabase is connected — schema.sql already has the table.
    setTimeout(() => {
      router.push("/admin/students");
    }, 600);
  }

  return (
    <div className="max-w-xl">
      <h1 className="font-display font-semibold text-2xl mb-6">Add a student</h1>

      <form onSubmit={handleSubmit} noValidate className="glass-panel p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="First name" name="firstName" error={errors.firstName} />
          <Field label="Last name" name="lastName" error={errors.lastName} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Date of birth" name="dob" type="date" />
          <div>
            <label htmlFor="gender" className="block text-sm font-medium mb-1.5">Gender</label>
            <select id="gender" name="gender" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold">
              <option>Female</option>
              <option>Male</option>
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="className" className="block text-sm font-medium mb-1.5">Class &amp; section</label>
          <select
            id="className"
            name="className"
            className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold"
            aria-invalid={!!errors.className}
          >
            <option value="">Select</option>
            {demoClasses.flatMap((c) =>
              c.sections.map((s) => (
                <option key={`${c.name}-${s}`} value={`${c.name}-${s}`}>{c.name} - {s}</option>
              ))
            )}
          </select>
          {errors.className && <p role="alert" className="text-xs text-ember mt-1.5">{errors.className}</p>}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Parent/guardian name" name="parentName" />
          <Field label="Parent/guardian phone" name="parentPhone" type="tel" error={errors.parentPhone} />
        </div>
        <div className="flex gap-3 pt-2">
          <Button type="submit" loading={submitting}>Save student</Button>
          <Button type="button" variant="secondary" onClick={() => router.push("/admin/students")}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, name, type = "text", error }: { label: string; name: string; type?: string; error?: string }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium mb-1.5">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold"
        aria-invalid={!!error}
      />
      {error && <p role="alert" className="text-xs text-ember mt-1.5">{error}</p>}
    </div>
  );
}
