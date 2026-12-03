"use client";

import { useAnnouncementStore } from "@/lib/announcement-store";

const LEVEL_STYLES = {
  info: "bg-bridgewater text-white",
  warning: "bg-marigold text-ink",
  urgent: "bg-ember text-white",
};

export function AnnouncementBanner() {
  const { announcements, dismissed, dismiss } = useAnnouncementStore();

  const visible = announcements.filter(
    (a) =>
      !dismissed.includes(a.id) &&
      (!a.expiresAt || new Date(a.expiresAt) > new Date())
  );

  if (visible.length === 0) return null;

  return (
    <div className="space-y-0.5">
      {visible.map((ann) => (
        <div
          key={ann.id}
          className={`flex items-start sm:items-center justify-between gap-3 px-4 py-2.5 text-xs sm:text-sm ${LEVEL_STYLES[ann.level]}`}
        >
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
            {ann.level === "urgent" && (
              <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            )}
            <span className="font-medium break-words">{ann.message}</span>
            {ann.link && (
              <a
                href={ann.link}
                className="shrink-0 underline underline-offset-2 opacity-85 hover:opacity-100 transition-opacity text-xs"
              >
                {ann.linkLabel ?? "Learn more"}
              </a>
            )}
          </div>
          <button
            onClick={() => dismiss(ann.id)}
            className="shrink-0 min-h-8 min-w-8 inline-flex items-center justify-center rounded opacity-75 hover:opacity-100 transition-opacity"
            aria-label="Dismiss"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}
