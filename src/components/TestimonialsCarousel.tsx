"use client";

import { useTranslations } from "next-intl";
import {
  type FocusEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { ChevronIcon, PauseIcon, PlayIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

export type TestimonialItem = { name: string; quote: string; placeholder?: boolean };

/** Time each testimonial stays on screen when auto-scrolling. */
const AUTOPLAY_MS = 8000;

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const getReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/**
 * Accessible testimonials carousel (WAI-ARIA APG pattern).
 * - Native horizontal scroll + scroll-snap: swipe on touch, keyboard arrows, buttons and dots.
 * - Auto-advances, paused on hover, on keyboard focus, off screen, with prefers-reduced-motion,
 *   when the visitor presses pause, and when they arrive on a specific #testimonial-n anchor
 *   (that card is scrolled to the start).
 * - Only the track scrolls (never the page), so auto-advance doesn't move the viewport.
 */
export function TestimonialsCarousel({ items }: { items: TestimonialItem[] }) {
  const t = useTranslations("Sections.testimonials");
  const regionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => true);
  /** Slide last asked for (button, dot, key, autoplay). Near the end several slides share the
   * same scroll position, so this decides which one is "active" there. */
  const target = useRef<number | null>(null);

  const count = items.length;
  const running = count > 1 && playing && !hovered && !focused && inView && !reducedMotion;

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const slide = track?.children[index] as HTMLElement | undefined;
      if (!track || !slide) return;
      target.current = index;
      setActive(index);
      track.scrollTo({ left: slide.offsetLeft, behavior: reducedMotion ? "auto" : "smooth" });
    },
    [reducedMotion],
  );

  // Active slide = the one at the start of the track (the last one once scrolled to the end)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const slides = [...track.children] as HTMLElement[];
        if (slides.length < 2) return;
        const step = slides[1].offsetLeft - slides[0].offsetLeft;
        const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
        const fromScroll = Math.round(track.scrollLeft / step);
        // At the end, keep the slide that was asked for if it is one of the visible ones
        const asked = target.current;
        setActive(atEnd && asked !== null && asked >= fromScroll ? asked : fromScroll);
      });
    };
    update();
    track.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", update);
    };
  }, []);

  // Arrived from a "Read the testimonial" link (#testimonial-n): put that card first, stop autoplay
  useEffect(() => {
    const match = /^#testimonial-(\d+)$/.exec(window.location.hash);
    const index = match ? Number(match[1]) - 1 : -1;
    if (index < 0 || index >= count) return;
    const frame = requestAnimationFrame(() => {
      setPlaying(false);
      goTo(index);
    });
    return () => cancelAnimationFrame(frame);
  }, [count, goTo]);

  // Only auto-advance while the carousel is on screen
  useEffect(() => {
    const region = regionRef.current;
    if (!region) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.4,
    });
    observer.observe(region);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      goTo((active + 1) % count);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [running, active, count, goTo]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo((active + 1) % count);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo((active - 1 + count) % count);
    }
  }

  function onBlur(e: FocusEvent<HTMLDivElement>) {
    if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
  }

  const iconButton =
    "inline-flex touch-target items-center justify-center rounded-full border border-border text-fg transition-colors hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-40";

  return (
    <div
      ref={regionRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={t("carousel")}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
    >
      {count > 1 && (
        <div className="mb-6 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing && !reducedMotion ? t("pause") : t("play")}
            disabled={reducedMotion}
            className={iconButton}
          >
            {playing && !reducedMotion ? <PauseIcon size={16} /> : <PlayIcon size={16} />}
          </button>
          <button
            type="button"
            // Wraps around instead of disabling: a disabled button would drop keyboard focus
            onClick={() => goTo((active - 1 + count) % count)}
            aria-label={t("prev")}
            className={iconButton}
          >
            <ChevronIcon direction="left" size={20} />
          </button>
          <button
            type="button"
            onClick={() => goTo((active + 1) % count)}
            aria-label={t("next")}
            className={iconButton}
          >
            <ChevronIcon size={20} />
          </button>
        </div>
      )}

      <div
        ref={trackRef}
        // Slides are role="group" (APG carousel), so the track is a div, not a list.
        // Focusable so keyboard users can scroll it; announces changes only when not auto-playing
        tabIndex={0}
        aria-live={running ? "off" : "polite"}
        className="relative flex snap-x snap-mandatory [scrollbar-width:none] gap-6 overflow-x-auto overscroll-x-contain rounded-card [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => (
          <div
            key={`${i}-${item.name}`}
            id={`testimonial-${i + 1}`}
            role="group"
            aria-roledescription={t("slide")}
            aria-label={t("slideLabel", { current: i + 1, total: count })}
            className="shrink-0 basis-full snap-start sm:basis-[85%] lg:basis-[calc(50%-0.75rem)]"
          >
            <figure
              className={cn(
                "flex h-full flex-col rounded-card border bg-surface p-6 sm:p-8",
                item.placeholder ? "border-dashed border-border" : "border-border",
                i === active && "border-accent/50",
              )}
            >
              <span aria-hidden className="font-display text-6xl leading-none text-accent">
                “
              </span>
              <blockquote
                className={cn(
                  "mt-2 flex-1 text-lg leading-relaxed text-balance sm:text-xl",
                  item.placeholder ? "text-muted-fg italic" : "text-fg",
                )}
              >
                <p>{item.quote}</p>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span
                  aria-hidden
                  className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-accent/10 font-mono text-sm font-semibold text-accent"
                >
                  {initials(item.name)}
                </span>
                <span>
                  <span className="block font-semibold">{item.name}</span>
                  {item.placeholder && (
                    <span className="block text-sm text-muted-fg">{t("placeholder")}</span>
                  )}
                </span>
              </figcaption>
            </figure>
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className="mt-6 flex justify-center gap-1">
          {items.map((item, i) => (
            <button
              key={`dot-${i}-${item.name}`}
              type="button"
              onClick={() => goTo(i)}
              aria-label={t("goTo", { n: i + 1 })}
              aria-current={i === active ? "true" : undefined}
              className="group inline-flex touch-target items-center justify-center"
            >
              <span
                className={cn(
                  "block h-2 rounded-full transition-all duration-300",
                  i === active ? "w-6 bg-accent" : "w-2 bg-muted group-hover:bg-fg",
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
