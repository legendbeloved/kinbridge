"use client";

import { useState } from "react";

type Trigger = {
  id: string;
  label: string;
  daysBeforeDue: number;
  enabled: boolean;
  channels: { whatsapp: boolean; email: boolean };
};

const DEFAULT_TRIGGERS: Trigger[] = [
  { id: "t1", label: "Early reminder", daysBeforeDue: 14, enabled: true, channels: { whatsapp: false, email: true } },
  { id: "t2", label: "One week before", daysBeforeDue: 7, enabled: true, channels: { whatsapp: true, email: true } },
  { id: "t3", label: "Day before due", daysBeforeDue: 1, enabled: false, channels: { whatsapp: true, email: false } },
];

export function FeeReminderConfig() {
  const [triggers, setTriggers] = useState<Trigger[]>(DEFAULT_TRIGGERS);
  const [saved, setSaved] = useState(false);

  const toggle = (id: string, field: "enabled" | "whatsapp" | "email") => {
    setTriggers((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        if (field === "enabled") return { ...t, enabled: !t.enabled };
        return { ...t, channels: { ...t.channels, [field]: !t.channels[field] } };
      })
    );
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="glass-panel rounded-xl p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display font-semibold text-base">Fee Reminder Schedule</h3>
          <p className="text-xs text-ink/50 dark:text-mist/50 mt-0.5">
            Auto-send reminders before the due date
          </p>
        </div>
        <button
          onClick={handleSave}
          className={`px-4 py-2 rounded-md text-sm font-medium shrink-0 transition-colors ${
            saved
              ? "bg-sage/15 text-sage"
              : "bg-bridgewater text-white hover:bg-bridgewater/90"
          }`}
        >
          {saved ? "Saved ✓" : "Save"}
        </button>
      </div>

      {/* Timeline */}
      <div className="relative pl-5 sm:pl-6 space-y-4">
        <div className="absolute left-2 top-2 bottom-2 w-px bg-ink/10 dark:bg-mist/10" />
        {triggers.map((t) => (
          <div key={t.id} className="relative">
            <div
              className={`absolute -left-[18px] sm:-left-[22px] top-2 w-3 h-3 rounded-full border-2 transition-colors ${
                t.enabled
                  ? "bg-bridgewater border-bridgewater"
                  : "bg-mist dark:bg-ink border-ink/20 dark:border-mist/20"
              }`}
            />
            <div
              className={`p-3.5 sm:p-4 rounded-lg border transition-colors ${
                t.enabled
                  ? "border-bridgewater/20 bg-bridgewater/5"
                  : "border-ink/10 dark:border-mist/10 bg-transparent"
              }`}
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium">{t.label}</p>
                  <p className="text-xs text-ink/40 dark:text-mist/40">
                    {t.daysBeforeDue} day{t.daysBeforeDue !== 1 ? "s" : ""} before due date
                  </p>
                </div>
                {/* Toggle */}
                <button
                  onClick={() => toggle(t.id, "enabled")}
                  className={`w-10 h-5 rounded-full shrink-0 transition-colors relative ${
                    t.enabled ? "bg-bridgewater" : "bg-ink/20 dark:bg-mist/20"
                  }`}
                  aria-label={t.enabled ? "Disable" : "Enable"}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                      t.enabled ? "translate-x-5" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>

              {t.enabled && (
                <div className="flex items-center gap-4">
                  {(["whatsapp", "email"] as const).map((ch) => (
                    <label key={ch} className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={t.channels[ch]}
                        onChange={() => toggle(t.id, ch)}
                        className="accent-bridgewater w-3.5 h-3.5"
                      />
                      <span className="text-xs capitalize text-ink/60 dark:text-mist/60">{ch}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Preview message */}
      <div className="rounded-lg bg-marigold/8 border border-marigold/20 p-4">
        <p className="text-xs font-medium text-marigold mb-1">Preview message</p>
        <p className="text-sm text-ink/70 dark:text-mist/70">
          "Dear Parent, this is a reminder that your child's Term 2 fee of ₹12,500 is due in{" "}
          <strong>7 days</strong>. Please pay via the Kinbridge portal or at the school office. —
          Kinbridge School"
        </p>
      </div>
    </div>
  );
}
