# Optifin website instructions

This repository is the marketing site and docs only (`optifin.app`). The Shopify
app lives in a separate repository at `../optifin` (`app.optifin.app`). Keep them
separate: everything about the site (code, docs, deployment, Jenkins job) stays in
this repository; never write site files into the app repository, and never put app
code here. The app repository is a read-only source of truth for this site.

## Keep the site in step with the app

Whenever the site is updated, first check what the released app really does, then
change the site to match. Do not describe anything the app does not do.

### After every production release of the app

The site describes what live merchants get, so it follows production, not the app's
main branch. `app-sync.json` records the app commit the site last matched, the app
commit in production and the production switches (`PUBLIC_FEATURES`).

1. Record the release: `npm run check-app -- --production <app commit>` and one
   `--switch KEY=ON` (or `=OFF`) for each switch the owner changed on the server.
2. Run `npm run check-app`. It reads the app at the production commit (plans,
   prices, plan limits, integration readiness, Shopify permissions, languages),
   compares it with `src/data/*.ts` and with every page, component and doc that
   names an integration, and lists the app changes since the last match by topic.
   It needs the app checked out at `../optifin` with its packages installed.
3. Fix every difference, then read the listed app changes for anything else a
   merchant would notice (new features, privacy, permissions, screenshots), and
   update the pages, docs and changelog below.
4. `npm run build`, then the owner checks https://dev.optifin.app.
5. When nothing differs, `npm run check-app -- --mark` records the match. Commit
   `app-sync.json` with the site change.

The check knows plans, integrations, permissions and languages; anything else is
still read by hand with the steps below. When a new kind of fact appears on the
site (for example a new LAUNCH flag), teach `scripts/check-app.mjs` to compare it.

### Reading the app by hand

1. Read the app's source of truth in `../optifin`:
   - `docs/modules/README.md`, `docs/modules/CURRENT_PRODUCT_BOUNDARIES.md` and the
     relevant module document (what each feature does and its limits);
   - `docs/modules/REMAINING_WORK.md` (what is not finished);
   - `app/utils/planCatalog.js` (plans, prices, order limits);
   - recent changes: `git -C ../optifin log --oneline -30`.
2. Compare with `src/data/site.ts` (the single source of facts: features, coming
   soon, plans, FAQ), the pages in `src/pages/` and the docs in `src/content/docs/`.
3. Update the site: move features between "live" and "Coming soon" only when the app
   ships or removes them, match prices to `planCatalog.js`, update the docs pages
   and the changelog, and refresh screenshots when the app UI changed.
4. Follow `.claude/skills/optifin-seo-and-claims/SKILL.md` for claims and SEO.
5. Tell the user which app facts the change is based on.

## Deployment

Two environments built by Jenkins job `optifin-site` on the Contabo server:
development (`https://dev.optifin.app`) and live (`https://optifin.app`, main only).
Everything is in `ops/` (see `ops/README.md`). Check changes on development first.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
