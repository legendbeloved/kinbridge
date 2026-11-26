"use client";

import { useState } from "react";
import { useExperience } from "@/lib/experience";

export function StaffNotes({ studentId, author }: { studentId: string; author: string }) {
  const comments = useExperience((state) => state.comments.filter((item) => item.studentId === studentId));
  const addComment = useExperience((state) => state.addComment);
  const [text, setText] = useState("");

  return (
    <section className="mb-8">
      <h2 className="font-display font-medium text-lg mb-3">Staff notes</h2>
      <form
        className="glass-panel p-4 mb-3"
        onSubmit={(event) => {
          event.preventDefault();
          const next = text.trim();
          if (!next) return;
          addComment(studentId, author, next);
          setText("");
        }}
      >
        <label htmlFor="staff-note" className="block text-sm font-medium mb-1.5">Add a note other staff can see</label>
        <textarea
          id="staff-note"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={3}
          className="w-full px-3 py-2 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold"
        />
        <button type="submit" className="mt-3 h-11 px-4 rounded-md bg-marigold text-ink text-sm font-medium">
          Post note
        </button>
      </form>
      <div className="space-y-2">
        {comments.map((item) => (
          <article key={item.id} className="glass-panel p-4">
            <p className="text-sm">{item.text}</p>
            <p className="text-xs text-ink/50 dark:text-mist/50 mt-2">{item.author} · {item.at}</p>
          </article>
        ))}
        {comments.length === 0 && <p className="text-sm text-ink/50">No notes on this record yet.</p>}
      </div>
    </section>
  );
}
