"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { demoLibraryBooks } from "@/lib/demo-data";

export default function LibraryPage() {
  const [books, setBooks] = useState(demoLibraryBooks);
  return (
    <div className="p-6 sm:p-8 max-w-2xl">
      <h1 className="font-display font-semibold text-2xl">Library</h1>
      <p className="text-sm text-ink/60 dark:text-mist/60 mb-6">
        Manage library books
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {books.map((b) => (
          <div
            key={b.id}
            className="glass-panel rounded-md p-4 border border-ink/10 dark:border-mist/10 hover:bg-ink/5 dark:hover:bg-mist/10 transition-colors"
          >
            <div>
              <p className="font-medium text-sm">{b.title}</p>
              <p className="text-xs text-ink/60 dark:text-mist/60">
                {b.author} · {b.copiesAvailable}/{b.copiesAvailable} available
              </p>
            </div>
            <div className="mt-2 flex gap-2">
              <button
                className="text-xs px-2.5 py-1 rounded bg-ink/5 dark:bg-mist/10 hover:bg-marigold/15 hover:text-marigold"
                disabled={b.copiesAvailable === 0}
              >
                Check out
              </button>
              <button
                className="text-xs px-2.5 py-1 rounded bg-ink/5 dark:bg-mist/10 hover:bg-sage/15 hover:text-sage"
              >
                Check in
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}