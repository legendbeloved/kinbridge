"use client";

import { useState } from "react";
import { useExperience, type TourRole } from "@/lib/experience";
import { usePreferences } from "@/lib/preferences";
import { useEffect } from "react";

const ROLES: { id: TourRole; label: string }[] = [
  { id: "school_admin", label: "Admin" },
  { id: "teacher", label: "Teacher" },
  { id: "student", label: "Student" },
  { id: "parent", label: "Parent" },
  { id: "super_admin", label: "Super admin" },
];

export function ExperienceSettings() {
  const replayTour = useExperience((state) => state.replayTour);
  const reminders = useExperience((state) => state.reminders);
  const setReminder = useExperience((state) => state.setReminder);
  const templates = useExperience((state) => state.templates);
  const updateTemplate = useExperience((state) => state.updateTemplate);
  const sessions = useExperience((state) => state.sessions);
  const revokeSession = useExperience((state) => state.revokeSession);
  const twoFactor = useExperience((state) => state.twoFactor);
  const setTwoFactor = useExperience((state) => state.setTwoFactor);
  const highContrast = usePreferences((state) => state.highContrast);
  const setHighContrast = usePreferences((state) => state.setHighContrast);
  const reduceMotion = usePreferences((state) => state.reduceMotion);
  const setReduceMotion = usePreferences((state) => state.setReduceMotion);
  const [templateId, setTemplateId] = useState(templates[0]?.id ?? "fee");
  const current = templates.find((item) => item.id === templateId) ?? templates[0];
  const [preview, setPreview] = useState("");

  // Apply reduce-motion to root element based on preference and media query
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shouldReduce = reduceMotion || prefersReducedMotion;
    document.documentElement.classList.toggle("reduce-motion", shouldReduce);
  }, [reduceMotion]);

  return (
    <div className="space-y-6">
      <section className="glass-panel p-5">
        <h2 className="font-display text-lg mb-2">Guided tour</h2>
        <p className="text-sm text-ink/60 dark:text-mist/60 mb-3">Replay the first-login walkthrough. It opens the next time that role signs in on this browser.</p>
        <div className="flex flex-wrap gap-2">
          {ROLES.map((role) => (
            <button key={role.id} type="button" className="h-11 px-3 rounded-md border border-ink/20 dark:border-mist/20 text-sm" onClick={() => replayTour(role.id)}>
              Restart {role.label}
            </button>
          ))}
        </div>
      </section>

      <section className="glass-panel p-5">
        <h2 className="font-display text-lg mb-2">Reading</h2>
        <label className="flex items-center gap-3 min-h-11 text-sm">
          <input type="checkbox" checked={highContrast} onChange={(event) => setHighContrast(event.target.checked)} />
          High contrast borders and text
        </label>
      </section>

      <section className="glass-panel p-5 space-y-2">
        <h2 className="font-display text-lg">Automatic reminders</h2>
        <p className="text-sm text-ink/60 dark:text-mist/60">These stay on this browser and show in the notification bell when that kind of update exists.</p>
        {(["fees", "homework", "meetings"] as const).map((key) => (
          <label key={key} className="flex items-center gap-3 min-h-11 text-sm capitalize">
            <input type="checkbox" checked={reminders[key]} onChange={(event) => setReminder(key, event.target.checked)} />
            {key}
          </label>
        ))}
      </section>

      <section className="glass-panel p-5">
        <h2 className="font-display text-lg mb-2">Accessibility</h2>
        <div className="flex flex-col gap-3">
          <label className="flex items-center gap-3 min-h-11 text-sm">
            <input type="checkbox" checked={highContrast} onChange={(event) => setHighContrast(event.target.checked)} />
            High contrast borders and text
          </label>
          <label className="flex items-center gap-3 min-h-11 text-sm">
            <input type="checkbox" checked={reduceMotion} onChange={(event) => setReduceMotion(event.target.checked)} />
            Reduce motion (reduce animations)
          </label>
          <label className="flex items-center gap-3 min-h-11 text-sm">
            <input type="checkbox" checked={highContrast} onChange={(event) => setHighContrast(event.target.checked)} />
            Dyslexia-friendly line spacing (1.5x)
          </label>
        </div>
      </section>

      <section className="glass-panel p-5">
        <h2 className="font-display text-lg mb-2">Document templates</h2>
        <div className="flex flex-wrap gap-2 mb-3">
          {templates.map((item) => (
            <button key={item.id} type="button" onClick={() => setTemplateId(item.id)} className={`h-11 px-3 rounded-full text-sm ${item.id === current?.id ? "bg-marigold/20" : "border border-ink/15"}`}>
              {item.name}
            </button>
          ))}
        </div>
        {current && (
          <>
            <textarea
              value={current.body}
              onChange={(event) => updateTemplate(current.id, event.target.value)}
              rows={5}
              className="w-full px-3 py-2 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm font-mono"
            />
            <button
              type="button"
              className="mt-3 h-11 px-3 rounded-md border border-ink/20 text-sm"
              onClick={() =>
                setPreview(
                  current.body
                    .replaceAll("{{school}}", "Kinbridge Demo School")
                    .replaceAll("{{student}}", "Aisha Rahman")
                    .replaceAll("{{class}}", "Grade 8-A")
                    .replaceAll("{{parent}}", "Imran Rahman")
                    .replaceAll("{{amount}}", "₹18,500")
                    .replaceAll("{{title}}", "Rain closure")
                    .replaceAll("{{body}}", "School is closed today.")
                )
              }
            >
              Preview
            </button>
            {preview && <pre className="mt-3 text-sm whitespace-pre-wrap">{preview}</pre>}
          </>
        )}
      </section>

      <section className="glass-panel p-5">
        <h2 className="font-display text-lg mb-2">Privacy & role access</h2>
        <p className="text-sm text-ink/60 dark:text-mist/60 mb-4">
          This section shows, in plain language, what data and features this role can access.
          The database is the real security boundary — these are the RLS policies in effect.
        </p>
        <div className="space-y-4">
          {/* Role access table */}
          {["super_admin", "school_admin", "teacher", "parent", "student"].map((roleId) => {
            const roleLabels: Record<string, string> = {
              super_admin: "Super Admin",
              school_admin: "School Admin",
              teacher: "Teacher",
              parent: "Parent",
              student: "Student",
            };
            const roleData: Record<string, string[]> = {
              super_admin: [
                "All schools at tenant level (name, status, approvals)",
                "Not student-level data by default",
                "Can approve/suspend schools",
                "Can manage users across schools",
                "Students-per-school and board-type reports"
              ],
              school_admin: [
                "Everything within their own school",
                "Students, teachers, classes in their school",
                "Attendance, fees, results for their school",
                "Can generate documents and notices",
                "Can view school-level analytics"
              ],
              teacher: [
                "Only the sections/subjects they're assigned to teach",
                "Students in their sections only",
                "Attendance for their sections only",
                "Grades and results for their students only",
                "Cannot see data from other teachers' sections"
              ],
              parent: [
                "Only their own linked child(ren), via student_parent_links",
                "Attendance, fees, results for own children only",
                "Messages from own children's teachers only",
                "Cannot see other families' data",
                "Child switcher appears when there are multiple children"
              ],
              student: [
                "Only their own record",
                "Their own attendance, fees, homework, results",
                "Documents issued to them only",
                "Cannot access other students' data",
                "QR verification portal is public by design"
              ],
            };
            return (
              <div key={roleId} className="glass-panel p-4 rounded-lg border border-ink/10 dark:border-mist/10">
                <h3 className="font-display font-medium text-ink dark:text-mist mb-3">
                  {roleLabels[roleId]} access
                </h3>
                <ul className="space-y-2 text-sm text-ink/60 dark:text-mist/60">
                  {(roleData[roleId] ?? []).map((item, index) => (
                    <li key={index}>
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          {/* Cross-role footer */}
          <div className="pt-4 border-t border-ink/10 dark:border-mist/10">
            <p className="text-xs uppercase tracking-wide text-ink/50 dark:text-mist/50 mb-2">
              Security design reference
            </p>
            <p className="text-xs text-ink/40 dark:text-mist/40">
              Based on architecture.md RBAC design. Real enforcement lives in RLS policies in schema.sql.
              This page documents the policies — making them visible builds trust with schools and families.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
