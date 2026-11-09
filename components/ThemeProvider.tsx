"use client";

import { useEffect } from "react";
import { applyThemeClass, resolveEffectiveTheme, useThemeStore } from "@/lib/theme-store";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const apply = () => {
      const { theme, effectiveTheme } = useThemeStore.getState();
      const next = resolveEffectiveTheme(theme);
      if (next !== effectiveTheme) {
        useThemeStore.setState({ effectiveTheme: next });
      }
      applyThemeClass(next);
    };

    apply();
    const unsubscribe = useThemeStore.subscribe(apply);
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", apply);

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key.toLowerCase() === "d") {
        event.preventDefault();
        useThemeStore.getState().toggleTheme();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      unsubscribe();
      media.removeEventListener("change", apply);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return <>{children}</>;
}
