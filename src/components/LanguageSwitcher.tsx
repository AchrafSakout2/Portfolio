"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";

import { useRouter } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

/** FR / EN toggle. Keeps the current page and section (#hash) when switching. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("LanguageSwitcher");
  const locale = useLocale();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    if (next === locale) return;
    // Read the URL on click rather than with usePathname(): a hook would make the shared header
    // depend on URL data, which blocks instant navigation to dynamic routes (/projects/[slug]).
    const { pathname, hash } = window.location;
    const path = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), "") || "/";
    startTransition(() => {
      router.replace(`${path}${hash}`, { locale: next, scroll: false });
    });
  }

  return (
    <div
      role="group"
      aria-label={t("label")}
      className={cn(
        "flex items-center rounded-full border border-border p-1 font-mono text-xs",
        isPending && "opacity-60",
        className,
      )}
    >
      {routing.locales.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            lang={l}
            onClick={() => switchTo(l)}
            aria-pressed={active}
            className={cn(
              "touch-target rounded-full px-3 py-1 uppercase transition-colors duration-200",
              active ? "bg-accent text-on-accent" : "text-muted-fg hover:text-accent",
            )}
          >
            {/* Accessible name starts with the visible "FR"/"EN" (WCAG 2.5.3 label in name) */}
            {l}
            <span className="sr-only"> ({t(l)})</span>
          </button>
        );
      })}
    </div>
  );
}
