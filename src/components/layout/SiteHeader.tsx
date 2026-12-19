"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Container } from "@/components/ui";
import { useScrolled } from "@/hooks/useScrolled";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { SectionId } from "@/lib/nav";

import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

/** Sticky header: transparent at the top, blurred background once scrolled. */
export function SiteHeader({ hiddenSections }: { hiddenSections?: readonly SectionId[] }) {
  const t = useTranslations();
  const scrolled = useScrolled();

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b pt-safe safe-x transition-colors duration-300",
        scrolled ? "border-border bg-bg/85 backdrop-blur-md" : "border-transparent bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label={t("Layout.homeLink")} className="flex touch-target items-center">
          <Image src="/brand/logo-mark.webp" alt="" width={38} height={32} priority />
        </Link>

        <nav aria-label={t("Nav.label")} className="hidden lg:block">
          <NavLinks variant="desktop" hiddenSections={hiddenSections} />
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden lg:flex" />
          <MobileMenu hiddenSections={hiddenSections} />
        </div>
      </Container>
    </header>
  );
}
