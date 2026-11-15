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
        <h2 className="font-display text-lg mb-2">Sign-in and privacy</h2>
        <label className="flex items-center gap-3 min-h-11 text-sm mb-3">
          <input type="checkbox" checked={twoFactor} onChange={(event) => setTwoFactor(event.target.checked)} />
          Ask for an authenticator code on the next sign-in
        </label>
        {twoFactor && (
          <p className="text-sm mb-3 rounded-md bg-ink/5 dark:bg-mist/10 p-3">
            Demo setup code <span className="font-mono">KB-DEMO-2FA</span>. A live school would show a QR code from its identity provider.
          </p>
        )}
        <ul className="space-y-2">
          {sessions.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 text-sm">
              <span>{item.device} · {item.place}{item.current ? " · this device" : ""}</span>
              {!item.current && (
                <button type="button" className="h-11 px-3 text-ember" onClick={() => revokeSession(item.id)}>
                  Revoke
                </button>
              )}
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="mt-3 h-11 px-3 rounded-md border border-ink/20 text-sm"
          onClick={() => {
            const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), note: "Demo export of preferences stored in this browser." }, null, 2)], { type: "application/json" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = "kinbridge-data.json";
            link.click();
            URL.revokeObjectURL(url);
          }}
        >
          Download my data
        </button>
      </section>
    </div>
  );
}