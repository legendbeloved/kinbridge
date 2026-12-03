"use client";

import { useState } from "react";
import { useExperience } from "@/lib/experience";

export function InsightsPanel() {
  const [open, setOpen] = useState(false);
  const insights = useExperience((state) => state.insights ?? []);

  return (
    <div>
      <button onClick={() => setOpen(true)} className="text-bridgewater dark:text-bridgewaterDark text-sm font-medium hover:underline">
        Insights &amp; Analytics
      </button>

      {open && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative w-full max-w-md max-h-[85vh] overflow-y-auto glass-panel bg-mist dark:bg-ink p-4 sm:p-6 shadow-glass">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-medium text-bridgewater dark:text-bridgewaterDark text-lg">Insights</h2>
              <button onClick={() => setOpen(false)} className="p-1.5 rounded hover:bg-ink/5 dark:hover:bg-mist/10 text-ink/60 dark:text-mist/60" aria-label="Close">
                ✕
              </button>
            </div>
            <div className="space-y-3">
              {insights.map((insight: { id: string; title: string; description: string }) => (
                <div key={insight.id} className="glass-panel p-4 rounded-lg border border-bridgewater/20 dark:border-mist/10">
                  <p className="font-display font-medium text-bridgewater dark:text-bridgewaterDark mb-1">{insight.title}</p>
                  <p className="text-ink/70 dark:text-mist/70 text-sm">{insight.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}