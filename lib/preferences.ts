import { create } from "zustand";
import { persist } from "zustand/middleware";

export type TextSize = "default" | "large";
export type Language = "en" | "hi" | "kn";

type Preferences = {
  textSize: TextSize;
  language: Language;
  setTextSize: (size: TextSize) => void;
  setLanguage: (language: Language) => void;
  cycleLanguage: () => void;
};

const order: Language[] = ["en", "hi", "kn"];

export const usePreferences = create<Preferences>()(
  persist(
    (set, get) => ({
      textSize: "default",
      language: "en",
      setTextSize: (textSize) => set({ textSize }),
      setLanguage: (language) => set({ language }),
      cycleLanguage: () => {
        const current = order.indexOf(get().language);
        const next = order[(current + 1) % order.length] ?? "en";
        set({ language: next });
      },
    }),
    { name: "kinbridge-preferences" }
  )
);
