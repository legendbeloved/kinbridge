"use client";

import { useState } from "react";
import { useExperience } from "@/lib/experience";

export function InsightsPanel() {
  const [open, setOpen] = useState(false);
  const insights = useExperience((state) => state.insights ?? []);

  return (
    <div>
      <button onClick={() => setOpen(true)} className="text-bridgeware text-sm font-medium">
        Insights & Analytics
      </button>

      {open && (
        <div className="fixed z-[80] w-[min(28rem,calc(100vw-2rem))] max-h-[min(32rem,calc(100vh-5rem))] overflow-y-auto glass-panel bg-bridgeware/10 dark:bg-ink p-6 shadow-glass">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-medium text-bridgeware">Insights</h2>
            <button onClick={() => setOpen(false)} className="text-bridgeware/60 dark:text-mist/60 hover:text-bridgeware">
              âœ•
            </button>
          </div>
          <div className="space-y-4">
            {insights.map((insight: { id: string; title: string; description: string }) => (
              <div key={insight.id} className="glass-panel p-4 rounded-lg border border-bridgeware/20 dark:border-mist/10">
                <p className="font-display font-medium text-bridgeware mb-1">{insight.title}</p>
                <p className="text-bridgeware/60 dark:text-mist/60 text-sm">{insight.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}