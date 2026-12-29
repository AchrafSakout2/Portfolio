"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";

import { CloseIcon, MenuIcon } from "@/components/icons";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { profile } from "@/content/profile";

import type { SectionId } from "@/lib/nav";

import { NavLinks } from "./NavLinks";

/**
 * Full-screen mobile menu built on the native <dialog> element:
 * showModal() traps focus, makes the page inert and closes on Esc.
 */
export function MobileMenu({ hiddenSections }: { hiddenSections?: readonly SectionId[] }) {
  const t = useTranslations("Nav");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => dialogRef.current?.close(), []);

  function openMenu() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  // Lock page scroll while open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  // Close on unmount AND when Next hides this page in <Activity> (e.g. after switching language
  // from inside the menu): a hidden modal dialog left open makes the whole document inert
  useEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  // Close if the viewport grows past the mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && close();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [close]);

  return (
    <>
      <button
        type="button"
        onClick={openMenu}
        aria-label={t("openMenu")}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="inline-flex touch-target items-center justify-center rounded-full text-fg hover:text-accent lg:hidden"
      >
        <MenuIcon size={24} />
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label={t("menu")}
        onClose={() => setOpen(false)}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-fg backdrop:bg-bg/80 lg:hidden"
      >
        {/* safe-x sets horizontal padding, so it can't share an element with px-5 */}
        <div className="h-full safe-x">
          <div className="flex h-full flex-col px-5 pt-safe pb-safe">
            <div className="flex h-16 items-center justify-between">
              <span className="font-mono text-sm text-muted-fg">{t("menu")}</span>
              <button
                type="button"
                onClick={close}
                aria-label={t("closeMenu")}
                className="inline-flex touch-target items-center justify-center rounded-full text-fg hover:text-accent"
              >
                <CloseIcon size={24} />
              </button>
            </div>

            <nav aria-label={t("label")} className="flex flex-1 flex-col justify-center">
              <NavLinks variant="mobile" onNavigate={close} hiddenSections={hiddenSections} />
            </nav>

            <div className="flex items-center justify-between border-t border-border py-6">
              <LanguageSwitcher />
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-muted-fg hover:text-accent"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
