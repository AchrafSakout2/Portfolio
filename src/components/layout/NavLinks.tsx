"use client";

import { useTranslations } from "next-intl";
import { useMemo } from "react";

import { useActiveSection } from "@/hooks/useActiveSection";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { type SectionId, sectionHref, sections } from "@/lib/nav";

type NavLinksProps = {
  variant: "desktop" | "mobile";
  /** Called after a link is clicked (used to close the mobile menu). */
  onNavigate?: () => void;
  /** Sections not rendered on the page (e.g. testimonials when the list is empty). */
  hiddenSections?: readonly SectionId[];
  className?: string;
};

/** `// section` links. The section in view is highlighted (aria-current="location"). */
export function NavLinks({ variant, onNavigate, hiddenSections, className }: NavLinksProps) {
  const t = useTranslations("Nav");
  const shown = useMemo(
    () => sections.filter((id) => !hiddenSections?.includes(id)),
    [hiddenSections],
  );
  const active = useActiveSection(shown);

  return (
    <ul
      className={cn(
        variant === "desktop" ? "flex items-center gap-1" : "flex flex-col gap-2",
        className,
      )}
    >
      {shown.map((id, index) => {
        const isActive = active === id;
        return (
          <li key={id}>
            <Link
              href={sectionHref(id)}
              onClick={onNavigate}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "group font-mono transition-colors duration-200",
                variant === "desktop"
                  ? "inline-flex touch-target items-center rounded-full px-3 text-sm whitespace-nowrap"
                  : "flex items-baseline gap-4 py-2 text-3xl",
                isActive ? "text-accent" : "text-fg hover:text-accent",
              )}
            >
              {variant === "mobile" && (
                <span className="w-8 text-sm text-muted-fg">
                  {String(index + 1).padStart(2, "0")}
                </span>
              )}
              <span>
                <span
                  className={cn(isActive ? "text-accent" : "text-muted group-hover:text-accent")}
                >
                  {"// "}
                </span>
                {t(id)}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
