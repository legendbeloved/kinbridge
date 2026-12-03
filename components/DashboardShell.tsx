"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GlassSeal } from "@/components/GlassSeal";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GlobalSearch } from "@/components/GlobalSearch";
import { Avatar } from "@/components/Avatar";
import { usePreferences } from "@/lib/preferences";
import { t, type CopyKey } from "@/lib/ui-copy";
import { useToast } from "@/lib/toast-store";
import { AskDrawer, type AskDrawerProps } from "@/components/AskDrawer";

export type ShellItem = { href: string; label: CopyKey; exact?: boolean };
export type ShellGroup = { label: CopyKey; items: ShellItem[] };

type DashboardShellProps = {
  homeHref: string;
  groups: ShellGroup[];
  mobile: ShellItem[];
  roleLabel: string;
  personName: string;
  onLogout: () => void;
  headerExtra?: React.ReactNode;
  tools?: React.ReactNode;
  ask?: AskDrawerProps;
  children: React.ReactNode;
};

function isActive(pathname: string, item: ShellItem) {
  return item.exact
    ? pathname === item.href
    : pathname === item.href || pathname.startsWith(`${item.href}/`);
}

// Icon map keyed to CopyKey (label)
const NAV_ICONS: Partial<Record<CopyKey, React.ReactNode>> = {
  today: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  students: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  teachers: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  attendance: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  ),
  fees: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  notices: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  ),
  settings: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  exams: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  homework: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  calendar: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  timetable: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
    </svg>
  ),
  documents: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  ),
  broadcast: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
    </svg>
  ),
  classes: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  profile: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  results: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  messages: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
    </svg>
  ),
  analytics: (
    <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
    </svg>
  ),
};

function NavIcon({ label }: { label: CopyKey }) {
  return (
    NAV_ICONS[label] ?? (
      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 5l7 7-7 7" />
      </svg>
    )
  );
}

export function DashboardShell({
  homeHref,
  groups,
  mobile,
  roleLabel,
  personName,
  onLogout,
  headerExtra,
  tools,
  ask,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const language = usePreferences((state) => state.language);
  const textSize = usePreferences((state) => state.textSize);
  const setTextSize = usePreferences((state) => state.setTextSize);
  const cycleLanguage = usePreferences((state) => state.cycleLanguage);
  const toast = useToast();
  const [moreOpen, setMoreOpen] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [askOpen, setAskOpen] = useState(false);

  useEffect(() => {
    if (!toast.message) return;
    const timer = window.setTimeout(() => toast.dismiss(), 4000);
    return () => window.clearTimeout(timer);
  }, [toast, toast.message]);

  const current = groups.flatMap((group) => group.items).find((item) => isActive(pathname, item));

  return (
    <div className="min-h-screen flex bg-mist dark:bg-ink text-ink dark:text-mist font-body">
      {/* Skip link */}
      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* Sidebar */}
      <aside className="hidden lg:flex w-60 shrink-0 border-r border-ink/8 dark:border-mist/8 p-4 flex-col max-h-screen sticky top-0 gap-4">
        {/* Logo */}
        <Link href={homeHref} className="font-display font-semibold text-lg px-2 tracking-tight flex items-center gap-2">
          <GlassSeal size={22} glowing={false} />
          kinbridge
        </Link>

        {/* Search */}
        <div>
          <GlobalSearch />
        </div>

        {/* Tools */}
        {tools && <div className="flex items-center gap-1.5 px-1">{tools}</div>}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto space-y-5 pr-1" aria-label="Main navigation">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="section-label px-2 mb-1.5">{t(language, group.label)}</p>
              <div className="flex flex-col gap-0.5">
                {group.items.map((item) => {
                  const active = isActive(pathname, item);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`px-2 py-2 rounded-lg text-sm min-h-10 flex items-center gap-2.5 transition-all duration-150 ease-settle ${
                        active
                          ? "bg-marigold/15 text-ink dark:text-mist font-semibold border-l-[3px] border-marigold pl-[5px]"
                          : "hover:bg-ink/5 dark:hover:bg-mist/10 text-ink/70 dark:text-mist/70"
                      }`}
                    >
                      <span className={active ? "text-marigold" : "text-ink/40 dark:text-mist/40"}>
                        <NavIcon label={item.label} />
                      </span>
                      {t(language, item.label)}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-ink/8 dark:border-mist/8 pt-4 space-y-3">
          {/* User card */}
          <div className="flex items-center gap-2.5 px-1">
            <Avatar name={personName} size="sm" />
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-tight truncate">{personName}</p>
              <p className="text-xs text-ink/50 dark:text-mist/50 leading-tight">{roleLabel}</p>
            </div>
          </div>

          <ThemeToggle />

          <div className="flex gap-2 px-1">
            <button
              type="button"
              onClick={() => setTextSize(textSize === "large" ? "default" : "large")}
              className="text-xs px-2 py-1.5 rounded-md border border-ink/12 dark:border-mist/12 hover:bg-ink/5 dark:hover:bg-mist/8 transition-colors"
            >
              {t(language, "largeText")}
            </button>
            <button
              type="button"
              onClick={cycleLanguage}
              className="text-xs px-2 py-1.5 rounded-md border border-ink/12 dark:border-mist/12 hover:bg-ink/5 dark:hover:bg-mist/8 transition-colors flex items-center gap-1"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 004 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {language === "en" ? "EN" : language === "hi" ? "हि" : "ಕ"}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setConfirmLogout(true)}
            className="text-sm text-ink/50 dark:text-mist/50 hover:text-ember dark:hover:text-ember px-1 py-1 transition-colors flex items-center gap-2 min-h-9"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            {t(language, "logout")}
          </button>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-30 flex flex-wrap items-center gap-2 px-3 sm:px-5 lg:px-8 min-h-14 py-2 border-b border-ink/8 dark:border-mist/8 bg-mist/95 dark:bg-ink/95 backdrop-blur-glass">
          <Link href={homeHref} className="lg:hidden font-display font-semibold shrink-0">
            kinbridge
          </Link>
          <p className="font-display font-semibold text-base truncate min-w-0">
            {current ? t(language, current.label) : t(language, "today")}
          </p>
          <div className="ml-auto flex items-center gap-2 min-w-0">
            <div className="hidden sm:block max-w-[14rem]">{headerExtra}</div>
            <div className="lg:hidden">
              <GlobalSearch />
            </div>
            {ask && (
              <button
                type="button"
                onClick={() => setAskOpen(true)}
                className="h-9 px-3 rounded-lg bg-marigold/15 text-marigold text-sm font-semibold shrink-0 hover:bg-marigold/20 transition-colors"
              >
                <span className="sm:hidden">Ask</span>
                <span className="hidden sm:inline">{t(language, "ask")}</span>
              </button>
            )}
            <button
              type="button"
              className="lg:hidden text-xs px-2 py-1.5 rounded-md border border-ink/12 dark:border-mist/12 shrink-0"
              onClick={cycleLanguage}
            >
              {language === "en" ? "EN" : language === "hi" ? "हि" : "ಕ"}
            </button>
          </div>
          {headerExtra && <div className="sm:hidden w-full">{headerExtra}</div>}
        </header>

        <main id="main-content" className="flex-1 px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 lg:pt-8 pb-28 lg:pb-10 max-w-5xl w-full min-w-0">
          {children}
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-ink/10 dark:border-mist/10 bg-mist/95 dark:bg-ink/95 backdrop-blur-glass grid grid-cols-5 pb-[env(safe-area-inset-bottom)]" aria-label="Mobile navigation" data-tour="mobile-nav">
        {mobile.slice(0, 4).map((item) => {
          const active = isActive(pathname, item);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`min-h-14 flex flex-col items-center justify-center gap-1 text-[10px] leading-tight px-1 min-w-0 transition-colors ${
                active ? "text-marigold font-medium" : "text-ink/55 dark:text-mist/55"
              }`}
            >
              <span className={active ? "text-marigold" : "text-ink/40 dark:text-mist/40"}>
                <NavIcon label={item.label} />
              </span>
              <span className="truncate max-w-full">{t(language, item.label)}</span>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setMoreOpen(true)}
          className="min-h-14 flex flex-col items-center justify-center gap-1 text-[10px] leading-tight px-1 text-ink/55 dark:text-mist/55"
        >
          <svg className="w-4 h-4 text-ink/40 dark:text-mist/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span className="truncate max-w-full">{t(language, "more")}</span>
        </button>
      </nav>

      {/* Mobile "More" sheet */}
      {moreOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-mist dark:bg-ink overflow-y-auto p-4 sm:p-6 pb-24 animate-fade-in">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5 min-w-0">
              <Avatar name={personName} size="sm" />
              <div className="min-w-0">
                <p className="font-display font-semibold text-base leading-tight truncate">{personName}</p>
                <p className="text-xs text-ink/50 dark:text-mist/50 leading-tight">{roleLabel}</p>
              </div>
            </div>
            <button type="button" onClick={() => setMoreOpen(false)} className="h-10 px-3 rounded-md text-sm text-ink/60 dark:text-mist/60 hover:text-ink dark:hover:text-mist flex items-center gap-1 shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Close
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-3 pb-4 mb-5 border-b border-ink/10 dark:border-mist/10">
            <div className="flex-1 min-w-[160px]">
              <ThemeToggle />
            </div>
            <button
              type="button"
              onClick={() => setTextSize(textSize === "large" ? "default" : "large")}
              className="h-10 text-xs px-3 rounded-md border border-ink/15 dark:border-mist/15 hover:bg-ink/5 dark:hover:bg-mist/10 transition-colors"
            >
              {t(language, "largeText")}
            </button>
            {tools && <div className="flex items-center gap-1.5" data-tour="tools-mobile">{tools}</div>}
          </div>
          {groups.map((group) => (
            <div key={group.label} className="mb-6">
              <p className="section-label mb-2">{t(language, group.label)}</p>
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMoreOpen(false)}
                  className={`flex items-center gap-3 py-3 border-b border-ink/8 dark:border-mist/8 text-sm hover:text-marigold transition-colors ${isActive(pathname, item) ? "text-marigold font-semibold" : ""}`}
                >
                  <span className="text-ink/40 dark:text-mist/40">
                    <NavIcon label={item.label} />
                  </span>
                  {t(language, item.label)}
                </Link>
              ))}
            </div>
          ))}
          <button type="button" onClick={() => setConfirmLogout(true)} className="text-ember text-sm mt-4 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            {t(language, "logout")}
          </button>
        </div>
      )}

      {/* Logout confirm dialog */}
      {confirmLogout && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 animate-fade-in">
          <button type="button" className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={() => setConfirmLogout(false)} aria-label="Close" />
          <div className="relative glass-panel p-6 max-w-sm w-full bg-mist dark:bg-ink animate-scale-in">
            <h2 className="font-display font-semibold text-lg mb-2">Log out of Kinbridge?</h2>
            <p className="text-sm text-ink/65 dark:text-mist/65 mb-6">
              {personName}, you&apos;ll need your credentials to sign back in.
            </p>
            <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3">
              <button type="button" onClick={() => setConfirmLogout(false)} className="h-11 px-4 rounded-lg border border-ink/15 dark:border-mist/15 text-sm hover:bg-ink/5 dark:hover:bg-mist/10 transition-colors w-full sm:w-auto">
                Stay signed in
              </button>
              <button type="button" onClick={onLogout} className="h-11 px-4 rounded-lg bg-ember text-white text-sm font-semibold hover:bg-ember/90 transition-colors w-full sm:w-auto">
                {t(language, "logout")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast — bottom right */}
      {toast.message && (
        <div className="fixed bottom-24 lg:bottom-6 right-3 sm:right-6 max-w-sm w-[calc(100vw-1.5rem)] sm:w-auto z-[70] glass-panel px-4 py-3 flex items-center gap-3 bg-mist dark:bg-ink text-sm animate-slide-up">
          <span className="flex-1">{toast.message}</span>
          {toast.undo && (
            <button type="button" className="text-marigold font-semibold shrink-0" onClick={() => { toast.undo?.(); toast.dismiss(); }}>
              Undo
            </button>
          )}
          <button type="button" onClick={toast.dismiss} className="text-ink/40 dark:text-mist/40 hover:text-ink dark:hover:text-mist shrink-0" aria-label="Dismiss">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {ask && askOpen && <AskDrawer {...ask} onClose={() => setAskOpen(false)} />}
    </div>
  );
}
