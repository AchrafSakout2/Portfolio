<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Project rules: Achraf Sakout portfolio

These rules apply to every change. Follow the checklist automatically for any new page, section or component.

- Stack: Next.js 16 App Router, TypeScript, Tailwind CSS 4 (tokens in `src/app/[locale]/globals.css`), next-intl (`fr` default, `en`).
- Never commit or publish `References/`, `docs/`, `*.local.ts`, `.docx/.msg/.eml` files.
- Never push directly to `main`. One branch per issue (`feat/<n>-<slug>`), a PR with `Closes #<n>`, squash-merge, then `git pull` on local `main`. Move the issue card to *In Progress* when starting.

## SEO & mobile checklist (every new page or section)

**SEO**
- [ ] Page exports `generateMetadata` using `buildMetadata({ locale, path, title, description })` from `@/lib/seo`. Never hand-write title/canonical/OG tags.
- [ ] Public page → add its path to `indexablePaths` in `src/lib/seo.ts` (sitemap + hreflang). Private/draft page → `noIndex: true`.
- [ ] Exactly one `<h1>` per page; headings in order (h1 → h2 → h3), no skipped levels.
- [ ] UI labels come from `messages/{fr,en}.json`; structured content (profile, experience, projects…) comes from `getContent(locale)` in `@/content`, with every field written in both languages (`Localized`).
- [ ] Real testimonials stay in `src/content/testimonials.local.json` (git-ignored) until consent: name only, short rewrite.
- [ ] Images use `next/image` with meaningful `alt` (or `alt=""` if decorative) and explicit `width`/`height` or `sizes`.
- [ ] Internal links use `Link` from `@/i18n/navigation` (keeps the locale).
- [ ] Structured data goes through `<JsonLd>` / `<PersonJsonLd>` from `@/components/seo`, never a raw `<script>`.
- [ ] No personal data in markup or JSON-LD (no phone, no private emails).

**Semantics & accessibility**
- [ ] Page content renders inside the layout's `<main id="main">`: use `<section aria-labelledby>`/`<article>`, never another `<main>`.
- [ ] Interactive elements are `<a>`/`<button>`, with a visible focus state (global lime ring) and an accessible name.
- [ ] Text contrast: body/small text uses `text-fg` or `text-muted-fg`; `text-muted` only for borders, icons and large text.
- [ ] Respect `prefers-reduced-motion` for any animation.

**Mobile-first & responsive**
- [ ] Write base styles for ~360px first, then add `sm:` / `md:` / `lg:` for larger screens.
- [ ] No horizontal scroll at 360px (test 360 / 768 / 1024 / 1440).
- [ ] Touch targets ≥ 44×44px (`touch-target` utility for icon-only controls).
- [ ] Use `Container` for page width; fluid type tokens (`text-display`, `text-h2`, `text-h3`) instead of fixed large sizes.
- [ ] Use `min-h-dvh`/`dvh` instead of `100vh` for full-height areas (mobile browser bars).
- [ ] Fixed/sticky elements respect safe areas (`safe-x`, `pt-safe`, `pb-safe`). `safe-x` sets horizontal padding, so never put it on the same element as `px-*`: wrap instead.
- [ ] Never disable zoom (`maximum-scale`, `user-scalable=no`).

**Before committing:** `npm run lint && npm run typecheck && npm run format:check && npm run build`.
