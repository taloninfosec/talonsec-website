# TalonSec — Official Website

Research-driven cybersecurity & CTF team site. Static-first, built with Astro.

> **Status:** Phases 1–5 complete — planning, design, search/filters, QA, and deployment
> configuration. All content in `src/content/` is **demonstration data** until replaced
> with real material. Production domain is a placeholder (`talonsec.example`).

## Stack

- [Astro](https://astro.build) — static output, zero server runtime
- TypeScript (strict) · Tailwind CSS v4 · Content Collections (Zod schemas) · MDX
- Pagefind full-text search (indexed at build time, zero-backend)
- Shiki syntax highlighting · Lucide icons · self-hosted fonts
- Bilingual: English at `/`, Vietnamese at `/vi/` (articles are English by default;
  optional translations linked via the `translationKey` frontmatter field)

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Local dev server at `localhost:4321` (search unavailable) |
| `npm run build` | Production build to `dist/` + Pagefind index |
| `npm run preview` | Preview the production build locally |
| `npm run check` | TypeScript diagnostics for `.astro` files |

## Content management

Add Markdown/MDX files under `src/content/` (schema in `src/content.config.ts`):

- `writeups/en/`, `writeups/vi/` — CTF writeups
- `research/en/` — original research
- `members/` — team profiles

Translations share a `translationKey`; article pages link between locales automatically.
New content is picked up by the next build — no backend to touch.

## Architecture

- Design tokens: `src/styles/tokens.css` (colors, type, radii, motion)
- UI strings: `src/i18n/ui.ts` (`en` / `vi` dictionaries)
- Logo: `src/components/Logo.astro` — placeholder, swap when the real falcon mark arrives
- Search & filters: Pagefind + vanilla-TS islands on the archive pages (`SearchBar.astro`,
  `FilterPanel.astro`) — no frontend framework anywhere

## Deployment

Production runs on **Cloudflare Pages** connected to this repository:
push to `main` → automatic build (`npm run build`, includes the Pagefind search
index) → deploy. Pull requests get their own preview URLs.

Infrastructure/ops runbooks (VPS fallback plan, backups, monitoring) live in a
separate private repository — ask a team admin for access.

## Commands reference

See the top of this file; ops scripts are in the private ops repository.
