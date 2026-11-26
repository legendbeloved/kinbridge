import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen grid place-items-center p-6 bg-mist text-ink dark:bg-ink dark:text-mist">
      <div className="max-w-md">
        <h1 className="font-display text-3xl mb-2">That page is not here</h1>
        <p className="text-sm text-ink/70 dark:text-mist/70 mb-5">Check the address, or go back to the school site.</p>
        <Link href="/" className="inline-flex h-11 items-center px-4 rounded-md bg-marigold text-ink text-sm font-medium">
          Back to Kinbridge
        </Link>
      </div>
    </main>
  );
}
