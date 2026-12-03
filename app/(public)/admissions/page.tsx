"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/Button";
import { GlassSeal } from "@/components/GlassSeal";
import { ADMISSION_STEPS, saveApplication } from "@/lib/admissions";

const classes = ["Nursery", "LKG", "UKG", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5"];

export default function AdmissionsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [applicationRef, setApplicationRef] = useState("");
  const [childLabel, setChildLabel] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const nextErrors: Record<string, string> = {};

    const childName = String(form.get("childName") || "").trim();
    const parentPhone = String(form.get("parentPhone") || "").trim();
    const gradeApplying = String(form.get("gradeApplying") || "");

    if (!childName) nextErrors.childName = "Enter the child's name.";
    if (!/^\d{10}$/.test(parentPhone)) nextErrors.parentPhone = "Enter a 10-digit phone number.";
    if (!gradeApplying) nextErrors.gradeApplying = "Choose a grade.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      if (first) document.getElementById(first)?.focus();
      return;
    }

    setSubmitting(true);
    // Wired to POST /rest/v1/students (school_admin approval flow) once Supabase is connected.
    const ref = `KB-APP-${Date.now().toString().slice(-4)}`;
    saveApplication({
      ref,
      childName,
      grade: gradeApplying,
      phone: parentPhone,
      step: "review",
      submittedAt: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    });
    setApplicationRef(ref);
    setChildLabel(childName);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 700);
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 sm:px-6 py-10 sm:py-16">
        <div className="flex justify-center mb-6">
          <GlassSeal size={88} label="Application received" />
        </div>
        <h1 className="font-display font-semibold text-3xl mb-2 text-center">{applicationRef}</h1>
        <p className="text-center text-ink/70 dark:text-mist/70 mb-8">
          {childLabel}&apos;s application is under review. Keep this number. The office usually replies within two working days.
        </p>
        <ol className="space-y-3 mb-8">
          {ADMISSION_STEPS.map((step, index) => (
            <li key={step.id} className="flex gap-3">
              <span className={`mt-1 h-3 w-3 rounded-full ${index <= 1 ? "bg-marigold" : "bg-ink/20 dark:bg-mist/20"}`} />
              <div>
                <p className="font-medium text-sm">{step.label}</p>
                <p className="text-xs text-ink/60 dark:text-mist/60">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <Link href={`/admissions/status?ref=${applicationRef}`} className="block text-center text-sm text-bridgewater dark:text-bridgewaterDark underline">
          Check this application later
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 sm:px-6 py-10 sm:py-16">
      <h1 className="font-display font-semibold text-3xl mb-2">Start an admission</h1>
      <p className="text-ink/70 dark:text-mist/70 mb-10">
        A few details to get your child on the school&apos;s list. The office will follow up for
        documents once your application is reviewed.
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <Field label="Child's full name" name="childName" error={errors.childName} />
        <div>
          <label htmlFor="gradeApplying" className="block text-sm font-medium mb-1.5">
            Grade applying for
          </label>
          <select
            id="gradeApplying"
            name="gradeApplying"
            className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold"
            aria-invalid={!!errors.gradeApplying}
            aria-describedby={errors.gradeApplying ? "gradeApplying-error" : undefined}
          >
            <option value="">Select a grade</option>
            {classes.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.gradeApplying && (
            <p id="gradeApplying-error" role="alert" className="text-xs text-ember mt-1.5">
              {errors.gradeApplying}
            </p>
          )}
        </div>
        <Field label="Parent/guardian name" name="parentName" />
        <Field
          label="Parent/guardian phone"
          name="parentPhone"
          type="tel"
          error={errors.parentPhone}
          hint="10 digits, no spaces — we'll send updates here."
        />
        <Button type="submit" size="lg" loading={submitting} className="w-full">
          Submit application
        </Button>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
  hint,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium mb-1.5">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold"
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {hint && !error && <p className="text-xs text-ink/50 dark:text-mist/50 mt-1.5">{hint}</p>}
      {error && (
        <p id={`${name}-error`} role="alert" className="text-xs text-ember mt-1.5">
          {error}
        </p>
      )}
    </div>
  );
}
