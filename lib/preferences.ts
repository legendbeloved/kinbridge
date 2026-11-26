import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type TextSize = "default" | "large";
export type Language = "en" | "hi" | "kn";

type Preferences = {
  textSize: TextSize;
  language: Language;
  highContrast: boolean;
  reduceMotion: boolean;
  setTextSize: (size: TextSize) => void;
  setLanguage: (language: Language) => void;
  cycleLanguage: () => void;
  setHighContrast: (on: boolean) => void;
  setReduceMotion: (on: boolean) => void;
};

const order: Language[] = ["en", "hi", "kn"];

// Fault-tolerant: try to parse stored state, fallback to defaults on error
function loadPersistedState() {
  try {
    const stored = typeof window !== "undefined" 
      ? window.localStorage.getItem("kinbridge-preferences") 
      : null;
    if (stored) {
      const parsed = JSON.parse(stored);
      // Validate required fields exist
      if (parsed.textSize && parsed.language) {
        return parsed;
      }
    }
    return null;
  } catch (e) {
    // Corrupted state - reset to defaults
    return null;
  }
}

function saveState(state: Partial<Preferences>) {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(
        "kinbridge-preferences", 
        JSON.stringify(state)
      );
    }
  } catch (e) {
    // Ignore localStorage errors (e.g., private browsing)
  }
}

export const usePreferences = create<Preferences>()(
  persist(
    (set, get) => ({
      textSize: "default",
      language: "en",
      highContrast: false,
      reduceMotion: false,
      setHighContrast: (on) => set({ highContrast: on }),
      setReduceMotion: (on) => set({ reduceMotion: on }),
      setTextSize: (textSize) => set({ textSize }),
      setLanguage: (language) => set({ language }),
      cycleLanguage: () => {
        const current = order.indexOf(get().language);
        const next = order[(current + 1) % order.length] ?? "en";
        set({ language: next });
      },
    }),
    {
      name: "kinbridge-preferences",
      // Use custom storage handler for fault tolerance
      storage: createJSONStorage(() => ({
        getItem: (name: string) => {
          try {
            const stored = window.localStorage.getItem(name);
            return stored != null ? stored : null;
          } catch {
            return null;
          }
        },
        setItem: (name: string, value: string) => {
          try {
            window.localStorage.setItem(name, value);
          } catch {
            // Ignore
          }
        },
        removeItem: (name: string) => {
          try {
            window.localStorage.removeItem(name);
          } catch {
            // Ignore
          }
        },
      })),
      // Partialize to only persist changed values, not the entire initial state
      partialize: (state) => ({
        textSize: state.textSize,
        language: state.language,
      }),
    }
  )
);