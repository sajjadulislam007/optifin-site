---
name: optifin-seo-and-claims
description: SEO and truthful-claims rules for every Optifin page, guide and docs entry (titles, descriptions, JSON-LD, keywords, App Store links, what may and may not be claimed). Use when writing or editing any page copy.
---

# SEO and claims for optifin-site

Planning source: `plan/06-seo-strategy.md` and `plan/01-brand-and-messaging.md`.

## Every page
- Unique `<title>` (<= 60 chars) and meta description (<= 155 chars) via
  `BaseLayout` props; one `<h1>`; logical heading order.
- Canonical URL from `Astro.site`; Open Graph image (default `/og-image.png`).
- JSON-LD: `Organization` + `WebSite` sitewide; `SoftwareApplication` on the
  landing and pricing pages (offers must equal the App Store prices);
  `FAQPage` where an FAQ is shown; `BreadcrumbList` on nested pages;
  `Article` on blog posts (/blog).
- Images: descriptive file names and alt text.
- Internal links: every feature page links to its docs page and one guide.
- "Install on Shopify" links go to the App Store listing with
  `?utm_source=optifin.app&utm_medium=website&utm_campaign=<page>`, never to
  a shop-domain form.

## Claims
- Only what the released app does. The switches are `LAUNCH` in
  `src/data/site.ts` (checked against `optifin` production on 2026-12-21):
  live are Google Ads (always "early access"; sign-in may need an invite, so
  offer "email us" rather than promising instant access), All stores
  (multi-store), Plus, Shopify Sidekick, the To do list with its bell, news
  and alert emails, scheduled reports. "Coming soon" (from `ROADMAP`): Meta
  Ads, TikTok Ads, payment, shipping and supplier connections, Google Sheets
  sync, custom-metric upgrades. Google Sheets is on in the app but not named
  in the App Store listing, so the site keeps it off.
- Use the app's names: "To do" (never "Action Center"), "Data health",
  "Good to know". There is no Alerts page.
- No "best", "#1", "first", "only", "most accurate", invented statistics, or
  testimonials without written permission. No AI claims about Optifin itself;
  Sidekick is Shopify's assistant, which can answer from Optifin's numbers.
- Prices (`FIXED_2027`, from 2026-12-26): Starter free (200 orders every 30 days), Growth
  $19.99 (1,000 orders), Scale $49.99 (5,000), Plus $99.99 (25,000). Yearly
  costs 10 months. No charge for extra orders. 14-day trial on the first paid
  plan. Extra stores 20% off ($19.99, $47.99, $103.99). Every plan has every
  feature; plans differ only by amounts. Re-check against
  `optifin/app/utils/planCatalog.js` and the listing before publishing.
- Privacy: say "read-only" and "each store's data kept separate". Do not add
  new claims about customer data until the protected customer data request
  is settled in the app repo.
- App screens on the marketing site are HTML mock-ups
  (`src/components/screens/`) with sample data; the footer says "App screens
  use sample data". Keep them in step with the app's real screens. Docs
  screenshots come from synthetic demo data and carry the caption
  "Shown with sample data".
- Comparison content: facts with a source link and "checked on <date>".
