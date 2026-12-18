import { notFound } from "next/navigation";

/** Always 404s, so it can't render an instant UI: opt out of instant-navigation validation. */
export const instant = false;

/** Catch unknown paths under a locale so the localized not-found page is shown. */
export default function CatchAll() {
  notFound();
}
