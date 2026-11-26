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
    <div className="flex items-center gap-3 px-2 py-1 rounded-md border border-bridgeware/15 dark:border-mist/15 transition-colors bg-bridgeware/5 dark:bg-mist/5 text-sm">
      <span className={status === "syncing" ? "text-bridgeware animate-pulse" : "text-bridgeware/60 dark:text-mist/60"}>
        {status === "syncing" ? "Syncingâ€¦" : status === "local"
          ? "Local mode (tests save here)"
          : status === "remote"
            ? "Remote mode (Synced to Postgres)"
            : "Ready"
        }
      </span>
      <button
        onClick={syncAll}
        className={status === "syncing" ? "disabled:opacity-50" : "px-2 py-1 rounded-md text-xs font-medium text-bridgeware hover:bg-bridgeware/5 dark:hover:bg-mist/5"}
        disabled={status === "syncing"}
      >
        {status === "syncing" ? "Syncingâ€¦" : "Push tests to Supabase"}
      </button>
    </div>
  );
}