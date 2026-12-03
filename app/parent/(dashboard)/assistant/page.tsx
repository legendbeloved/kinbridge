"use client";

import { useState, useRef, useEffect } from "react";
import { GlassSeal } from "@/components/GlassSeal";
import { Button } from "@/components/Button";
import { useParentStore } from "@/lib/parent-store";
import { demoStudents } from "@/lib/demo-data";

const PARENT_PHONE = "9845012345";

type Message = { role: "user" | "assistant"; text: string };

const SUGGESTIONS = ["What's their attendance?", "Any homework due?", "Are fees paid?"];

export default function ParentAssistantPage() {
  const { selectedChildId } = useParentStore();
  const myChildren = demoStudents.filter((s) => s.parentPhone === PARENT_PHONE);
  const child = demoStudents.find((s) => s.id === selectedChildId) ?? myChildren[0]!;

  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: `Hi! Ask me about ${child.firstName}'s attendance, fees, homework, or results.` },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Reset the conversation when switching children — a chat about the last
  // child shouldn't bleed into the next one.
  useEffect(() => {
    setMessages([{ role: "assistant", text: `Hi! Ask me about ${child.firstName}'s attendance, fees, homework, or results.` }]);
  }, [child.id, child.firstName]);

  async function send(text: string) {
    if (!text.trim() || sending) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setSending(true);
    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: child.id, message: text }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", text: data.reply ?? "Sorry, I couldn't get that." }]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="max-w-lg flex flex-col h-[calc(100dvh-11.5rem)] lg:h-[calc(100dvh-5.5rem)]">
      <h1 className="font-display font-semibold text-2xl mb-4 shrink-0">Ask Kinbridge — {child.firstName}</h1>

      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
            {m.role === "assistant" && <GlassSeal size={28} glowing={false} />}
            <div className={`glass-panel p-3 text-sm max-w-[80%] ${m.role === "user" ? "bg-marigold/15" : ""}`}>
              {m.text}
            </div>
          </div>
        ))}
        {sending && <p className="text-xs text-ink/40 dark:text-mist/40 pl-9">Thinking…</p>}
        <div ref={endRef} />
      </div>

      {messages.length === 1 && (
        <div className="flex flex-wrap gap-2 py-3 shrink-0">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="text-xs px-3 py-1.5 rounded-full bg-ink/5 dark:bg-mist/10 hover:bg-marigold/15 hover:text-marigold transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="flex gap-2 pt-3 shrink-0">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send(input)}
          placeholder={`Ask about ${child.firstName}…`}
          className="flex-1 min-w-0 h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        />
        <Button onClick={() => send(input)} loading={sending}>Send</Button>
      </div>
      <p className="text-xs text-ink/40 dark:text-mist/40 mt-2 shrink-0">
        Only answers using {child.firstName}&apos;s own data — nothing about other students or school policy.
      </p>
    </div>
  );
}
