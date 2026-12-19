"use client";

import type { Variants } from "motion/react";
import {
  article as MArticle,
  div as MDiv,
  figure as MFigure,
  header as MHeader,
  li as MLi,
  ol as MOl,
  ul as MUl,
} from "motion/react-m";
import type { ReactNode } from "react";

// Explicit map (not `import * as m`) so only these components end up in the bundle
const tags = {
  div: MDiv,
  header: MHeader,
  article: MArticle,
  figure: MFigure,
  ul: MUl,
  ol: MOl,
  li: MLi,
};
type Tag = keyof typeof tags;

type RevealProps = {
  as?: Tag;
  className?: string;
  children: ReactNode;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
};

const EASE = [0.16, 1, 0.3, 1] as const; // same curve as --ease-out-expo

/** Fade + 24px rise. Only opacity and transform: no layout shift. */
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

// Play once, when about 15% of the element is visible
const viewport = { once: true, amount: 0.15 } as const;

/**
 * Reveals its content when it scrolls into view. `data-reveal` lets the <noscript> rule in the
 * layout show everything when JavaScript is off (Motion renders the hidden state in the HTML).
 */
export function Reveal({ as = "div", children, ...props }: RevealProps) {
  const Component = tags[as] as typeof MDiv;
  return (
    <Component
      data-reveal=""
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={item}
      {...props}
    >
      {children}
    </Component>
  );
}

/** Parent of `StaggerItem`s: children appear one after another (80 ms apart). */
export function Stagger({ as = "div", children, ...props }: RevealProps) {
  const Component = tags[as] as typeof MDiv;
  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={container}
      {...props}
    >
      {children}
    </Component>
  );
}

/** Child of `Stagger`. */
export function StaggerItem({ as = "div", children, ...props }: RevealProps) {
  const Component = tags[as] as typeof MDiv;
  return (
    <Component data-reveal="" variants={item} {...props}>
      {children}
    </Component>
  );
}
