import type { Language } from "@/lib/preferences";

// Locale-aware formatting, the single place these are decided.
// Dates, money and percentages follow the active language so the
// language switch changes more than the labels.
const LOCALE: Record<Language, string> = { en: "en-IN", hi: "hi-IN", kn: "kn-IN" };

export function formatCurrency(amount: number, language: Language = "en"): string {
  return new Intl.NumberFormat(LOCALE[language], {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(value: number, language: Language = "en"): string {
  return new Intl.NumberFormat(LOCALE[language]).format(value);
}

export function formatPercent(value: number, language: Language = "en"): string {
  return new Intl.NumberFormat(LOCALE[language], {
    style: "percent",
    maximumFractionDigits: 0,
  }).format(value / 100);
}

export function formatDate(input: string | Date, language: Language = "en"): string {
  const date = input instanceof Date ? input : new Date(input);
  // Demo dates are pre-formatted strings ("12 Mar 2016") — keep them verbatim
  // when they don't parse rather than printing "Invalid Date".
  if (Number.isNaN(date.getTime())) return typeof input === "string" ? input : "";
  return new Intl.DateTimeFormat(LOCALE[language], {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}
