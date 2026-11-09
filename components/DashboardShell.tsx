"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GlassSeal } from "@/components/GlassSeal";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GlobalSearch } from "@/components/GlobalSearch";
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
  return item.exact ? pathname === item.href : pathname === item.href || pathname.startsWith(`${item.href}/`);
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
      <aside className="hidden lg:flex w-64 shrink-0 border-r border-ink/10 dark:border-mist/10 p-5 flex-col max-h-screen sticky top-0">
        <Link href={homeHref} className="font-display font-medium text-lg mb-4 px-1">
          kinbridge
        </Link>
        <div className="mb-4">
          <GlobalSearch />
        </div>
        {tools && <div className="mb-4 flex items-center gap-1">{tools}</div>}
        <nav className="flex-1 overflow-y-auto pr-1 space-y-5">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="px-3 mb-1 text-[11px] uppercase tracking-wide text-ink/40 dark:text-mist/40">
                {t(language, group.label)}
              </p>
              <div className="flex flex-col gap-0.5">
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 rounded-md text-sm min-h-11 flex items-center ${
                      isActive(pathname, item)
                        ? "bg-marigold/15 text-marigold font-medium"
                        : "hover:bg-ink/5 dark:hover:bg-mist/10"
                    }`}
                  >
                    {t(language, item.label)}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="border-t border-ink/10 dark:border-mist/10 pt-4 mt-4">
          <div className="flex items-center gap-2 px-1 mb-3">
            <GlassSeal size={28} glowing={false} />
            <div>
              <p className="text-sm font-medium leading-tight">{personName}</p>
              <p className="text-xs text-ink/50 dark:text-mist/50 leading-tight">{roleLabel}</p>
            </div>
          </div>
          <div className="mb-3">
            <ThemeToggle />
          </div>
          <div className="flex gap-2 mb-3 px-1">
            <button
              type="button"
              onClick={() => setTextSize(textSize === "large" ? "default" : "large")}
              className="text-xs px-2 py-1 rounded-md border border-ink/15 dark:border-mist/15"
            >
              {t(language, "largeText")}
            </button>
            <button
              type="button"
              onClick={cycleLanguage}
              className="text-xs px-2 py-1 rounded-md border border-ink/15 dark:border-mist/15"
            >
              {t(language, "language")}
            </button>
          </div>
          <button
            type="button"
            onClick={() => setConfirmLogout(true)}
            className="text-sm text-ink/60 dark:text-mist/60 hover:text-ember px-1 min-h-11"
          >
            {t(language, "logout")}
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 flex flex-wrap items-center gap-2 px-3 sm:px-4 lg:px-8 min-h-14 py-2 border-b border-ink/10 dark:border-mist/10 bg-mist/90 dark:bg-ink/90 backdrop-blur-glass">
          <Link href={homeHref} className="lg:hidden font-display font-medium shrink-0">
            kinbridge
          </Link>
          <p className="font-display font-medium truncate min-w-0">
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
                className="h-9 px-2.5 sm:px-3 rounded-md bg-marigold/15 text-marigold text-sm font-medium shrink-0"
              >
                <span className="sm:hidden">Ask</span>
                <span className="hidden sm:inline">{t(language, "ask")}</span>
              </button>
            )}
            <button
              type="button"
              className="lg:hidden text-xs px-2 py-1 rounded-md border border-ink/15 dark:border-mist/15 shrink-0"
              onClick={cycleLanguage}
            >
              {language === "en" ? "EN" : language === "hi" ? "हि" : "ಕ"}
            </button>
          </div>
          {headerExtra && <div className="sm:hidden w-full">{headerExtra}</div>}
        </header>
        <main className="flex-1 p-3 sm:p-4 lg:p-8 pb-28 lg:pb-8 max-w-5xl w-full min-w-0">{children}</main>
      </div>

      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-ink/10 dark:border-mist/10 bg-mist/95 dark:bg-ink/95 backdrop-blur-glass grid grid-cols-5 pb-[env(safe-area-inset-bottom)]">
        {mobile.slice(0, 4).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`min-h-14 flex items-center justify-center text-[11px] sm:text-xs leading-tight px-0.5 text-center break-words ${
              isActive(pathname, item) ? "text-marigold font-medium" : "text-ink/70 dark:text-mist/70"
            }`}
          >
            {t(language, item.label)}
          </Link>
        ))}
        <button
          type="button"
          onClick={() => setMoreOpen(true)}
          className="min-h-14 text-xs text-ink/70 dark:text-mist/70"
        >
          {t(language, "more")}
        </button>
      </nav>

      {moreOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-mist dark:bg-ink overflow-y-auto p-5 pb-24">
          <div className="flex items-center justify-between mb-6">
            <p className="font-display text-lg">{t(language, "more")}</p>
            <button type="button" onClick={() => setMoreOpen(false)} className="text-sm underline">
              Close
            </button>
          </div>
          {groups.map((group) => (
            <div key={group.label} className="mb-6">
              <p className="text-xs uppercase tracking-wide text-ink/40 dark:text-mist/40 mb-2">
                {t(language, group.label)}
              </p>
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMoreOpen(false)}
                  className="block py-3 border-b border-ink/10 dark:border-mist/10 text-sm"
                >
                  {t(language, item.label)}
                </Link>
              ))}
            </div>
          ))}
          <button type="button" onClick={() => setConfirmLogout(true)} className="text-ember text-sm mt-4">
            {t(language, "logout")}
          </button>
        </div>
      )}

      {confirmLogout && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <button type="button" className="absolute inset-0 bg-ink/50" onClick={() => setConfirmLogout(false)} aria-label="Close" />
          <div className="relative glass-panel p-6 max-w-sm w-full bg-mist dark:bg-ink">
            <h2 className="font-display text-lg mb-2">Log out of Kinbridge?</h2>
            <p className="text-sm text-ink/70 dark:text-mist/70 mb-5">
              {personName}, you will need your email and password to come back.
            </p>
            <div className="flex gap-3">
              <button type="button" onClick={() => setConfirmLogout(false)} className="h-11 px-4 rounded-md border border-ink/20 dark:border-mist/20 text-sm">
                Stay signed in
              </button>
              <button
                type="button"
                onClick={onLogout}
                className="h-11 px-4 rounded-md bg-ember text-white text-sm"
              >
                {t(language, "logout")}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast.message && (
        <div className="fixed bottom-24 lg:bottom-6 left-3 right-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:max-w-lg z-[70] glass-panel px-4 py-3 flex flex-wrap items-center gap-3 bg-mist dark:bg-ink text-sm">
          <span>{toast.message}</span>
          {toast.undo && (
            <button type="button" className="text-marigold font-medium" onClick={() => { toast.undo?.(); toast.dismiss(); }}>
              Undo
            </button>
          )}
        </div>
      )}

      {ask && askOpen && <AskDrawer {...ask} onClose={() => setAskOpen(false)} />}
    </div>
  );
}
