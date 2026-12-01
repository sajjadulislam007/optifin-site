# Optifin website

Marketing site, feature pages, guides, free tools and documentation for
Optifin (`https://www.optifin.app`). Built with **Astro 7** and **Starlight**
(docs under `/docs`). Motion is plain CSS plus one small scroll script (no
animation library). Deployed to the Contabo server by Jenkins (`ops/`).

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (Node 22.23+ / 24) |
| `npm run dev` | Local dev server at http://localhost:4321 |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the built site locally |

## Structure

```
plan/                     Planning docs (brand, sitemap, SEO, screenshots...)
.claude/skills/           Project-only skills: astro, motion, starlight, SEO/claims
public/                   favicon, apple-touch-icon.png, og-image.png, robots.txt, _headers
src/data/site.ts          Single source of facts: features, coming soon, plans, FAQ
src/pages/                Marketing pages (home, features, pricing, tools, legal...)
src/content/docs/docs/    Documentation (Starlight) served at /docs
src/content/guides/       SEO guides served at /guides
src/components/           Header, Footer, Screen (screenshots), Icon, PageHero...
src/scripts/motion/       scroll.ts: reveals and scroll-linked effects (reduced-motion aware)
src/styles/               tokens.css (brand), global.css, motion.css, starlight.css
src/assets/screens/       App screenshots (synthetic demo data, 2x)
src/assets/brand/         Logo and icon (from the Optifin logo)
```

## Rules

- Only claim what the released V1 app does; everything else is "Coming soon"
  (`src/data/site.ts`). Prices must match the App Store listing.
- Screenshots come from the synthetic demo store and carry "Shown with sample
  data".
- See `.claude/skills/*/SKILL.md` for Astro 7, motion, Starlight and SEO rules.
- Keep marketing pages under 10 KB of JavaScript; no animation libraries or
  `<canvas>` (see `.claude/skills/motion/SKILL.md`).

## Deploy (Contabo, Jenkins)

Two environments on the Contabo server, built by the Jenkins job `optifin-site`:
development (`https://dev.optifin.app`) and live (`https://www.optifin.app`,
main only). Everything is in `ops/`; see `ops/README.md`.

## Before launch

- Confirm the App Store URL in `src/data/site.ts` (`appStoreUrl`).
- Have the privacy policy and terms reviewed (they are drafts based on the
  app's documented data handling).
- Verify prices against the final App Store listing.
- Submit `https://www.optifin.app/sitemap-index.xml` in Google Search Console.
