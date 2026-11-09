import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Theme = 'light' | 'dark' | 'system';

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  effectiveTheme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'system',
      setTheme: (theme) => set({ theme, effectiveTheme: resolveEffectiveTheme(theme) }),
      effectiveTheme: 'light',
      toggleTheme: () => {
        const { theme } = get();
        const nextTheme: Theme = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light';
        set({ theme: nextTheme, effectiveTheme: resolveEffectiveTheme(nextTheme) });
      },
    }),
    {
      name: 'kinbridge-theme',
      partialize: (state) => ({ theme: state.theme }),
    }
  )
);

export function resolveEffectiveTheme(theme: Theme): 'light' | 'dark' {
  if (theme === 'light' || theme === 'dark') return theme;
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function applyThemeClass(effectiveTheme: 'light' | 'dark') {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('dark', effectiveTheme === 'dark');
}
