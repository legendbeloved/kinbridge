"use client";

import { useState, useEffect } from "react";
import { useParentStore } from "@/lib/parent-store";
import { demoStudents, demoTeachers, demoMessages, type Message } from "@/lib/demo-data";

const PARENT_PHONE = "9845012345";
const PARENT_NAME = "Imran Rahman";

export default function ParentMessagesPage() {
  const { selectedChildId } = useParentStore();
  const myChildren = demoStudents.filter((s) => s.parentPhone === PARENT_PHONE);
  const child = demoStudents.find((s) => s.id === selectedChildId) ?? myChildren[0]!;

  const relevantTeachers = demoTeachers.filter((t) => t.sectionsTeaching.includes(`${child.className}-${child.section}`));

  const [messages, setMessages] = useState<Message[]>(demoMessages);
  const [activeTeacherId, setActiveTeacherId] = useState<string | null>(relevantTeachers[0]?.id ?? null);
  const [reply, setReply] = useState("");

  // Re-scope the active thread whenever the selected child changes.
  useEffect(() => {
    setActiveTeacherId(relevantTeachers[0]?.id ?? null);
    setReply("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [child.id]);

  function teacherName(id: string) {
    return demoTeachers.find((t) => t.id === id)?.name ?? "Teacher";
  }

  function threadFor(teacherId: string) {
    return messages
      .filter((m) => m.teacherId === teacherId && m.studentId === child.id)
      .sort((a, b) => (a.id < b.id ? -1 : 1));
  }

  function send() {
    if (!reply.trim() || !activeTeacherId) return;
    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        senderRole: "parent",
        senderName: PARENT_NAME,
        teacherId: activeTeacherId,
        studentId: child.id,
        body: reply,
        timestamp: "Just now",
        read: false,
      },
    ]);
    setReply("");
  }

  const activeThread = activeTeacherId ? threadFor(activeTeacherId) : [];

  return (
    <div>
      <h1 className="font-display font-semibold text-2xl mb-6">Messages — {child.firstName}</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10 h-fit">
          {relevantTeachers.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTeacherId(t.id)}
              className={`w-full text-left p-3.5 text-sm ${
                activeTeacherId === t.id ? "bg-marigold/10" : "hover:bg-ink/5 dark:hover:bg-mist/10"
              }`}
            >
              <p className="font-medium">{t.name}</p>
              <p className="text-xs text-ink/50 dark:text-mist/50">{t.subject}</p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-2">
          {activeTeacherId ? (
            <>
              <p className="text-sm text-ink/60 dark:text-mist/60 mb-3">
                {teacherName(activeTeacherId)}, re: {child.firstName}
              </p>
              <div className="glass-panel p-4 space-y-3 mb-4 max-h-96 overflow-y-auto">
                {activeThread.map((m) => (
                  <div key={m.id} className={`flex ${m.senderRole === "parent" ? "justify-end" : ""}`}>
                    <div className={`rounded-md p-3 text-sm max-w-[80%] ${m.senderRole === "parent" ? "bg-marigold/15" : "bg-ink/5 dark:bg-mist/10"}`}>
                      <p>{m.body}</p>
                      <p className="text-[10px] text-ink/40 dark:text-mist/40 mt-1">{m.senderName} · {m.timestamp}</p>
                    </div>
                  </div>
                ))}
                {activeThread.length === 0 && (
                  <p className="text-sm text-ink/50 dark:text-mist/50">No messages yet — say hello.</p>
                )}
              </div>
              <div className="flex gap-2">
                <input
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder={`Message ${teacherName(activeTeacherId)}…`}
                  className="flex-1 min-w-0 h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                />
                <button onClick={send} className="px-4 shrink-0 rounded-md bg-marigold text-ink text-sm font-medium">Send</button>
              </div>
            </>
          ) : (
            <p className="text-sm text-ink/50 dark:text-mist/50">No teachers on record for {child.firstName} yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
