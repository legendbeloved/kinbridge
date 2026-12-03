"use client";

import { FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { ADMISSION_STEPS, findApplication, type AdmissionApplication } from "@/lib/admissions";
import { Button } from "@/components/Button";

function StatusLookup() {
  const params = useSearchParams();
  const [ref, setRef] = useState(params.get("ref") ?? "");
  const [application, setApplication] = useState<AdmissionApplication | null>(params.get("ref") ? findApplication(params.get("ref") ?? "") : null);
  const [checked, setChecked] = useState(Boolean(params.get("ref")));

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setApplication(findApplication(ref));
    setChecked(true);
  }

  const stepIndex = application ? ADMISSION_STEPS.findIndex((step) => step.id === application.step) : -1;

  return (
    <div className="mx-auto max-w-lg px-4 sm:px-6 py-10 sm:py-16">
      <h1 className="font-display font-semibold text-3xl mb-2">Admission status</h1>
      <p className="text-ink/70 dark:text-mist/70 mb-6">Enter the application number from your confirmation.</p>
      <form onSubmit={onSubmit} className="flex gap-3 mb-8">
        <input
          value={ref}
          onChange={(event) => setRef(event.target.value)}
          className="flex-1 h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent"
          placeholder="KB-APP-1042"
          aria-label="Application number"
        />
        <Button type="submit">Check</Button>
      </form>
      {checked && !application && <p className="text-ember text-sm">That number is not on this device. Submit the form on this browser, then check again.</p>}
      {application && (
        <div>
          <p className="font-medium mb-1">{application.childName}</p>
          <p className="text-sm text-ink/60 dark:text-mist/60 mb-6">{application.grade} · submitted {application.submittedAt}</p>
          <ol className="space-y-3">
            {ADMISSION_STEPS.map((step, index) => (
              <li key={step.id} className="flex gap-3">
                <span className={`mt-1 h-3 w-3 rounded-full ${index <= stepIndex ? "bg-marigold" : "bg-ink/20 dark:bg-mist/20"}`} />
                <div>
                  <p className="text-sm font-medium">{step.label}</p>
                  <p className="text-xs text-ink/60 dark:text-mist/60">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

export default function AdmissionStatusPage() {
  return (
    <Suspense fallback={null}>
      <StatusLookup />
    </Suspense>
  );
}
