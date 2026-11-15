"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useExperience } from "@/lib/experience";

const kindStyle = {
  urgent: "bg-ember/15 text-ember",
  info: "bg-bridgewater/15 text-bridgewater dark:text-bridgewaterDark",
  success: "bg-sage/15 text-sage dark:text-sageDark",
};

export function NotificationCenter() {
  const [open, setOpen] = useState(false);
  const notices = useExperience((state) => state.notices);
  const channels = useExperience((state) => state.channels);
  const markNotice = useExperience((state) => state.markNotice);
  const markAllNotices = useExperience((state) => state.markAllNotices);
  const setChannel = useExperience((state) => state.setChannel);
  const visible = notices.filter((item) => channels[item.kind]);
  const unread = visible.filter((item) => !item.read).length;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [box, setBox] = useState({ top: 0, right: 0 });
  const [selectedFilter, setSelectedFilter] = useState<"urgent" | "info" | "success" | "all">("all");

  useEffect(() => {
    if (!open) return;
    function place() {
      const rect = buttonRef.current?.getBoundingClientRect();
      if (!rect) return;
      setBox({ top: rect.bottom + 8, right: Math.max(12, window.innerWidth - rect.right) });
    }
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open]);

  // Compute filtered notices based on selection
  const filteredNotices = selectedFilter === "all"
    ? visible
    : visible.filter((item) => item.kind === selectedFilter);

  return (
    <div className="relative" data-tour="bell">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="relative h-10 w-10 shrink-0 rounded-md border border-ink/15 dark:border-mist/15 inline-flex items-center justify-center"
        aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5m6 0a3 3 0 11-6 0" />
        </svg>
        {unread > 0 && (
          <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-ember text-white text-[10px] leading-5 text-center">
            {unread}
          </span>
        )}
      </button>
      {open && createPortal(
        <div
          className="fixed z-[80] w-[min(28rem,calc(100vw-2rem))] max-h-[min(32rem,calc(100vh-5rem))] overflow-y-auto glass-panel bg-mist dark:bg-ink p-6 shadow-glass"
          style={{ top: box.top, right: box.right }}
        >
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div>
              <p className="font-medium text-lg">Communication Hub</p>
              <p className="text-sm text-ink/60 dark:text-mist/60">
                {unread > 0 ? ` ${unread} new` : ""} {visible.length} total notifications
              </p>
            </div>
            <button type="button" className="text-xs text-bridgewater dark:text-bridgewaterDark" onClick={markAllNotices}>
              Mark all read
            </button>
          </div>

          {/* Left: Type filter rail */}
          <div className="bg-ink/5 dark:bg-mist/5 rounded-lg p-3 mb-6 flex flex-col gap-2 max-w-xs">
            <p className="text-xs uppercase tracking-wide text-ink/50 dark:text-mist/50 mb-2">Filter by type</p>
            <div className="flex gap-2">
              <button
                key="urgent"
                type="button"
                onClick={() => setSelectedFilter("urgent")}
                className={`px-3 py-1.5 rounded text-xs font-medium ${
                  selectedFilter === "urgent"
                    ? "bg-ember text-white"
                    : "border border-ink/20 dark:border-mist/10 text-ink/40 dark:text-mist/40 hover:bg-ember/5 dark:hover:bg-mist/5"
                }`}
              >
                Urgent
                {filteredNotices.filter((n) => n.kind === "urgent").length > 0 && (
                  <span className="bg-ember/20 text-ember text-xs rounded px-1 py-0.5 ms-1">+{filteredNotices.filter((n) => n.kind === "urgent").length}</span>
                )}
              </button>
              <button
                key="info"
                type="button"
                onClick={() => setSelectedFilter("info")}
                className={`px-3 py-1.5 rounded text-xs font-medium ${
                  selectedFilter === "info"
                    ? "bg-bridgewater text-bridgewater dark:text-bridgewaterDark"
                    : "border border-ink/20 dark:border-mist/10 text-ink/40 dark:text-mist/40 hover:bg-bridgewater/5 dark:hover:bg-mist/5"
                }`}
              >
                Info
                {filteredNotices.filter((n) => n.kind === "info").length > 0 && (
                  <span className="bg-bridgewater/20 text-bridgewater text-xs rounded px-1 py-0.5 ms-1">+{filteredNotices.filter((n) => n.kind === "info").length}</span>
                )}
              </button>
              <button
                key="success"
                type="button"
                onClick={() => setSelectedFilter("success")}
                className={`px-3 py-1.5 rounded text-xs font-medium ${
                  selectedFilter === "success"
                    ? "bg-sage text-sage dark:text-sageDark"
                    : "border border-ink/20 dark:border-mist/10 text-ink/40 dark:text-mist/40 hover:bg-sage/5 dark:hover:bg-mist/5"
                }`}
              >
                Success
                {filteredNotices.filter((n) => n.kind === "success").length > 0 && (
                  <span className="bg-sage/20 text-sage text-xs rounded px-1 py-0.5 ms-1">+{filteredNotices.filter((n) => n.kind === "success").length}</span>
                )}
              </button>
              <button
                key="all"
                type="button"
                onClick={() => setSelectedFilter("all")}
                className={`px-3 py-1.5 rounded text-xs font-medium ${
                  selectedFilter === "all"
                    ? "bg-marigold text-ink"
                    : "border border-ink/20 dark:border-mist/10 text-ink/40 dark:text-mist/40 hover:bg-marigold/5 dark:hover:bg-mist/5"
                }`}
              >
                All
                {unread > 0 && (
                  <span className="bg-marigold/20 text-marigold text-xs rounded px-1 py-0.5 ms-1">+{unread}</span>
                )}
              </button>
            </div>
          </div>

          {/* Right: Feed */}
          <div className="space-y-4 flex-1">
            {filteredNotices.length === 0 ? (
              <p className="text-sm text-ink/50 dark:text-mist/50 text-center py-8">
                No {selectedFilter === "all" ? "notifications" : ` ${selectedFilter} `} notices in this channel.
              </p>
            ) : (
              <div className="space-y-3 max-h-[20rem] overflow-y-auto">
                {filteredNotices.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => markNotice(item.id, !item.read)}
                    className={`w-full rounded-md p-3 ${
                      item.read ? "opacity-70" : "bg-ink/5 dark:bg-mist/10"
                    } transition-colors`}
                  >
                    <span className={`text-[10px] uppercase tracking-wide px-1.5 py-0.5 rounded ${kindStyle[item.kind]}`}>
                      {item.kind}
                    </span>
                    <p className="text-sm font-medium mt-1">{item.title}</p>
                    <p className="text-xs text-ink/60 dark:text-mist/60 mt-0.5">{item.body}</p>
                    <p className="text-xs text-ink/40 dark:text-mist/40 mt-0.5">{item.at}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Footer with channel controls */}
          <div className="pt-4 border-t border-ink/10 dark:border-mist/10 flex flex-col gap-3">
            <p className="text-xs uppercase tracking-wide text-ink/50 dark:text-mist/50">Channels</p>
            <div className="flex gap-2">
              {(Object.keys(channels) as Array<keyof typeof channels>).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setChannel(key, !channels[key])}
                  className={`text-xs min-h-8 px-2 rounded-full capitalize ${channels[key] ? kindStyle[key] : "border border-ink/15 dark:border-mist/15 text-ink/50"}`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}