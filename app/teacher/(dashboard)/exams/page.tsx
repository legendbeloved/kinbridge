"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { demoStudents, demoExams, demoTeachers } from "@/lib/demo-data";

const TEACHER_ID = "t1";

export default function TeacherExamsPage() {
  const teacher = demoTeachers.find((t) => t.id === TEACHER_ID)!;
  const [examId, setExamId] = useState(demoExams[0]?.id ?? "");
  const [section, setSection] = useState(teacher.sectionsTeaching[0] ?? "");
  const [marks, setMarks] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const roster = (() => {
    const [className, sectionName] = section.split("-");
    return demoStudents.filter((s) => s.className === className && s.section === sectionName);
  })();

  function handleSave() {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
    }, 500);
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-display font-semibold text-2xl mb-1">Exam marks</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-6">Entering {teacher.subject} marks, out of 100.</p>

      <div className="flex gap-3 mb-5">
        <select
          value={examId}
          onChange={(e) => { setExamId(e.target.value); setSaved(false); }}
          className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        >
          {demoExams.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
        </select>
        <select
          value={section}
          onChange={(e) => { setSection(e.target.value); setMarks({}); setSaved(false); }}
          className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        >
          {teacher.sectionsTeaching.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10 mb-5">
        {roster.map((s) => (
          <div key={s.id} className="flex items-center justify-between p-3.5">
            <span className="text-sm">{s.firstName} {s.lastName}</span>
            <input
              type="number"
              min={0}
              max={100}
              value={marks[s.id] ?? ""}
              onChange={(e) => { setMarks((prev) => ({ ...prev, [s.id]: e.target.value })); setSaved(false); }}
              className="w-20 h-9 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
            />
          </div>
        ))}
        {roster.length === 0 && (
          <p className="p-6 text-center text-sm text-ink/50 dark:text-mist/50">No students in this section.</p>
        )}
      </div>

      <Button onClick={handleSave} loading={saving} disabled={roster.length === 0}>Save marks</Button>
      {saved && <span className="ml-3 text-sm text-sage dark:text-sageDark">Saved.</span>}
    </div>
  );
}
