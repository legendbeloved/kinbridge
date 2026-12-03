"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useExperience, type FeedbackEntry } from "@/lib/experience";
import { useToast } from "@/lib/toast-store";

const KINDS: { id: FeedbackEntry["kind"]; label: string }[] = [
  { id: "idea", label: "An idea" },
  { id: "problem", label: "Something broke" },
  { id: "praise", label: "Something good" },
];

export function FeedbackWidget({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<FeedbackEntry["kind"]>("idea");
  const [message, setMessage] = useState("");
  const pathname = usePathname();
  const { session } = useAuth();
  const addFeedback = useExperience((state) => state.addFeedback);
  const toast = useToast();

  function submit() {
    if (!message.trim()) return;
    addFeedback({ kind, message: message.trim(), page: pathname, role: session?.role ?? "guest" });
    setMessage("");
    setOpen(false);
    toast.show("Thank you — your note went to the school office.");
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={className ?? "text-sm text-ink/60 dark:text-mist/60 hover:text-ink dark:hover:text-mist px-1 min-h-11"}
      >
        Send feedback
      </button>

      {open && (
        <div className="fixed inset-0 z-[65] flex items-center justify-center p-4">
          <button type="button" className="absolute inset-0 bg-ink/50" onClick={() => setOpen(false)} aria-label="Close" />
          <div className="relative glass-panel p-6 max-w-md w-full bg-mist dark:bg-ink">
            <h2 className="font-display text-lg mb-1">Tell us how it is going</h2>
            <p className="text-sm text-ink/60 dark:text-mist/60 mb-4">
              It goes straight to the school office. No email needed.
            </p>

            <fieldset className="mb-4">
              <legend className="text-xs uppercase tracking-wide text-ink/40 dark:text-mist/40 mb-2">This is</legend>
              <div className="flex flex-wrap gap-2">
                {KINDS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setKind(option.id)}
                    className={`h-10 px-3 rounded-full text-sm ${
                      kind === option.id ? "bg-marigold/20 text-marigold font-medium" : "border border-ink/15 dark:border-mist/15"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="sr-only" htmlFor="feedback-message">Your message</label>
            <textarea
              id="feedback-message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              rows={4}
              placeholder="What happened, and where?"
              className="w-full px-3 py-2 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
              <span className="text-xs text-ink/50 dark:text-mist/50 truncate max-w-full">From {pathname}</span>
              <div className="flex gap-2">
                <button type="button" onClick={() => setOpen(false)} className="h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 text-sm">
                  Cancel
                </button>
                <button type="button" onClick={submit} disabled={!message.trim()} className="h-11 px-4 rounded-md bg-marigold text-ink text-sm font-medium disabled:opacity-50">
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
