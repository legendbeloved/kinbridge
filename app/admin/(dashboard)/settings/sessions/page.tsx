"use client";

import { useState } from "react";

type Session = {
  id: string;
  device: string;
  browser: string;
  location: string;
  lastActive: string;
  current: boolean;
};

const DEMO_SESSIONS: Session[] = [
  { id: "s1", device: "Desktop", browser: "Chrome 130", location: "Lagos, Nigeria", lastActive: "Now", current: true },
  { id: "s2", device: "Mobile", browser: "Safari 18", location: "Abuja, Nigeria", lastActive: "2 hours ago", current: false },
  { id: "s3", device: "Desktop", browser: "Firefox 131", location: "Lagos, Nigeria", lastActive: "Yesterday, 4:30 PM", current: false },
];

function DeviceIcon({ device }: { device: string }) {
  if (device === "Mobile") {
    return (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    );
  }
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

export default function SessionsPage() {
  const [sessions, setSessions] = useState(DEMO_SESSIONS);
  const [toast, setToast] = useState("");

  function revoke(id: string) {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    setToast("Session revoked");
    setTimeout(() => setToast(""), 3000);
  }

  function revokeAll() {
    setSessions((prev) => prev.filter((s) => s.current));
    setToast("All other sessions signed out");
    setTimeout(() => setToast(""), 3000);
  }

  const others = sessions.filter((s) => !s.current);

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="page-title">Active Sessions</h1>
        <p className="text-sm text-ink/60 dark:text-mist/60 mt-1">Devices currently signed in to your account</p>
      </div>

      {others.length > 0 && (
        <button onClick={revokeAll} className="h-9 px-4 rounded-lg border border-ember/30 text-ember text-sm font-medium hover:bg-ember/8 transition-colors">
          Sign out all other devices
        </button>
      )}

      <div className="space-y-3">
        {sessions.map((session) => (
          <div key={session.id} className={`glass-panel p-4 flex items-center gap-4 ${session.current ? "border-sage/40" : ""}`}>
            <div className={`p-2.5 rounded-lg ${session.current ? "bg-sage/15 text-sage" : "bg-ink/8 dark:bg-mist/8 text-ink/60 dark:text-mist/60"}`}>
              <DeviceIcon device={session.device} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-sm">{session.browser}</p>
                {session.current && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-sage/15 text-sage font-semibold uppercase tracking-wide">This device</span>
                )}
              </div>
              <p className="text-xs text-ink/55 dark:text-mist/55 mt-0.5">{session.location} · {session.lastActive}</p>
            </div>
            {!session.current && (
              <button onClick={() => revoke(session.id)} className="h-8 px-3 rounded-md border border-ember/25 text-ember text-xs font-medium hover:bg-ember/8 transition-colors shrink-0">
                Revoke
              </button>
            )}
          </div>
        ))}
      </div>

      {sessions.length === 1 && (
        <p className="text-sm text-ink/50 dark:text-mist/50">Only this device is signed in.</p>
      )}

      {toast && (
        <div className="fixed bottom-6 right-6 glass-panel px-4 py-3 text-sm bg-mist dark:bg-ink animate-slide-up flex items-center gap-3">
          <span className="text-sage">✓</span> {toast}
        </div>
      )}
    </div>
  );
}
