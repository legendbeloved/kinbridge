"use client";

import { pushPaperToSupabase } from "@/lib/cbt-sync";
import { useState } from "react";

type Status = "idle" | "local" | "remote" | "syncing" | "error";

export function CbtSyncBanner() {
  const [status, setStatus] = useState<Status>("idle");

  async function syncAll() {
    setStatus("syncing");
    const result = await pushPaperToSupabase({ id: "demo", title: "Demo", subject: "Demo", className: "Demo", durationMinutes: 60, opensOn: "", questions: [] });
    setStatus(result.ok ? "idle" : "error");
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-md border border-bridgewater/15 dark:border-mist/15 transition-colors bg-bridgewater/5 dark:bg-mist/5 text-sm">
      <span className={status === "syncing" ? "text-bridgewater animate-pulse" : "text-bridgewater/70 dark:text-mist/70"}>
        {status === "syncing" ? "Syncing…" : status === "local"
          ? "Local mode (tests save here)"
          : status === "remote"
            ? "Remote mode (Synced to Postgres)"
            : "Ready"
        }
      </span>
      <button
        onClick={syncAll}
        className={status === "syncing" ? "disabled:opacity-50" : "px-2.5 py-1 rounded-md text-xs font-medium text-bridgewater dark:text-bridgewaterDark hover:bg-bridgewater/10 dark:hover:bg-mist/10"}
        disabled={status === "syncing"}
      >
        {status === "syncing" ? "Syncing…" : "Push tests to Supabase"}
      </button>
    </div>
  );
}