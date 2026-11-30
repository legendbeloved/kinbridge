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
    if (!String(form.get("admissionNumber") || "").trim()) nextErrors.admissionNumber = "Required.";
    if (!String(form.get("className") || "").trim()) nextErrors.className = "Required.";
    if (!String(form.get("section") || "").trim()) nextErrors.section = "Required.";
    if (!String(form.get("dob") || "").trim()) nextErrors.dob = "Required.";
    if (!String(form.get("gender") || "").trim()) nextErrors.gender = "Required.";
    if (!String(form.get("parentName") || "").trim()) nextErrors.parentName = "Required.";
    if (!String(form.get("parentPhone") || "").trim()) nextErrors.parentPhone = "Required.";
    if (!/^\d{10}$/.test(String(form.get("parentPhone") || ""))) nextErrors.parentPhone = "Enter a 10-digit phone number.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    // Wired to POST /rest/v1/students once Supabase is connected
    setTimeout(() => router.push("/admin/students"), 600);
  }

  return (
    <div className="max-w-xl">
      <h1 className="font-display font-semibold text-2xl mb-6">Add a student</h1>

      <form onSubmit={handleSubmit} noValidate className="glass-panel p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium mb-1.5">First name</label>
            <input id="firstName" name="firstName" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold" />
            {errors.firstName && <p role="alert" className="text-xs text-ember mt-1.5">{errors.firstName}</p>}
          </div>
          <div>
            <label htmlFor="lastName" className="block text-sm font-medium mb-1.5">Last name</label>
            <input id="lastName" name="lastName" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold" />
            {errors.lastName && <p role="alert" className="text-xs text-ember mt-1.5">{errors.lastName}</p>}
          </div>
          <div>
            <label htmlFor="admissionNumber" className="block text-sm font-medium mb-1.5">Admission number</label>
            <input id="admissionNumber" name="admissionNumber" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold" />
            {errors.admissionNumber && <p role="alert" className="text-xs text-ember mt-1.5">{errors.admissionNumber}</p>}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="className" className="block text-sm font-medium mb-1.5">Class</label>
            <select id="className" name="className" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold">
              <option value="">Select a class</option>
              {demoClasses.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
            </select>
            {errors.className && <p role="alert" className="text-xs text-ember mt-1.5">{errors.className}</p>}
          </div>
          <div>
            <label htmlFor="section" className="block text-sm font-medium mb-1.5">Section</label>
            <select id="section" name="section" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold">
              <option value="">Select section</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
            </select>
            {errors.section && <p role="alert" className="text-xs text-ember mt-1.5">{errors.section}</p>}
          </div>
          <div>
            <label htmlFor="dob" className="block text-sm font-medium mb-1.5">Date of birth</label>
            <input id="dob" name="dob" type="date" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold" />
            {errors.dob && <p role="alert" className="text-xs text-ember mt-1.5">{errors.dob}</p>}
          </div>
          <div>
            <label htmlFor="gender" className="block text-sm font-medium mb-1.5">Gender</label>
            <select id="gender" name="gender" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold">
              <option value="Female">Female</option>
              <option value="Male">Male</option>
            </select>
            {errors.gender && <p role="alert" className="text-xs text-ember mt-1.5">{errors.gender}</p>}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="parentName" className="block text-sm font-medium mb-1.5">Parent / guardian name</label>
            <input id="parentName" name="parentName" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold" />
            {errors.parentName && <p role="alert" className="text-xs text-ember mt-1.5">{errors.parentName}</p>}
          </div>
          <div>
            <label htmlFor="parentPhone" className="block text-sm font-medium mb-1.5">Parent phone</label>
            <input id="parentPhone" name="parentPhone" type="tel" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold" />
            {errors.parentPhone && <p role="alert" className="text-xs text-ember mt-1.5">{errors.parentPhone}</p>}
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <Button type="submit" loading={submitting}>Save student</Button>
          <Button type="button" variant="secondary" onClick={() => router.push("/admin/students")}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}
