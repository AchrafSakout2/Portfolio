import type { Locale } from "@/i18n/routing";

/** A value written once per locale. TypeScript fails if a locale is missing. */
export type Localized<T = string> = Record<Locale, T>;

/** Pick the value for a locale. */
export function pick<T>(value: Localized<T>, locale: Locale): T {
  return value[locale];
}

/** "2025-11" style month, used for sorting and formatting dates. */
export type YearMonth = `${number}-${number}`;

export type Link = { label: Localized; href: string };
