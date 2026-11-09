"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/Button";
import { demoStudents, demoClassDetail } from "@/lib/demo-data";

type Status = "present" | "absent" | "late" | "excused";

const statusStyles: Record<Status, string> = {
  present: "bg-sage/20 text-sage dark:text-sageDark",
  absent: "bg-ember/20 text-ember dark:text-emberDark",
  late: "bg-marigold/20 text-marigold",
  excused: "bg-bridgewater/20 text-bridgewater dark:text-bridgewaterDark",
};

export default function AttendancePage() {
  const sections = demoClassDetail.flatMap((c) => c.sections.map((s) => `${c.name}-${s.name}`));
  const [section, setSection] = useState(sections[0] ?? "");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [marks, setMarks] = useState<Record<string, Status>>({});
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const roster = useMemo(() => {
    const [className, sectionName] = section.split("-");
    return demoStudents.filter((s) => s.className === className && s.section === sectionName);
  }, [section]);

  function setStatus(studentId: string, status: Status) {
    setMarks((prev) => ({ ...prev, [studentId]: status }));
    setSaved(false);
  }

  function handleSave() {
    setSaving(true);
    // Wired to a mark-attendance-bulk Edge Function call once Supabase is connected —
    // one insert per student against the `attendance` table (unique per student + date).
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
    }, 500);
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-display font-semibold text-2xl mb-6">Attendance</h1>

      <div className="flex gap-3 mb-6">
        <select
          value={section}
          onChange={(e) => { setSection(e.target.value); setMarks({}); setSaved(false); }}
          className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        >
          {sections.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => { setDate(e.target.value); setSaved(false); }}
          className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        />
      </div>

      <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10 mb-5">
        {roster.map((s) => {
          const current = marks[s.id] ?? "present";
          return (
            <div key={s.id} className="flex items-center justify-between p-3.5">
              <span className="text-sm">{s.firstName} {s.lastName}</span>
              <div className="flex gap-1.5">
                {(["present", "absent", "late", "excused"] as Status[]).map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatus(s.id, st)}
                    className={`text-xs px-2.5 py-1 rounded-full capitalize transition-colors ${
                      current === st ? statusStyles[st] : "text-ink/40 dark:text-mist/40 hover:bg-ink/5 dark:hover:bg-mist/10"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
        {roster.length === 0 && (
          <p className="p-6 text-center text-sm text-ink/50 dark:text-mist/50">No students in this section.</p>
        )}
      </div>

      <Button onClick={handleSave} loading={saving} disabled={roster.length === 0}>
        Save attendance
      </Button>
      {saved && <span className="ml-3 text-sm text-sage dark:text-sageDark">Saved for {date}.</span>}
    </div>
  );
}
