"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

interface Shortcut {
  key: string;
  description: string;
  category: string;
}

const shortcuts: Shortcut[] = [
  { key: "Ctrl+K", description: "Open global search", category: "Navigation" },
  { key: "Ctrl+Shift+D", description: "Toggle dark mode", category: "Appearance" },
  { key: "Ctrl+/", description: "Show keyboard shortcuts", category: "Help" },
  { key: "Esc", description: "Close modal/dropdown", category: "General" },
  { key: "Ctrl+B", description: "Navigate to dashboard", category: "Navigation" },
  { key: "Ctrl+S", description: "Save current form", category: "Actions" },
  { key: "Ctrl+N", description: "Create new item", category: "Actions" },
];

function dashboardHome(pathname: string): string | null {
  if (pathname.startsWith("/super-admin")) return "/super-admin";
  if (pathname.startsWith("/admin")) return "/admin";
  if (pathname.startsWith("/teacher")) return "/teacher";
  if (pathname.startsWith("/student")) return "/student";
  if (pathname.startsWith("/parent")) return "/parent";
  return null;
}

function createTarget(pathname: string): string | null {
  if (pathname.startsWith("/admin")) return "/admin/students/new";
  if (pathname.startsWith("/teacher")) return "/teacher/homework";
  if (pathname.startsWith("/super-admin")) return "/super-admin/schools";
  return null;
}

function ShortcutDialog({ onClose }: { onClose: () => void }) {
  const categories = Array.from(new Set(shortcuts.map((s) => s.category)));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-mist dark:bg-ink rounded-lg shadow-glass border border-ink/10 dark:border-mist/10 overflow-hidden">
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-ink/10 dark:border-mist/10">
          <h2 className="text-lg font-display font-medium">Keyboard Shortcuts</h2>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-ink/5 dark:hover:bg-mist/10 transition-colors"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-4 sm:p-6 max-h-[calc(100vh-160px)] overflow-y-auto">
          {categories.map((category) => (
            <div key={category} className="mb-6 last:mb-0">
              <h3 className="text-sm font-medium text-ink/60 dark:text-mist/60 mb-3">{category}</h3>
              <div className="space-y-2">
                {shortcuts
                  .filter((s) => s.category === category)
                  .map((shortcut) => (
                    <div key={shortcut.key} className="flex items-center justify-between gap-3">
                      <span className="text-sm text-ink dark:text-mist">{shortcut.description}</span>
                      <kbd className="shrink-0 text-xs bg-ink/10 dark:bg-mist/10 px-2 py-1 rounded font-mono">
                        {shortcut.key}
                      </kbd>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
        <div className="px-6 py-3 border-t border-ink/10 dark:border-mist/10 text-xs text-ink/50 dark:text-mist/50 text-center">
          Press <kbd className="bg-ink/10 dark:bg-mist/10 px-1 rounded">ESC</kbd> to close
        </div>
      </div>
    </div>
  );
}

export function KeyboardShortcutsButton() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const mod = e.ctrlKey;
      if (mod && e.key === "/") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        return;
      }
      if (e.key === "Escape") {
        setIsOpen(false);
        return;
      }
      if (!mod || e.shiftKey || e.altKey) return;

      const key = e.key.toLowerCase();
      if (key === "b") {
        const home = dashboardHome(pathname);
        if (!home) return;
        e.preventDefault();
        router.push(home);
      } else if (key === "n") {
        const target = createTarget(pathname);
        if (!target) return;
        e.preventDefault();
        router.push(target);
      } else if (key === "s") {
        const form = document.querySelector("main form");
        if (!(form instanceof HTMLFormElement)) return;
        e.preventDefault();
        form.requestSubmit();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [pathname, router]);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="h-10 w-10 shrink-0 inline-flex items-center justify-center rounded-md hover:bg-ink/5 dark:hover:bg-mist/10 transition-colors text-ink/60 dark:text-mist/60"
        title="Keyboard shortcuts (⌘/)"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      </button>
      {isOpen && <ShortcutDialog onClose={() => setIsOpen(false)} />}
    </>
  );
}
