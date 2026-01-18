export const routing = {
  locales: ["en", "zh"] as const,
  defaultLocale: "zh" as const,
  localePrefix: "as-needed" as const,
};

export type Locale = (typeof routing.locales)[number];
export type LocaleType = typeof routing.defaultLocale;
