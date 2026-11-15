import NextIntl from "next-intl/config";

export default NextIntl({
  // Supported locales
  locales: ["en", "hi", "kn"],

  // Default locale
  defaultLocale: "en",

  // File conventions
  // We'll use the existing ui-copy.ts pattern but also integrate with next-intl
  // Message files will be in locales/ folder
});