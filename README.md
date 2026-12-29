# Achraf Sakout · Portfolio

Personal portfolio of Achraf Sakout, Senior Full Stack Developer (Java · Spring Boot · Angular).

**Live:** [www.achrafsakout.dev](https://www.achrafsakout.dev) · French (default) and English.

- One-page home: hero, expertise, case studies, experience, testimonials, contact
- Case studies open in a modal over the home page, with a real URL, and also exist as static pages (`/fr/projects/<slug>`)
- Contact form sending through Resend, email address obfuscated in the HTML
- Lighthouse: accessibility, best practices and SEO 100; performance 99–100 on desktop

## Stack

|           |                                                                                                 |
| --------- | ----------------------------------------------------------------------------------------------- |
| Framework | [Next.js](https://nextjs.org) 16 (App Router, Cache Components, partial prerendering), React 19 |
| Language  | TypeScript                                                                                      |
| Styling   | Tailwind CSS 4 (design tokens in `src/app/[locale]/globals.css`)                                |
| i18n      | [next-intl](https://next-intl.dev) 4 (`fr` default, `en`), messages precompiled at build time   |
| Email     | [Resend](https://resend.com) (contact form, server action)                                      |
| Hosting   | Vercel (+ Vercel Web Analytics); domain and DNS at Cloudflare                                   |
| Quality   | ESLint, Prettier (with the Tailwind plugin)                                                     |

## Getting started

Requires Node.js 24 (see `.nvmrc`).

```bash
npm ci
cp .env.example .env   # optional: only needed to send messages from the contact form
npm run dev            # http://localhost:3000
```

### Scripts

| Command                | What it does                                  |
| ---------------------- | --------------------------------------------- |
| `npm run dev`          | Start the dev server on http://localhost:3000 |
| `npm run build`        | Production build                              |
| `npm run start`        | Serve the production build                    |
| `npm run lint`         | ESLint                                        |
| `npm run typecheck`    | Generate route types, then TypeScript check   |
| `npm run format`       | Format with Prettier                          |
| `npm run format:check` | Check formatting without writing              |

**Before committing:** `npm run lint && npm run typecheck && npm run format:check && npm run build`.

### Environment variables

| Variable               | Required                 | Purpose                                                                                                                                  |
| ---------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`       | To send contact messages | Resend API key. Without it the form answers "unavailable"; the rest of the site works.                                                   |
| `CONTACT_FROM_EMAIL`   | No                       | Sender, e.g. `Portfolio <contact@your-domain>`. Must be on a domain verified in Resend. Default: Resend's test sender.                   |
| `CONTACT_TO_EMAIL`     | No                       | Where messages are delivered. Default: the address shown on the site.                                                                    |
| `NEXT_PUBLIC_SITE_URL` | In production            | Public URL (no trailing slash), used for canonical links, hreflang, sitemap and share images. Inlined at build: redeploy after a change. |

Never put secrets in a `NEXT_PUBLIC_` variable: those end up in the browser code.

### Testing on a phone

Run `npm run dev`, then open `http://<your-PC-IP>:3000` on a phone on the same Wi-Fi.
Hosts other than `localhost` must be listed in `allowedDevOrigins` (`next.config.ts`, currently `192.168.1.*`), otherwise Next blocks the dev JavaScript and nothing interactive works.

## Editing the content

All text is bilingual. UI labels and structured content live in different places:

| What                                                  | Where                                                                     |
| ----------------------------------------------------- | ------------------------------------------------------------------------- |
| UI labels (buttons, section titles, form messages...) | `messages/fr.json`, `messages/en.json` (same keys in both)                |
| Name, role, tagline, hero figures, links              | `src/content/profile.ts`                                                  |
| Expertise cards                                       | `src/content/expertise.ts`                                                |
| Case studies                                          | `src/content/projects.ts` (+ optional illustration in `public/projects/`) |
| Experience timeline                                   | `src/content/experience.ts`                                               |
| Education & certifications                            | `src/content/education.ts`                                                |
| Skills                                                | `src/content/skills.ts`                                                   |
| Testimonials                                          | `src/content/testimonials.ts`                                             |

- Every content field is `Localized`: `{ fr: "...", en: "..." }`. TypeScript reports a missing language.
- **Hide an entry without deleting it:** set `hidden: true` on an education item (used for a certification that is hidden for now).
- **Case studies:** clients are named at sector level unless approved. A new slug automatically gets its page, its share image, its sitemap entry and its JSON-LD.
- **Images:** when replacing a file in `public/`, change its name (e.g. `-v2`): the optimised version of the old file stays cached otherwise.
- **Testimonials:** only people who agreed to be quoted, name only, with a short rewrite of what they said (never a copy of the original message). `project` links the testimonial to its case study. To preview new ones before consent, put them in `src/content/testimonials.local.json` (git-ignored, same shape, see `testimonials.local.example.json`): it replaces the list on your machine only.

## Project structure

```
src/
  app/
    [locale]/        pages, layout, global styles, share images, 404
    sitemap.ts, robots.ts, manifest.ts, icons
  sections/          home page sections (Hero, Expertise, Work, Experience, Testimonials, Contact)
  components/        UI (ui/), layout (header, menu, footer), seo/, motion/ (scroll reveals), ...
  content/           bilingual content data, read through getContent(locale)
  lib/               SEO helpers, share-card layout, contact action, fonts, utilities
  i18n/              next-intl routing, navigation and request config
  assets/fonts/      fonts for the share images (SIL OFL)
messages/            UI strings (fr / en)
public/              brand, icons, case-study illustrations
```

## SEO & social sharing

| Piece                                                                                          | Where                                                                   |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `buildMetadata()`: title, description, canonical, hreflang, Open Graph, Twitter, robots        | `src/lib/seo.ts`, used by every page's `generateMetadata`               |
| Share images (1200×630), per locale and per case study, prerendered at build                   | `opengraph-image.tsx` / `twitter-image.tsx`, layout in `src/lib/og.tsx` |
| `sitemap.xml` with hreflang alternates                                                         | `src/app/sitemap.ts` (pages listed in `indexablePaths`)                 |
| `robots.txt`                                                                                   | `src/app/robots.ts`                                                     |
| JSON-LD: `Person` + `WebSite` on every page, `CreativeWork` + `BreadcrumbList` on case studies | `src/components/seo/`                                                   |

No phone number or private email appears in the markup or the structured data.

## Accessibility & performance

- Skip link, landmarks, one `<h1>` per page, visible focus ring, 44 px touch targets, `prefers-reduced-motion` respected; checked with axe and keyboard navigation at 360 / 768 / 1024 / 1440 px.
- Pages are prerendered. Scroll reveals use a shared `IntersectionObserver` and CSS keyframes (no animation library), and content stays visible without JavaScript.
- Images through `next/image` (AVIF, then WebP).

## Deployment

Vercel builds every push:

- **`main` → production** (www.achrafsakout.dev); every pull request gets a preview URL.
- Environment variables are set in Vercel → Settings → Environment Variables (`RESEND_API_KEY` as a secret). Changing one does not rebuild: redeploy.
- Domain registered at Cloudflare: `@` and `www` are CNAMEs to Vercel, **DNS only** (not proxied); the bare domain redirects to `www`. Resend's DNS records (domain verification) are also at Cloudflare.

## Workflow

One branch per issue (`feat/<n>-<slug>` or `fix/<n>-<slug>`), a pull request with `Closes #<n>`, squash-merge, then `git pull` on `main`. Issues and progress: the GitHub project board.

Conventions and the SEO / accessibility / mobile checklist for every new page or section are in [`AGENTS.md`](AGENTS.md).

Never commit `References/`, `docs/`, `*.local.*` files or `.docx` / `.msg` / `.eml` files: they are git-ignored and contain private material.
