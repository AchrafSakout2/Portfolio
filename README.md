# Achraf Sakout · Portfolio

Personal portfolio built with **Next.js** (App Router), TypeScript and Tailwind CSS.

## Scripts

| Command             | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Start the dev server on http://localhost:3000 |
| `npm run build`     | Production build                              |
| `npm run lint`      | ESLint                                        |
| `npm run typecheck` | TypeScript check                              |
| `npm run format`    | Format with Prettier                          |

## Testing on a phone

Run `npm run dev`, then open `http://<your-PC-IP>:3000` on a phone on the same Wi-Fi.
Hosts other than `localhost` must be listed in `allowedDevOrigins` (`next.config.ts`, currently `192.168.1.*`), otherwise Next blocks the dev JavaScript and nothing interactive works.

## Structure

```
src/
  app/          routes (App Router)
  components/   reusable UI
  sections/     page sections (hero, expertise, work, ...)
  content/      editable content data
  lib/          helpers
messages/       i18n strings (fr / en)
```

## SEO foundation

| Piece                                                                                                  | Where                                                       |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| Site config + `buildMetadata()` (title, description, canonical, hreflang, Open Graph, Twitter, robots) | `src/lib/seo.ts`                                            |
| Social share image (per locale, 1200×630)                                                              | `src/app/[locale]/opengraph-image.tsx`, `twitter-image.tsx` |
| `robots.txt`                                                                                           | `src/app/robots.ts`                                         |
| `sitemap.xml` (with hreflang alternates)                                                               | `src/app/sitemap.ts`, pages listed in `indexablePaths`      |
| JSON-LD (`Person` + `WebSite`)                                                                         | `src/components/seo/`                                       |
| Semantic layout (lang, skip link, header/main/footer, viewport)                                        | `src/app/[locale]/layout.tsx`                               |

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://example.com`) in production so absolute URLs are correct. On Vercel the production URL is used automatically.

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

Roadmap: see the GitHub project and issues.
