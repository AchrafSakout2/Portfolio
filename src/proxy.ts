import createMiddleware from "next-intl/middleware";

import { routing } from "./i18n/routing";

/** Detects the visitor's language and redirects `/` to `/fr` or `/en`. */
export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals, Vercel internals and files with an extension
  matcher: "/((?!api|_next|_vercel|.*\..*).*)",
};
