"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/Button";
import { demoStudents, demoTeachers } from "@/lib/demo-data";
import { useToast } from "@/lib/toast-store";

const TEACHER_ID = "t1";
type Status = "present" | "absent" | "late" | "excused";

const statusStyles: Record<Status, string> = {
  present: "bg-sage/20 text-sage dark:text-sageDark",
  absent: "bg-ember/20 text-ember dark:text-emberDark",
  late: "bg-marigold/20 text-marigold",
  excused: "bg-bridgewater/20 text-bridgewater dark:text-bridgewaterDark",
};

export default function TeacherAttendancePage() {
  const teacher = demoTeachers.find((t) => t.id === TEACHER_ID)!;
  const [section, setSection] = useState(teacher.sectionsTeaching[0] ?? "");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [marks, setMarks] = useState<Record<string, Status>>({});
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const [insight, setInsight] = useState<string | null>(null);
  const [insightSource, setInsightSource] = useState<"gemini" | "demo" | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  const roster = useMemo(() => {
    const [className, sectionName] = section.split("-");
    return demoStudents.filter((s) => s.className === className && s.section === sectionName);
  }, [section]);

  function setStatus(studentId: string, status: Status) {
    setMarks((prev) => ({ ...prev, [studentId]: status }));
    setSaved(false);
  }

  function markAll(status: Status) {
    const previous = marks;
    const next = Object.fromEntries(roster.map((student) => [student.id, status])) as Record<string, Status>;
    setMarks(next);
    setSaved(false);
    useToast.getState().show(`${roster.length} students marked ${status}.`, () => setMarks(previous));
  }

  function handleSave() {
    const snapshot = marks;
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
      const present = roster.filter((student) => (snapshot[student.id] ?? "present") === "present").length;
      const absent = roster.filter((student) => snapshot[student.id] === "absent").length;
      useToast.getState().show(
        `Attendance saved for ${section}. ${present} present, ${absent} absent.`,
        () => {
          setMarks(snapshot);
          setSaved(false);
        }
      );
    }, 500);
  }

  async function handleInsight() {
    setLoadingInsight(true);
    setInsight(null);
    try {
      const res = await fetch("/api/ai/attendance-insight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section }),
      });
      const data = await res.json();
      if (data.insight) {
        setInsight(data.insight);
        setInsightSource(data.source);
      }
    } finally {
      setLoadingInsight(false);
    }
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-display font-semibold text-2xl mb-6">Attendance</h1>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <select
          value={section}
          onChange={(e) => { setSection(e.target.value); setMarks({}); setSaved(false); setInsight(null); }}
          className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        >
          {teacher.sectionsTeaching.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <input
          type="date"
          value={date}
          onChange={(e) => { setDate(e.target.value); setSaved(false); }}
          className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <Button type="button" onClick={() => markAll("present")} disabled={roster.length === 0}>All present</Button>
        <button type="button" onClick={() => markAll("absent")} className="h-11 px-4 rounded-md border border-ember/40 text-ember text-sm">All absent</button>
      </div>

      <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10 mb-5">
        {roster.map((s) => {
          const current = marks[s.id] ?? "present";
          return (
            <div key={s.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5">
              <span className="text-sm font-medium">{s.firstName} {s.lastName}</span>
              <div className="grid grid-cols-3 gap-1.5">
                {(["present", "late", "absent"] as Status[]).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatus(s.id, st)}
                    className={`text-sm min-h-11 px-3 rounded-md capitalize transition-colors ${
                      current === st ? statusStyles[st] : "text-ink/50 dark:text-mist/50 border border-ink/10 dark:border-mist/10"
                    }`}
                  >
                    {st === "present" ? "Present" : st === "late" ? "Late" : "Absent"}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
        {roster.length === 0 && (
          <p className="p-6 text-center text-sm text-ink/50 dark:text-mist/50">No students in this section yet. Add them from the admin student list.</p>
        )}
      </div>

      <div className="lg:sticky lg:bottom-4 glass-panel p-3 flex flex-wrap items-center justify-between gap-3 bg-mist/95 dark:bg-ink/95">
        <p className="text-sm">
          {roster.filter((student) => (marks[student.id] ?? "present") === "present").length} present
          {" · "}
          {roster.filter((student) => marks[student.id] === "absent").length} absent
        </p>
        <Button onClick={handleSave} loading={saving} disabled={roster.length === 0}>
          Save
        </Button>
      </div>
      {saved && <p className="mt-3 text-sm text-sage dark:text-sageDark">Saved for {section} on {date}.</p>}

      <div className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <h2 className="font-display font-medium text-lg">AI attendance insight</h2>
          <Button size="sm" variant="secondary" onClick={handleInsight} loading={loadingInsight} disabled={roster.length === 0}>
            {insight ? "Refresh" : "Analyze"}
          </Button>
        </div>
        {insight ? (
          <div className="glass-panel p-5">
            <p className="text-sm leading-relaxed">{insight}</p>
            {insightSource === "demo" && (
              <p className="text-xs text-ink/40 dark:text-mist/40 mt-3">
                Demo mode — set GEMINI_API_KEY to get a live model-generated read instead.
              </p>
            )}
          </div>
        ) : (
          <p className="text-sm text-ink/50 dark:text-mist/50">
            Flags any student below 85% attendance in {section}, in plain language.
          </p>
        )}
      </div>
    </div>
  );
}
