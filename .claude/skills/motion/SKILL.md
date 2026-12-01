---
name: motion
description: Motion rules for the Optifin website (Apple-style, no animation library): reveals, scroll-linked sections, galleries, performance budget. Use whenever adding or changing an animation. GSAP and Lenis were removed on 2026-12-01; do not add them back.
---

# Motion on optifin-site

Direction (owner decision 2026-12-01): an Apple.com-like experience that stays
fast. The canvas scenes, particle headlines, intro loader, smooth-scroll
hijacking (Lenis) and GSAP were removed because they slowed the site. They are
in git history (branch `site-redesign-ux-ui`) if ever needed.

## Budget
- Under 10 KB of JavaScript per marketing page (today: about 4 KB on the home
  page). No animation libraries, no `<canvas>`, no per-frame loops while nothing
  moves. One font family (Inter variable).
- Animate only `transform` and `opacity` (and CSS variables that drive them).
  `will-change` only on the one or two elements that scale with scroll.

## The toolkit (`src/scripts/motion/scroll.ts`, `src/styles/motion.css`)
- `data-reveal`: fade and rise once on entering the screen.
  `data-reveal-group`: its children do the same, one after another.
- `.enter` (with `style="--d:N"`): CSS-only entrance for content already on
  screen at load (heroes). No JavaScript.
- `data-scroll`: the element gets `--p` (0 to 1) while it crosses the screen.
  `data-scroll="sticky"`: `--p` runs while a tall section's sticky child is
  pinned. CSS turns `--p` into the effect (zoom, words lighting up).
- `onScrollProgress(el, fn)`: for the rare case that needs text (the ledger
  counter on the home page).
- Galleries: `HighlightsGallery.astro` (native scroll-snap, autoplay with a
  progress dot and play/pause, stops off screen, on hover/focus and under
  reduced motion).

## Patterns used (from the apple.com research, 2026-12-01)
- One idea per section; huge type (Inter 700, about -0.045em at display size).
- Product shot that opens to full width as you scroll (home `.zoom`).
- A sentence whose words light up as you read (home `.statement`).
- "Get the highlights" gallery; a tabbed viewer for one topic.
- One pinned scene per page at most (home ledger), 2-3 screen heights long.
- Dark and light sections alternate; the header follows (Header.astro DARK list).

## Accessibility
- Reduced motion: everything visible at once, nothing linked to scroll, no
  autoplay (scroll.ts and each component check it).
- Content readable without JavaScript: elements are hidden for their entrance
  only under `html.js`.
- Tabs and galleries are keyboard reachable (buttons, arrow keys on tabs).
