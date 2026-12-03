"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { GlassSeal } from "@/components/GlassSeal";

export default function GetStartedPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const nextErrors: Record<string, string> = {};

    if (!String(form.get("schoolName") || "").trim()) nextErrors.schoolName = "Required.";
    if (!String(form.get("contactName") || "").trim()) nextErrors.contactName = "Required.";
    if (!/^\d{10}$/.test(String(form.get("contactPhone") || "").trim())) {
      nextErrors.contactPhone = "Enter a 10-digit phone number.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    // In production: inserts a `schools` row with status 'pending' — it then
    // shows up on the Super Admin's Schools page for approval.
    setTimeout(() => setSubmitted(true), 700);
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 sm:px-6 py-16 sm:py-24 text-center">
        <div className="flex justify-center mb-6">
          <GlassSeal size={88} label="Request received" />
        </div>
        <h1 className="font-display font-semibold text-2xl mb-2">Thanks — you&apos;re in the queue.</h1>
        <p className="text-ink/70 dark:text-mist/70">
          A Kinbridge team member reviews every new school before it goes live. You&apos;ll hear
          back on the phone number you gave us, usually within a couple of working days.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 sm:px-6 py-10 sm:py-16">
      <h1 className="font-display font-semibold text-3xl mb-2">Bring Kinbridge to your school</h1>
      <p className="text-ink/70 dark:text-mist/70 mb-10">
        Tell us a bit about your school. Our team reviews every request before your school goes
        live on the platform.
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div>
          <label htmlFor="schoolName" className="block text-sm font-medium mb-1.5">School name</label>
          <input id="schoolName" name="schoolName" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold" />
          {errors.schoolName && <p role="alert" className="text-xs text-ember mt-1.5">{errors.schoolName}</p>}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="city" className="block text-sm font-medium mb-1.5">City</label>
            <input id="city" name="city" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold" />
          </div>
          <div>
            <label htmlFor="boardType" className="block text-sm font-medium mb-1.5">Board</label>
            <select id="boardType" name="boardType" className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold">
              {["CBSE", "ICSE", "State Board", "IB"].map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Your name" name="contactName" error={errors.contactName} />
          <Field label="Phone" name="contactPhone" type="tel" error={errors.contactPhone} />
        </div>
        <Button type="submit" size="lg" loading={submitting} className="w-full">
          Request access
        </Button>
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
