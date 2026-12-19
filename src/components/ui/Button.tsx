import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[color,background-color,border-color,scale] duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover",
  outline: "border border-muted text-fg hover:border-accent hover:text-accent",
  ghost: "text-fg hover:text-accent",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

type StyleProps = { variant?: Variant; size?: Size; className?: string };

export function buttonClasses({ variant = "primary", size = "md", className }: StyleProps = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonAsButton = StyleProps & ComponentPropsWithoutRef<"button"> & { href?: undefined };
type ButtonAsLink = StyleProps & ComponentPropsWithoutRef<typeof Link> & { href: string };

/** Renders a `<Link>` when `href` is given, otherwise a `<button>`. */
export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant, size, className, ...rest } = props;
  const classes = buttonClasses({ variant, size, className });

  if (rest.href !== undefined) {
    return <Link {...(rest as ComponentPropsWithoutRef<typeof Link>)} className={classes} />;
  }
  const { type = "button", ...buttonProps } = rest as ComponentPropsWithoutRef<"button">;
  return <button type={type} {...buttonProps} className={classes} />;
}
