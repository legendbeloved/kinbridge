"use client";

import { useEffect, useRef, useState } from "react";
import { GlassSeal } from "@/components/GlassSeal";
import { Button } from "@/components/Button";

export type AskDrawerProps = {
  studentId: string;
  studentName: string;
  suggestions: string[];
};

type Message = {
  role: "user" | "assistant";
  text: string;
  source?: "gemini" | "demo";
};

export function AskDrawer({ studentId, studentName, suggestions, onClose }: AskDrawerProps & { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: `I can answer about ${studentName}'s attendance, fees, homework, or results.` },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function send(text: string) {
    if (!text.trim() || sending) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setSending(true);
    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId, message: text }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply ?? "The school office can help with that.",
          source: data.source,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "The school office can help with that.",
          source: "demo",
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[55] flex justify-end">
      <button type="button" className="absolute inset-0 bg-ink/40" onClick={onClose} aria-label="Close assistant" />
      <aside className="relative w-full max-w-md h-full bg-mist dark:bg-ink border-l border-ink/10 dark:border-mist/10 p-5 flex flex-col">
        <div className="flex items-start justify-between gap-3 mb-4">
          <h2 className="font-display font-medium text-lg min-w-0">Ask about {studentName}</h2>
          <button type="button" onClick={onClose} className="text-sm underline shrink-0">Close</button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-3">
          {messages.map((message, index) => (
            <div key={index} className={`flex gap-2 ${message.role === "user" ? "justify-end" : ""}`}>
              {message.role === "assistant" && <GlassSeal size={24} glowing={false} />}
              <div className={`glass-panel p-3 max-w-[85%] ${message.role === "user" ? "bg-marigold/15" : ""}`}>
                {message.text}
                {message.source === "demo" && (
                  <span className="ml-2 text-[10px] text-ink/40 dark:text-mist/40 bg-mist/30 dark:bg-mist/10 px-1.5 py-0.5 rounded">
                    demo
                  </span>
                )}
              </div>
            </div>
          ))}
          {sending && <p className="text-xs text-ink/50 dark:text-mist/50">Looking at {studentName}&apos;s record…</p>}
          <div ref={endRef} />
        </div>
        <div className="flex flex-wrap gap-2 py-3">
          {suggestions.map((suggestion) => (
            <button key={suggestion} type="button" onClick={() => send(suggestion)} className="text-xs px-3 py-2 rounded-full bg-ink/5 dark:bg-mist/10 min-h-11">
              {suggestion}
            </button>
          ))}
        </div>
        <form
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            send(input);
          }}
        >
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="flex-1 min-w-0 h-11 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm"
            placeholder={`Ask about ${studentName}`}
          />
          <Button type="submit" disabled={sending}>Send</Button>
        </form>
      </aside>
    </div>
  );
}
