"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/Button";
import { demoLibraryBooks } from "@/lib/demo-data";

export default function LibraryPage() {
  const [books, setBooks] = useState(demoLibraryBooks);
  const [showForm, setShowForm] = useState(false);

  function handleAdd(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const title = String(form.get("title") || "").trim();
    if (!title) return;
    const copies = Number(form.get("copies")) || 1;
    setBooks((prev) => [
      { id: crypto.randomUUID(), title, author: String(form.get("author") || "").trim(), copiesTotal: copies, copiesAvailable: copies },
      ...prev,
    ]);
    setShowForm(false);
  }

  function checkOut(id: string) {
    setBooks((prev) => prev.map((b) => (b.id === id && b.copiesAvailable > 0 ? { ...b, copiesAvailable: b.copiesAvailable - 1 } : b)));
  }

  function checkIn(id: string) {
    setBooks((prev) => prev.map((b) => (b.id === id && b.copiesAvailable < b.copiesTotal ? { ...b, copiesAvailable: b.copiesAvailable + 1 } : b)));
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-semibold text-2xl">Library</h1>
        <Button onClick={() => setShowForm((v) => !v)} variant={showForm ? "secondary" : "primary"}>
          {showForm ? "Cancel" : "Add book"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="glass-panel p-5 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-end">
          <input name="title" placeholder="Title" className="col-span-2 h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <input name="copies" type="number" placeholder="Copies" className="h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <input name="author" placeholder="Author" className="col-span-3 h-10 px-3 rounded-md border border-ink/20 dark:border-mist/20 bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-marigold" />
          <Button type="submit" size="sm" className="col-span-3">Save</Button>
        </form>
      )}

      <div className="glass-panel divide-y divide-ink/10 dark:divide-mist/10">
        {books.map((b) => (
          <div key={b.id} className="flex items-center justify-between p-4">
            <div>
              <p className="font-medium text-sm">{b.title}</p>
              <p className="text-xs text-ink/60 dark:text-mist/60">{b.author} · {b.copiesAvailable}/{b.copiesTotal} available</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => checkOut(b.id)} disabled={b.copiesAvailable === 0} className="text-xs px-2.5 py-1 rounded-full bg-ink/5 dark:bg-mist/10 hover:bg-marigold/15 hover:text-marigold disabled:opacity-30">
                Check out
              </button>
              <button onClick={() => checkIn(b.id)} disabled={b.copiesAvailable === b.copiesTotal} className="text-xs px-2.5 py-1 rounded-full bg-ink/5 dark:bg-mist/10 hover:bg-sage/15 hover:text-sage disabled:opacity-30">
                Check in
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
