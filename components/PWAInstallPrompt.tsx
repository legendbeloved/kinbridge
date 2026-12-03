"use client";

import { useState, useEffect } from "react";

export function PWAInstallPrompt() {
  const [prompt, setPrompt] = useState<Event | null>(null);
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const visits = parseInt(localStorage.getItem("kinbridge_visits") ?? "0", 10) + 1;
    localStorage.setItem("kinbridge_visits", String(visits));
    if (localStorage.getItem("kinbridge_pwa_dismissed")) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setPrompt(e);
      if (visits >= 3) setShow(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  if (!show || dismissed) return null;

  const handleInstall = () => {
    if (!prompt) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (prompt as any).prompt();
    setShow(false);
  };

  const handleDismiss = () => {
    localStorage.setItem("kinbridge_pwa_dismissed", "1");
    setDismissed(true);
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm px-4 animate-slide-up">
      <div className="glass-panel rounded-xl p-3.5 sm:p-4 shadow-glass border border-bridgewater/20 flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4">
        <div className="shrink-0 w-10 h-10 rounded-lg bg-bridgewater/10 flex items-center justify-center">
          <svg className="w-5 h-5 text-bridgewater" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium">Add Kinbridge to Home Screen</p>
          <p className="text-xs text-ink/50 dark:text-mist/50">Works offline · Fast access</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleDismiss}
            className="text-xs text-ink/40 dark:text-mist/40 hover:text-ink dark:hover:text-mist transition-colors"
          >
            Not now
          </button>
          <button
            onClick={handleInstall}
            className="px-3 py-1.5 rounded-md bg-bridgewater text-white text-xs font-medium hover:bg-bridgewater/90 transition-colors"
          >
            Install
          </button>
        </div>
      </div>
    </div>
  );
}
