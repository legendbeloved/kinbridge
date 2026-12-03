"use client";

import { useThemeStore } from "@/lib/theme-store";

const MODES = [
  {
    id: "light" as const,
    label: "Light",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 110 10A5 5 0 0112 7z" />
      </svg>
    ),
  },
  {
    id: "system" as const,
    label: "System",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: "dark" as const,
    label: "Dark",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    ),
  },
];

export function ThemeToggle() {
  const { theme, setTheme } = useThemeStore();
  const activeIndex = Math.max(0, MODES.findIndex((m) => m.id === theme));

  return (
    <div
      className="relative grid grid-cols-3 items-center rounded-lg bg-ink/5 dark:bg-mist/10 p-1 w-full sm:w-auto sm:min-w-[132px] transition-colors duration-200"
      role="group"
      aria-label="Choose theme"
    >
      {/* Sliding active pill */}
      <div
        className="absolute top-1 bottom-1 left-1 rounded-md bg-marigold dark:bg-ink shadow-sm border border-ink/10 dark:border-mist/15 transition-transform duration-200 ease-out pointer-events-none"
        style={{
          width: "calc((100% - 8px) / 3)",
          transform: `translateX(${activeIndex * 100}%)`,
        }}
      />
      {MODES.map((mode) => (
        <button
          key={mode.id}
          type="button"
          onClick={() => setTheme(mode.id)}
          title={mode.label}
          aria-pressed={theme === mode.id}
          className={`relative z-10 h-9 sm:h-8 px-2 flex items-center justify-center rounded-md transition-colors duration-150 ${
            theme === mode.id
              ? "text-ink dark:text-marigold font-medium"
              : "text-ink/50 dark:text-mist/50 hover:text-ink dark:hover:text-mist"
          }`}
        >
          {mode.icon}
          <span className="sr-only">{mode.label}</span>
        </button>
      ))}
    </div>
  );
}