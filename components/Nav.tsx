"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "./Button";
import { ThemeToggle } from "./ThemeToggle";
import { GlobalSearch } from "./GlobalSearch";

const links = [
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics" },
  { href: "/faculty", label: "Faculty" },
  { href: "/notices", label: "Notices" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-glass bg-mist/70 dark:bg-ink/70 border-b border-ink/10 dark:border-mist/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
        <Link href="/" className="font-display font-medium text-lg tracking-tight" onClick={() => setOpen(false)}>
          kinbridge
        </Link>
        <nav className="hidden lg:flex items-center gap-6 text-sm font-body">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-marigold transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Link href="/fees" className="hidden md:inline text-sm hover:text-marigold">Pay fees</Link>
          <Link href="/results" className="hidden lg:inline text-sm hover:text-marigold">Check result</Link>
          <Link href="/verify" className="hidden xl:inline text-sm hover:text-marigold">Verify</Link>
          <GlobalSearch />
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <Link href="/admin/login">
            <Button size="sm" variant="primary" className="hidden sm:inline-flex">
              Log in
            </Button>
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden h-9 w-9 rounded-md glass-panel flex items-center justify-center"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M1 1L17 17M17 1L1 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            ) : (
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none"><path d="M0 1H18M0 7H18M0 13H18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-ink/10 dark:border-mist/10 px-4 sm:px-6 py-4 flex flex-col gap-4 text-sm font-body bg-mist dark:bg-ink">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="hover:text-marigold transition-colors min-h-11 flex items-center">
              {l.label}
            </Link>
          ))}
          <div className="flex flex-col gap-3 pt-2 border-t border-ink/10 dark:border-mist/10">
            <ThemeToggle />
            <Link href="/fees" onClick={() => setOpen(false)} className="hover:text-marigold min-h-11 flex items-center">Pay fees</Link>
            <Link href="/results" onClick={() => setOpen(false)} className="hover:text-marigold min-h-11 flex items-center">Check result</Link>
            <Link href="/verify" onClick={() => setOpen(false)} className="hover:text-marigold min-h-11 flex items-center">Verify a document</Link>
            <Link href="/admin/login" onClick={() => setOpen(false)} className="hover:text-marigold min-h-11 flex items-center font-medium">Log in</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
