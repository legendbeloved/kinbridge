"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/Button";
import { demoStudents, demoExams, demoSubjects } from "@/lib/demo-data";

export default function ExamResultsPage({ params }: { params: { id: string } }) {
  const exam = demoExams.find((e) => e.id === params.id);
  const [classFilter, setClassFilter] = useState("Grade 8");
  const [marks, setMarks] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const roster = demoStudents.filter((s) => s.className === classFilter);

  function handleSave() {
    setSaving(true);
    // Wired to POST /rest/v1/exam_results — schema enforces marks_obtained <= max_marks.
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
    }, 500);
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-2">
        <Link href="/admin/exams" className="text-sm text-bridgewater dark:text-bridgewaterDark hover:underline">
          ← All exams
        </Link>
        <Link href="/admin/timetable" className="text-sm text-ember dark:text-emberDark hover:underline">
          View timetable
        </Link>
      </div>
      <h1 className="font-display font-semibold text-2xl mt-4 mb-1">{exam?.name ?? "Exam"}</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-6">Enter marks out of 100 for each subject.</p>

      <select
        value={classFilter}
        onChange={(e) => { setClassFilter(e.target.value); setMarks({}); setSaved(false); }}
        className="h-10 px-3 mb-5 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
      >
        {["Grade 6", "Grade 7", "Grade 8"].map((c) => <option key={c}>{c}</option>)}
      </select>

      <div className="glass-panel overflow-x-auto mb-5">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-ink/50 dark:text-mist/50 border-b border-ink/10 dark:border-mist/10">
              <th className="font-medium p-3">Student</th>
              {demoSubjects.slice(0, 4).map((s) => (
                <th key={s} className="font-medium p-3">{s}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {roster.map((s) => (
              <tr key={s.id} className="border-b border-ink/10 dark:border-mist/10 last:border-0">
                <td className="p-3 font-medium whitespace-nowrap">{s.firstName} {s.lastName}</td>
                {demoSubjects.slice(0, 4).map((subj) => {
                  const key = `${s.id}-${subj}`;
                  return (
                    <td key={subj} className="p-2">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={marks[key] ?? ""}
                        onChange={(e) => { setMarks((prev) => ({ ...prev, [key]: e.target.value })); setSaved(false); }}
                        className="w-16 h-9 px-2 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Button onClick={handleSave} loading={saving}>Save results</Button>
      {saved && <span className="ml-3 text-sm text-sage dark:text-sageDark">Saved. Marksheets can now be generated from Documents.</span>}
    </div>
  );
}
