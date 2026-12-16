// Language preparation only. No screens are translated yet.
// Swahili is the default language; English is the second language.
export const locales = ["sw", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "sw";
