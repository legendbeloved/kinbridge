"use client";

import { useState } from "react";
import { demoStudents, demoMessages, type Message } from "@/lib/demo-data";

const TEACHER_ID = "t1";
const TEACHER_NAME = "Rohan Mehta";

function threadKey(teacherId: string, studentId: string) {
  return `${teacherId}::${studentId}`;
}

export default function TeacherMessagesPage() {
  const [messages, setMessages] = useState<Message[]>(demoMessages);
  const myThreads = Array.from(
    new Set(messages.filter((m) => m.teacherId === TEACHER_ID).map((m) => m.studentId))
  );
  const [activeStudentId, setActiveStudentId] = useState<string | null>(myThreads[0] ?? null);
  const [reply, setReply] = useState("");

  function studentName(id: string) {
    const s = demoStudents.find((st) => st.id === id);
    return s ? `${s.firstName} ${s.lastName}` : "Unknown";
  }

  function unreadCount(studentId: string) {
    return messages.filter((m) => m.teacherId === TEACHER_ID && m.studentId === studentId && !m.read && m.senderRole === "parent").length;
  }

  function openThread(studentId: string) {
    setActiveStudentId(studentId);
    setMessages((prev) =>
      prev.map((m) => (m.teacherId === TEACHER_ID && m.studentId === studentId ? { ...m, read: true } : m))
    );
  }

  function send() {
    if (!reply.trim() || !activeStudentId) return;
    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        senderRole: "teacher",
        senderName: TEACHER_NAME,
        teacherId: TEACHER_ID,
        studentId: activeStudentId,
        body: reply,
        timestamp: "Just now",
        read: true,
      },
    ]);
    setReply("");
  }

  const thread = activeStudentId
    ? messages
        .filter((m) => m.teacherId === TEACHER_ID && m.studentId === activeStudentId)
        .sort((a, b) => (a.id < b.id ? -1 : 1))
    : [];

  return (
    <div>
      <h1 className="font-display font-semibold text-2xl mb-6">Messages</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10 h-fit">
          {myThreads.map((studentId) => {
            const unread = unreadCount(studentId);
            return (
              <button
                key={studentId}
                onClick={() => openThread(studentId)}
                className={`w-full text-left p-3.5 text-sm flex items-center justify-between ${
                  activeStudentId === studentId ? "bg-marigold/10" : "hover:bg-ink/5 dark:hover:bg-mist/10"
                }`}
              >
                <span>{studentName(studentId)}</span>
                {unread > 0 && (
                  <span className="text-[10px] bg-ember text-white rounded-full h-4 w-4 flex items-center justify-center">{unread}</span>
                )}
              </button>
            );
          })}
          {myThreads.length === 0 && <p className="p-4 text-sm text-ink/50 dark:text-mist/50">No conversations yet.</p>}
        </div>

        <div className="lg:col-span-2">
          {activeStudentId ? (
            <>
              <p className="text-sm text-ink/60 dark:text-mist/60 mb-3">Re: {studentName(activeStudentId)}</p>
              <div className="glass-panel p-4 space-y-3 mb-4 max-h-96 overflow-y-auto">
                {thread.map((m) => (
                  <div key={m.id} className={`flex ${m.senderRole === "teacher" ? "justify-end" : ""}`}>
                    <div className={`rounded-md p-3 text-sm max-w-[80%] ${m.senderRole === "teacher" ? "bg-marigold/15" : "bg-ink/5 dark:bg-mist/10"}`}>
                      <p>{m.body}</p>
                      <p className="text-[10px] text-ink/40 dark:text-mist/40 mt-1">{m.senderName} · {m.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Type a reply…"
                  className="flex-1 min-w-0 h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
                />
                <button onClick={send} className="px-4 shrink-0 rounded-md bg-marigold text-ink text-sm font-medium">Send</button>
              </div>
            </>
          ) : (
            <p className="text-sm text-ink/50 dark:text-mist/50">Select a conversation.</p>
          )}
        </div>
      </div>
    </div>
  );
}
