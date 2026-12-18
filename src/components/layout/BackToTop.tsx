"use client";

import { useTranslations } from "next-intl";

import { ArrowUpIcon } from "@/components/icons";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/cn";

/** Floating "back to top" button, shown after scrolling one screen down. */
export function BackToTop() {
  const t = useTranslations("Footer");
  const visible = useScrolled(600);

  function toTop() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    // Move focus to the top of the page for keyboard and screen-reader users
    document.getElementById("main")?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label={t("backToTop")}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={cn(
        "fixed right-5 z-30 inline-flex touch-target items-center justify-center rounded-full border border-border bg-surface text-fg shadow-lg transition-all duration-300 hover:border-accent hover:text-accent",
        "bottom-[calc(1.25rem+env(safe-area-inset-bottom))]",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUpIcon />
    </button>
  );
}
