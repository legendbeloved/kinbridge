"use client";

import { useEffect } from "react";
import { usePreferences } from "@/lib/preferences";

export function PreferencesApplier() {
  const textSize = usePreferences((state) => state.textSize);
  const language = usePreferences((state) => state.language);

  useEffect(() => {
    document.documentElement.classList.toggle("text-large", textSize === "large");
    document.documentElement.lang = language === "hi" ? "hi" : language === "kn" ? "kn" : "en";
  }, [textSize, language]);

  return null;
}
