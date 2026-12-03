"use client";

import { useState, useRef, useEffect } from "react";
import { GlassSeal } from "@/components/GlassSeal";
import { Button } from "@/components/Button";
import { demoStudents, demoTeachers } from "@/lib/demo-data";

const TEACHER_ID = "t1";

type Message = { role: "user" | "assistant"; text: string };

const SUGGESTIONS = [
  "Which students are below 85% attendance?",
  "Who has missing homework?",
  "Which students need fee reminders?",
];

export default function TeacherAssistantPage() {
  const teacher = demoTeachers.find((t) => t.id === TEACHER_ID)!;
  const myStudents = demoStudents.filter((s) =>
    teacher.sectionsTeaching.includes(`${s.className}-${s.section}`)
  );
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(
    myStudents[0]?.id ?? null
  );
  const child = selectedStudentId
    ? myStudents.find((s) => s.id === selectedStudentId)
    : null;

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: child
        ? `Hi! Ask me about ${child.firstName}'s attendance, fees, homework, or results.`
        : "Select a student to begin.",
    },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const c = myStudents.find((s) => s.id === selectedStudentId);
    setMessages([
      {
        role: "assistant",
        text: c
          ? `Hi! Ask me about ${c.firstName}'s attendance, fees, homework, or results.`
          : "Select a student to begin.",
      },
    ]);
  }, [selectedStudentId]);

  async function send(text: string) {
    if (!text.trim() || sending || !selectedStudentId) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setSending(true);
    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: selectedStudentId, message: text }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.reply ?? "Sorry, I couldn't get that." },
      ]);
    } finally {
      setSending(false);
    }
  }

  if (!selectedStudentId) {
    return (
      <div className="max-w-lg flex flex-col h-[calc(100dvh-11.5rem)] lg:h-[calc(100dvh-5.5rem)]">
        <h1 className="font-display font-semibold text-2xl mb-4 shrink-0">
          Ask Kinbridge — Teacher
        </h1>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-ink/60 dark:text-mist/60 text-center">
            Select a student from your sections to begin chatting about their
            records.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg flex flex-col h-[calc(100dvh-11.5rem)] lg:h-[calc(100dvh-5.5rem)]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 shrink-0">
        <div>
          <h1 className="font-display font-semibold text-xl sm:text-2xl mb-1">
            Ask Kinbridge — Teacher
          </h1>
          <p className="text-xs text-ink/50 dark:text-mist/50">
            {child?.firstName} · {child?.className}-{child?.section}
          </p>
        </div>
        <select
          value={selectedStudentId}
          onChange={(e) => setSelectedStudentId(e.target.value)}
          className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold w-full sm:w-auto"
        >
          {myStudents.map((s) => (
            <option key={s.id} value={s.id}>
              {s.firstName} {s.lastName}
            </option>
          ))}
        </select>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
            {m.role === "assistant" && <GlassSeal size={28} glowing={false} />}
            <div
              className={`glass-panel p-3 text-sm max-w-[80%] ${
                m.role === "user" ? "bg-marigold/15" : ""
              }`}
            >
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
          placeholder={`Ask about ${child?.firstName}…`}
          disabled={!selectedStudentId}
          className="flex-1 min-w-0 h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        />
        <Button onClick={() => send(input)} loading={sending} disabled={!selectedStudentId}>
          Send
        </Button>
      </div>
      <p className="text-xs text-ink/40 dark:text-mist/40 mt-2 shrink-0">
        Only answers using your students' data — nothing about other sections or school policy.
      </p>
    </div>
  );
}
