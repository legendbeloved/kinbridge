"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { DeliveryReport } from "@/components/DeliveryReport";

type Notice = {
  id: string;
  title: string;
  body: string;
  date: string;
  channels: string[];
};

const initialNotices: Notice[] = [
  { id: "n1", title: "Mid-term results published for Grades 6–8", body: "Results are available on the Student and Parent dashboards.", date: "20 Jul 2026", channels: ["WhatsApp", "Email", "Website"] },
  { id: "n2", title: "Annual Day rehearsal schedule — all sections", body: "Rehearsals run 3:30–5:00 PM this week for Grades 4 and above.", date: "18 Jul 2026", channels: ["WhatsApp", "Website"] },
  { id: "n3", title: "Fee payment window for Term 2 now open", body: "Term 2 fees can be paid online from the Parent dashboard.", date: "15 Jul 2026", channels: ["WhatsApp", "Email", "Website"] },
];

export default function AdminNoticesPage() {
  const [notices, setNotices] = useState(initialNotices);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState("");
  const [deliveryNoticeId, setDeliveryNoticeId] = useState<string | null>(null);

  const [instruction, setInstruction] = useState("");
  const [drafting, setDrafting] = useState(false);
  const [draftSource, setDraftSource] = useState<"gemini" | "demo" | null>(null);

  async function handleDraft() {
    if (!instruction.trim()) return;
    setDrafting(true);
    try {
      const res = await fetch("/api/ai/generate-notice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ instruction }),
      });
      const data = await res.json();
      if (data.title && data.body) {
        setTitle(data.title);
        setBody(data.body);
        setDraftSource(data.source);
      }
    } finally {
      setDrafting(false);
    }
  }

  function handlePost(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      setError("Both a title and a message are needed.");
      return;
    }
    setError("");
    setPosting(true);
    // In production: insert into `notifications` per recipient + trigger send-notification
    // for WhatsApp/email, and the notice appears on the public /notices page immediately.
    setTimeout(() => {
      setNotices((prev) => [
        { id: crypto.randomUUID(), title, body, date: "Today", channels: ["WhatsApp", "Email", "Website"] },
        ...prev,
      ]);
      setTitle("");
      setBody("");
      setPosting(false);
    }, 500);
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-display font-semibold text-2xl mb-1">Notices</h1>
      <p className="text-ink/60 dark:text-mist/60 mb-6">
        Posting here sends to WhatsApp and email for every parent it concerns, and publishes to
        the school&apos;s public notice board.
      </p>

      <form onSubmit={handlePost} className="glass-panel p-5 mb-8 space-y-4">
        <div className="flex gap-2 pb-4 border-b border-ink/10 dark:border-mist/10">
          <input
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            placeholder="Tell the AI what to announce, e.g. 'remind parents about sports day next Friday'"
            className="flex-1 h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
          />
          <Button type="button" size="sm" variant="secondary" onClick={handleDraft} loading={drafting}>
            Draft with AI
          </Button>
        </div>
        {draftSource === "demo" && (
          <p className="text-xs text-ink/40 dark:text-mist/40 -mt-2">
            Demo mode — set GEMINI_API_KEY for live model drafting.
          </p>
        )}
        <div>
          <label htmlFor="title" className="block text-sm font-medium mb-1.5">Title</label>
          <input
            id="title"
            value={title}
            onChange={(e) => { setTitle(e.target.value); setDraftSource(null); }}
            className="w-full h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold"
          />
        </div>
        <div>
          <label htmlFor="body" className="block text-sm font-medium mb-1.5">Message</label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => { setBody(e.target.value); setDraftSource(null); }}
            rows={3}
            className="w-full px-4 py-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent focus:outline-none focus:ring-2 focus:ring-marigold"
          />
        </div>
        {error && <p role="alert" className="text-sm text-ember">{error}</p>}
        <Button type="submit" loading={posting}>Post notice</Button>
      </form>

      <h2 className="font-display font-medium text-lg mb-3">Posted notices</h2>
      <ul className="space-y-4">
        {notices.map((n) => (
          <li key={n.id} className="glass-panel p-5">
            <div className="flex items-center justify-between mb-1.5">
              <p className="font-mono text-xs text-bridgewater dark:text-bridgewaterDark">{n.date}</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setDeliveryNoticeId(n.id)}
                  className="text-xs text-ink/50 dark:text-mist/50 hover:text-bridgewater transition-colors"
                >
                  Delivery report
                </button>
                <div className="flex gap-1.5">
                  {n.channels.map((c) => (
                    <span key={c} className="text-[10px] px-2 py-0.5 rounded-full bg-sage/20 text-sage dark:text-sageDark">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <h3 className="font-display font-medium mb-1">{n.title}</h3>
            <p className="text-sm text-ink/70 dark:text-mist/70">{n.body}</p>
          </li>
        ))}
      </ul>
      {deliveryNoticeId && (
        <DeliveryReport
          noticeId={deliveryNoticeId}
          onClose={() => setDeliveryNoticeId(null)}
        />
      )}
    </div>
  );
}
