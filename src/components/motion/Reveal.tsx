"use client";

import { createElement, type ReactNode, useEffect, useRef } from "react";

type Tag = "div" | "header" | "article" | "figure" | "ul" | "ol" | "li";

type RevealProps = {
  as?: Tag;
  className?: string;
  children: ReactNode;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
};

/**
 * One observer for the whole page. An element is revealed once, when it enters the viewport
 * (minus the bottom 10%), then forgotten. `rootMargin` rather than a ratio threshold, so very tall
 * elements are revealed too.
 */
let observer: IntersectionObserver | null = null;
function observe(el: Element) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-revealed", "");
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  observer.observe(el);
  return () => observer?.unobserve(el);
}

function useReveal() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (ref.current) return observe(ref.current);
  }, []);
  return ref;
}

/**
 * Fades + rises its content when it scrolls into view (CSS animation `reveal` in globals.css,
 * opacity and transform only: no layout shift). Replaces Motion, which cost ~40 KB gzip.
 * `data-reveal` also lets the <noscript> rule in the layout show everything without JavaScript.
 */
export function Reveal({ as = "div", children, ...props }: RevealProps) {
  const ref = useReveal();
  return createElement(as, { ref, "data-reveal": "", ...props }, children);
}

/** Parent of `StaggerItem`s: children appear one after another (80 ms apart, see globals.css). */
export function Stagger({ as = "div", children, ...props }: RevealProps) {
  const ref = useReveal();
  return createElement(as, { ref, "data-stagger": "", ...props }, children);
}

/** Direct child of `Stagger`. Revealed with its parent; needs no observer of its own. */
export function StaggerItem({ as = "div", children, ...props }: RevealProps) {
  return createElement(as, { "data-reveal": "", ...props }, children);
}
