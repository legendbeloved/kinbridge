"use client";

type PrivacyNoteProps = {
  /** Who can see what is on this screen, in plain words. */
  children: React.ReactNode;
  className?: string;
};

/**
 * A quiet standing note that says, in plain words, who can see what is on the page.
 * It sits under a heading so nobody has to guess at visibility.
 */
export function PrivacyNote({ children, className = "" }: PrivacyNoteProps) {
  return (
    <div
      className={`flex items-start gap-2.5 rounded-md border border-ink/10 dark:border-mist/10 bg-ink/[0.03] dark:bg-mist/[0.06] px-3 py-2 text-xs text-ink/65 dark:text-mist/65 ${className}`}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="mt-0.5 h-3.5 w-3.5 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="10" width="16" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </svg>
      <span>{children}</span>
    </div>
  );
}
