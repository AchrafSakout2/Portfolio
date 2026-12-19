"use client";

import { useTranslations } from "next-intl";
import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";

import { CloseIcon } from "@/components/icons";
import { ProjectDetailView } from "@/components/ProjectDetailView";
import type { ProjectView } from "@/content";

/** "/fr/projects/some-slug" → "some-slug". */
function slugFromPath(pathname: string): string | null {
  return pathname.match(/^\/[a-z]{2}\/projects\/([^/?#]+)/)?.[1] ?? null;
}

type ProjectModalHostProps = {
  projects: ProjectView[];
  children: ReactNode;
};

/**
 * Opens case studies in a dialog over the home page, with a real URL.
 *
 * Links marked `data-project="<slug>"` inside `children` (and inside the dialog) are intercepted:
 * the URL becomes /[locale]/projects/<slug> through the History API (Next.js syncs its router
 * with pushState), and the content is already here, so opening is instant. Back / Esc / the close
 * button go back in history, Forward reopens, and a refresh or shared link loads the static page.
 */
export function ProjectModalHost({ projects, children }: ProjectModalHostProps) {
  const [slug, setSlug] = useState<string | null>(null);
  /** Link that opened the dialog: focus goes back to it on close (the dialog is gone by then). */
  const opener = useRef<HTMLAnchorElement | null>(null);
  const current = slug ? projects.find((p) => p.project.slug === slug) : undefined;

  // Back closes, Forward reopens: follow the URL
  useEffect(() => {
    const sync = () => {
      const next = slugFromPath(window.location.pathname);
      setSlug(next);
      if (!next) requestAnimationFrame(() => opener.current?.focus());
    };
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  function onClickCapture(e: MouseEvent<HTMLDivElement>) {
    const link = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
    if (!link) return;
    const target = link.dataset.project;

    // Any other link inside the open dialog (e.g. "Read the testimonial"): close and let it navigate
    if (!target) {
      if (slug && link.closest("dialog")) setSlug(null);
      return;
    }
    // Keep new-tab / new-window behaviour
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    e.preventDefault();
    // From one project to the next, replace: Back always returns to the page behind the dialog
    if (slug) window.history.replaceState(null, "", link.href);
    else {
      opener.current = link;
      window.history.pushState(null, "", link.href);
    }
    setSlug(target);
  }

  return (
    <div onClickCapture={onClickCapture}>
      {children}
      {current && <ProjectDialog data={current} />}
    </div>
  );
}

/** Native modal <dialog>: page behind is inert (focus stays inside), Esc closes, focus returns. */
function ProjectDialog({ data }: { data: ProjectView }) {
  const t = useTranslations("Project");
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = "project-modal-title";

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    // Also runs when Next hides the page in <Activity> after a navigation: never leave a hidden
    // modal dialog open, it would make the whole page inert
    return () => dialog.close();
  }, []);

  // Scroll back to the top when moving to the previous / next project
  useEffect(() => {
    ref.current?.scrollTo({ top: 0 });
  }, [data.project.slug]);

  const close = () => window.history.back();

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      // Esc fires "cancel": go back in history instead, the popstate listener then unmounts it
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      // A click on the backdrop targets the <dialog> itself, not its content
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="project-modal m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-1.5rem)] max-w-5xl overflow-y-auto overscroll-contain rounded-card border border-border bg-bg p-0 text-fg shadow-2xl sm:max-h-[calc(100dvh-4rem)]"
    >
      <div className="sticky top-0 z-20 flex justify-end bg-linear-to-b from-bg via-bg/80 to-transparent p-3">
        <button
          type="button"
          onClick={close}
          aria-label={t("close")}
          autoFocus
          className="inline-flex touch-target items-center justify-center rounded-full border border-border bg-surface text-fg transition-colors hover:border-accent hover:text-accent"
        >
          <CloseIcon size={20} />
        </button>
      </div>
      <div className="px-5 pb-8 sm:px-10 sm:pb-12">
        <ProjectDetailView data={data} variant="modal" titleId={titleId} />
      </div>
    </dialog>
  );
}
