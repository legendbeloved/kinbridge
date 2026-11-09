"use client";

import { useEffect, useState } from "react";
import { ADMISSION_STEPS, readApplications, updateApplicationStep, type AdmissionApplication, type AdmissionStep } from "@/lib/admissions";

export default function AdminAdmissionsPage() {
  const [applications, setApplications] = useState<AdmissionApplication[]>([]);

  useEffect(() => {
    setApplications(readApplications());
  }, []);

  function move(ref: string, step: AdmissionStep) {
    updateApplicationStep(ref, step);
    setApplications(readApplications());
  }

  return (
    <div>
      <h1 className="font-display font-semibold text-2xl mb-2">Admission queue</h1>
      <p className="text-sm text-ink/60 dark:text-mist/60 mb-6">
        Applications submitted on this browser appear here. Move each one to the next step.
      </p>
      {applications.length === 0 ? (
        <p className="glass-panel p-6 text-sm">No applications yet. When a family submits the public form on this browser, it will land here.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {applications.map((application) => (
            <article key={application.ref} className="glass-panel p-4">
              <p className="font-mono text-xs text-bridgewater">{application.ref}</p>
              <h2 className="font-medium mt-1">{application.childName}</h2>
              <p className="text-sm text-ink/60 dark:text-mist/60">{application.grade} · {application.phone}</p>
              <label className="block text-xs mt-3 mb-1">Status</label>
              <select
                value={application.step}
                onChange={(event) => move(application.ref, event.target.value as AdmissionStep)}
                className="w-full h-11 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm"
              >
                {ADMISSION_STEPS.map((step) => (
                  <option key={step.id} value={step.id}>{step.label}</option>
                ))}
              </select>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
