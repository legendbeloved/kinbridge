"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";

type ResultRecord = {
  studentName: string;
  className: string;
  examName: string;
  subjects: { name: string; marks: number; max: number }[];
};

const DEMO_ADMISSION = "KB2026-014";
const DEMO_DOB = "2016-03-12";
const DEMO_RESULT: ResultRecord = {
  studentName: "Aisha Rahman",
  className: "Grade 8-A",
  examName: "Term 2 Mid-term",
  subjects: [
    { name: "Mathematics", marks: 88, max: 100 },
    { name: "Science", marks: 91, max: 100 },
    { name: "English", marks: 85, max: 100 },
    { name: "Social Studies", marks: 79, max: 100 },
  ],
};

export default function ResultsPage() {
  const [admissionNumber, setAdmissionNumber] = useState("");
  const [dob, setDob] = useState("");
  const [result, setResult] = useState<ResultRecord | null>(null);
  const [checked, setChecked] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleLookup(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setChecked(false);
    setTimeout(() => {
      const match = admissionNumber.trim().toUpperCase() === DEMO_ADMISSION && dob === DEMO_DOB;
      setResult(match ? DEMO_RESULT : null);
      setChecked(true);
      setLoading(false);
    }, 500);
  }

  const total = result?.subjects.reduce((sum, s) => sum + s.marks, 0) ?? 0;
  const totalMax = result?.subjects.reduce((sum, s) => sum + s.max, 0) ?? 0;

  return (
    <div className="mx-auto max-w-lg px-4 sm:px-6 py-10 sm:py-16">
      <h1 className="font-display font-semibold text-3xl mb-2">Check a result</h1>
      <p className="text-ink/70 dark:text-mist/70 mb-8">
        Enter your child&apos;s admission number and date of birth to see the latest published
        exam result.
      </p>

      <form onSubmit={handleLookup} className="space-y-4 mb-4">
        <div>
          <label htmlFor="admissionNumber" className="block text-sm font-medium mb-1.5">
            Admission number
          </label>
          <input
            id="admissionNumber"
            value={admissionNumber}
            onChange={(e) => setAdmissionNumber(e.target.value)}
            placeholder="e.g. KB2026-014"
            className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold"
          />
        </div>
        <div>
          <label htmlFor="dob" className="block text-sm font-medium mb-1.5">
            Child&apos;s date of birth
          </label>
          <input
            id="dob"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold"
          />
        </div>
        <Button type="submit" size="lg" loading={loading} className="w-full">
          Check result
        </Button>
      </form>

      <p className="text-xs text-ink/50 dark:text-mist/50 mb-8">
        Demo mode — try <span className="font-mono">{DEMO_ADMISSION}</span> with date of birth{" "}
        <span className="font-mono">12 Mar 2016</span>.
      </p>

      {checked && result && (
        <div className="glass-panel p-6">
          <p className="text-sm text-ink/60 dark:text-mist/60 mb-1">
            {result.studentName} · {result.className}
          </p>
          <p className="font-display font-medium text-lg mb-4">{result.examName}</p>
          <div className="space-y-1.5 mb-4">
            {result.subjects.map((s) => (
              <div key={s.name} className="flex justify-between text-sm">
                <span>{s.name}</span>
                <span className="font-medium">{s.marks} / {s.max}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm font-display font-medium pt-3 border-t border-ink/10 dark:border-mist/10">
            <span>Total</span>
            <span className="text-marigold">{total} / {totalMax}</span>
          </div>
        </div>
      )}

      {checked && !result && (
        <div className="glass-panel p-6 border-ember/40">
          <p className="font-medium text-ember">No result matched those details.</p>
          <p className="text-sm text-ink/60 dark:text-mist/60 mt-1">
            Results are only visible once published — double-check the admission number and date
            of birth, or contact the school office.
          </p>
        </div>
      )}
    </div>
  );
}
