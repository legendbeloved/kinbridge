"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { GlassSeal } from "@/components/GlassSeal";
import { demoSchools } from "@/lib/demo-data";

const CHANNELS = ["WhatsApp", "SMS", "Email", "In-app"];

export default function BroadcastPage() {
  const school = demoSchools.find((s) => s.slug === "kinbridge-demo")!;
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  function handleReview(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    setConfirming(true);
  }

  function handleSend() {
    setSending(true);
    // In production: inserts one `notifications` row per user at the school
    // with is_broadcast = true, fanning out across every channel at once —
    // distinct from a routine notice, which respects each family's usual
    // channel preference instead of forcing all of them.
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 900);
  }

  if (sent) {
    return (
      <div className="max-w-lg">
        <div className="glass-panel p-6 flex items-center gap-5">
          <GlassSeal size={64} label="Sent" />
          <div>
            <p className="font-display font-medium text-lg mb-1">Broadcast sent.</p>
            <p className="text-sm text-ink/70 dark:text-mist/70">
              Reached every family at {school.name} across all four channels.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg">
      <h1 className="font-display font-semibold text-2xl mb-1">Emergency broadcast</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-8">
        For urgent, school-wide messages only — closures, safety alerts. Reaches every family
        through every channel at once, unlike a routine notice.
      </p>

      {!confirming ? (
        <form onSubmit={handleReview} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium mb-1.5">Title</label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. School closed today — heavy rain"
              className="w-full h-11 px-4 rounded-md border border-ember/40 bg-transparent focus:outline-none focus:ring-2 focus:ring-ember"
            />
          </div>
          <div>
            <label htmlFor="body" className="block text-sm font-medium mb-1.5">Message</label>
            <textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 rounded-md border border-ember/40 bg-transparent focus:outline-none focus:ring-2 focus:ring-ember"
            />
          </div>
          <Button type="submit" variant="destructive">Review broadcast</Button>
        </form>
      ) : (
        <div className="glass-panel p-5 border-ember/50">
          <p className="text-sm font-medium mb-1">{title}</p>
          <p className="text-sm text-ink/70 dark:text-mist/70 mb-4">{body}</p>
          <div className="flex gap-1.5 mb-4">
            {CHANNELS.map((c) => (
              <span key={c} className="text-[10px] px-2 py-0.5 rounded-full bg-ember/15 text-ember">{c}</span>
            ))}
          </div>
          <p className="text-xs text-ink/60 dark:text-mist/60 mb-4">
            This goes to every family at {school.name} right away, on every channel — not just the
            ones they'd normally get a notice on. Confirm you mean to send this now.
          </p>
          <div className="flex gap-3">
            <Button variant="destructive" onClick={handleSend} loading={sending}>Send now</Button>
            <Button variant="secondary" onClick={() => setConfirming(false)} disabled={sending}>Back</Button>
          </div>
        </div>
      )}
    </div>
  );
}
