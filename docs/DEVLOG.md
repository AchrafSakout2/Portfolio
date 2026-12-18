# Dev Log

Record of the work on this portfolio: what was done, what went well, what problems came up and how they were solved. A summary is added after each push.

> Public file: no personal data (phone, emails, names of people from private feedback) goes here.

## Decisions (baseline)

| Topic         | Decision                                                                 | Why                                                                                                                                               |
| ------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework     | Next.js (App Router) + TypeScript                                        | Pages are sent as finished HTML (good SEO and link previews), static export, built-in i18n routing, `next/image`/`next/font`, free Vercel hosting |
| Styling       | Tailwind CSS 4                                                           | Fast to build, design tokens as CSS variables                                                                                                     |
| Animation     | Framer Motion (planned)                                                  | Scroll reveals, respects reduced motion                                                                                                           |
| i18n          | `next-intl`, FR (default) + EN                                           | CV is French; international recruiters read EN                                                                                                    |
| Theme         | Dark: `#3D3D3D` bg · `#EBECEE` text · `#C4E326` accent · `#8A8C8F` muted | Palette from the references                                                                                                                       |
| Contact       | Email + LinkedIn only                                                    | No phone number on a public site                                                                                                                  |
| Testimonials  | Name only + short rewrite of what was said about the work                | Privacy; real text kept in a git-ignored file until consent                                                                                       |
| Hosting       | Vercel                                                                   | Deploys on push, preview deploys for PRs                                                                                                          |
| Private files | `References/` git-ignored, never committed or published                  | Contains CV and private emails                                                                                                                    |

---

## 2026-12-18 · #1 Bootstrap + brand assets

**Done**

- Planned the work as a GitHub Project with 19 issues in 4 milestones (Foundation → Layout & Sections → Polish → Launch).
- Set up Next.js 16.5 (App Router, `src/`, Turbopack), React 19, TypeScript, Tailwind 4, ESLint, Prettier (+ Tailwind class sorting).
- Folder structure: `components/`, `sections/`, `content/`, `lib/`, `messages/`, `docs/`.
- Scripts: `dev`, `build`, `lint`, `typecheck`, `format`, `format:check`.
- Logo placed: `src/app/favicon.ico`, `icon.png` (512), `apple-icon.png` (180), `public/icons/` (192/512 PNG for the web manifest), `public/brand/logo-mark.{webp,png}` (transparent mark for the header), `public/brand/logo-square.webp` (for social images).
- Added `manifest.ts` (installable web app, dark theme colour).
- Temporary placeholder home page with the logo and the palette.

**What worked well**

- Scaffolding in a temporary folder and then copying the files in avoided conflicts with the existing repo.
- Lint, type check, Prettier and the production build all passed on the first try after setup.

**Problems & solutions**

| Problem                                                                                                  | Solution                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `create-next-app` refuses to run in a folder that already has files (`References/`)                      | Scaffolded in a temporary folder, then copied the files into the repo                                                                     |
| `tsc --noEmit` failed: `Cannot find name 'LayoutProps'` (Next 16 generates route types during the build) | `typecheck` script now runs `next typegen && tsc --noEmit`                                                                                |
| CV, private emails and logo sources were in the repo folder, which is public                             | `.gitignore` covers `References/`, `*.docx`, `*.msg`, `*.eml`, `src/content/*.local.ts`; every commit is checked for these before pushing |
| Next.js app icons don't accept `.webp`                                                                   | Converted the icons to PNG                                                                                                                |
| No git identity configured                                                                               | Set a repo-local identity with the GitHub no-reply email, so no personal email appears in public history                                  |

**Next:** #2 Design system → #3 i18n → #4 Content layer.
