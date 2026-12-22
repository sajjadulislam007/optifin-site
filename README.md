# Optifin website

Marketing site, feature pages, guides, free tools and documentation for
Optifin (`https://www.optifin.app`). Built with **Astro 7** and **Starlight**
(docs under `/docs`). Motion is plain CSS plus small scripts (no animation
library). The design comes from the redesign prototype (see
`plan/12-redesign-2026-12.md`). Deployed to the Contabo server by Jenkins (`ops/`).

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
brand/                    Logo SVGs, social covers, share image (og-image) and App Store icon (node brand/build.mjs)
.claude/skills/           Project-only skills: astro, motion, starlight, SEO/claims
public/                   favicon (svg, ico), icons, og-image.png, robots.txt, _headers, brand/, logos/, llms.txt
src/data/site.ts          Single source of facts: launch switches, features, coming soon, plans, FAQ
src/data/nav.ts           Header mega menus and footer columns
src/pages/                Marketing pages (home, features, pricing, tools, legal...)
src/content/docs/docs/    Documentation (Starlight) served at /docs
src/content/guides/       SEO guides served at /guides
src/components/           Header, Footer, PageHero, PlanCards, Faq, Logo, Icon...
src/components/home/      Home page sections
src/components/screens/   App-screen mock-ups (HTML, sample data), used on home and feature pages
src/scripts/              header.ts (menus), ink.ts (black fade), home.ts (home scenes),
                          screens.ts (mock-up behaviour), motion/scroll.ts (reveals)
src/styles/               tokens.css, global.css, motion.css, home.css, screens.css,
                          pricing.css, starlight.css
src/assets/screens/       App screenshots for the docs (synthetic demo data, 2x)
src/assets/brand/         Docs logo, light and dark (single-colour mark)
```

## Rules

- Only claim what the released V1 app does; everything else is "Coming soon"
  (`src/data/site.ts`). Prices must match the App Store listing.
- App screens are mock-ups with sample data (footer: "App screens use sample
  data"). Docs screenshots come from the synthetic demo store and carry "Shown
  with sample data".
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
