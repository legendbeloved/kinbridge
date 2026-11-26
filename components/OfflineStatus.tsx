"use client";

import { useCallback, useEffect, useState } from "react";
import { useExperience, type QueueStatus } from "@/lib/experience";
import { useToast } from "@/lib/toast-store";
import { GlassSeal } from "@/components/GlassSeal";

const STATUS_LABEL: Record<QueueStatus, string> = {
  pending: "Working offline",
  syncing: "Syncingâ€¦",
  synced: "All changes synced",
  failed: "Needs retry",
};

export function OfflineStatus() {
  const [online, setOnline] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const queue = useExperience((state) => state.queue);
  const setQueueStatus = useExperience((state) => state.setQueueStatus);
  const removeQueueItem = useExperience((state) => state.removeQueueItem);
  const enqueue = useExperience((state) => state.enqueue);

  const waiting = queue.filter((item) => item.status === "pending" || item.status === "failed");

  const runSync = useCallback(() => {
    const ids = useExperience
      .getState()
      .queue.filter((item) => item.status === "pending" || item.status === "failed")
      .map((item) => item.id);
    if (ids.length === 0) return;
    setSyncing(true);
    ids.forEach((id) => setQueueStatus(id, "syncing"));
    // Demo sync: step each write through syncing â†’ synced â†’ gone.
    window.setTimeout(() => {
      ids.forEach((id) => setQueueStatus(id, "synced"));
      window.setTimeout(() => {
        ids.forEach((id) => removeQueueItem(id));
        setSyncing(false);
        useToast.getState().show(`Synced ${ids.length} change${ids.length === 1 ? "" : "s"} saved while offline.`);
      }, 420);
    }, 420);
  }, [setQueueStatus, removeQueueItem]);

  useEffect(() => {
    setOnline(navigator.onLine);
    const up = () => {
      setOnline(true);
      if (queue.length > 0 && !syncing) {
        runSync();
      }
    };
    const down = () => setOnline(false);
    window.addEventListener("online", up);
    window.addEventListener("offline", down);
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
    return () => {
      window.removeEventListener("online", up);
      window.removeEventListener("offline", down);
    };
  }, [runSync, queue.length, syncing]);

  // Enqueue a write when user goes offline (e.g., mark attendance)
  useEffect(() => {
    if (!online && !syncing) {
      // Could enqueue specific actions, but for now just show the status
    }
  }, [online, syncing]);

  if (online && queue.length === 0) return null;

  const statusLabel = online
    ? waiting.length > 0
      ? STATUS_LABEL[syncing ? "syncing" : "synced"] + ` (${waiting.length} waiting)`
      : STATUS_LABEL.synced
    : STATUS_LABEL.pending;

  return (
    <div className="px-3 sm:px-4 lg:px-8 py-2 bg-marigold/15 text-marigold text-sm" aria-live="polite">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span>
          {online
            ? waiting.length > 0
              ? `Working offline â€” ${waiting.length} change${waiting.length === 1 ? "" : "s"} saved on this device`
              : "All changes synced â€” " + (queue.length > 0 ? "âœ“ " : "")
            : "You are offline. Saves are kept on this device and go through when you reconnect."}
        </span>
        {online && waiting.length > 0 && !syncing && (
          <button
            type="button"
            onClick={runSync}
            className="h-8 px-3 rounded-md bg-ink text-mist dark:bg-mist dark:text-ink text-xs font-medium"
            title="Force sync now"
          >
            Sync now
          </button>
        )}
        {queue.length > 0 && (
          <details className="w-full">
            <summary className="cursor-pointer text-xs underline">See what is waiting</summary>
            <ul className="mt-2 space-y-1">
              {queue.map((item) => (
                <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span>{item.label}</span>
                  <span className="text-ink/50 dark:text-mist/50"> Â· saved {item.at}</span>
                  <span
                    className={
                      item.status === "failed"
                        ? "text-ember"
                        : item.status === "synced"
                          ? "text-sage dark:text-sageDark"
                          : "text-ink/60 dark:text-mist/60"
                    }
                  >
                    {STATUS_LABEL[item.status]}
                  </span>
                </li>
              ))}
            </ul>
          </details>
        )}
        {/* Glass Seal synced indicator */}
        {online && waiting.length === 0 && syncing && (
          <GlassSeal size={28} glowing={false} label="synced" />
        )}
      </div>
    </div>
  );
}