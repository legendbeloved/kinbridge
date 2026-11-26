"use client";

export default function AppError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="min-h-screen grid place-items-center p-6 bg-mist text-ink dark:bg-ink dark:text-mist">
      <div className="max-w-md">
        <h1 className="font-display text-3xl mb-2">Something went wrong</h1>
        <p className="text-sm text-ink/70 dark:text-mist/70 mb-5">The page did not finish loading. Your saved work in this browser is still here.</p>
        <button type="button" onClick={reset} className="h-11 px-4 rounded-md bg-marigold text-ink text-sm font-medium">
          Try again
        </button>
      </div>
    </main>
  );
}
