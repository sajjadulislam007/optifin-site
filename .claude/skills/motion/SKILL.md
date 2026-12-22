---
name: motion
description: Motion rules for the Optifin website (Apple-style, no animation library): reveals, the black fade, home scenes, app-screen mock-ups, performance budget. Use whenever adding or changing an animation. GSAP and Lenis were removed on 2026-12-01; do not add them back.
---

# Motion on optifin-site

Direction (owner decision 2026-12-01): an Apple.com-like experience that stays
fast. The canvas scenes, particle headlines, intro loader, smooth-scroll
hijacking (Lenis) and GSAP were removed because they slowed the site. They are
in git history (branch `site-redesign-ux-ui`) if ever needed.

Redesign (2026-12-21, `plan/12-redesign-2026-12.md`): the theme from
the redesign prototype (removed 2026-12-23, in git history) now runs the whole site. Same rules: no libraries, CSS
first, JavaScript only to set a class or a variable.

## Budget
- Home page: at most about 20 KB of JavaScript before compression (today
  16 KB: `scripts/home.ts` with its scenes, `screens.ts`, header, ink,
  motion). Other marketing pages: under 10 KB (today 6 to 7 KB).
- No animation libraries, no `<canvas>`, no per-frame loops while nothing
  moves; scroll handlers are throttled with `requestAnimationFrame`.
- Fonts: Hanken Grotesk variable (self-hosted, `@fontsource-variable`) for
  the site; Inter only inside `.ui` app-screen mock-ups.
- Animate only `transform`, `opacity` and the colour variables below.

## Opening animation
- `src/components/Intro.astro` (owner choice 2026-12-23, option C): the logo
  pops in and "Optifin" rises letter by letter. First page of a visit only
  (sessionStorage), skipped with reduce motion and without JavaScript; leaves
  on load after 1.15 s at the least and 1.6 s at the most. Hero `.enter`
  animations wait for it (`html.intro`).

## The toolkit
- `data-reveal` / `data-reveal-group` / `.enter`: `src/scripts/motion/scroll.ts`
  and `src/styles/motion.css` (fade and rise once; CSS-only hero entrance).
- `data-dk` on a section: the page fades to black while it is on screen.
  `src/scripts/ink.ts` adds `.ink` to `<html>`; `@property` colour variables
  (`--bg`, `--fg`, `--soft`, `--tile`, `--rule`) make the change a transition.
  The footer and the closing "Know what you keep" section use it.
- Home scenes (`src/scripts/home.ts`): hero line, dashboard zoom, compare,
  cost steps, screen tabs, stores, simulator, integrations hub, calculators.
- App-screen mock-ups (`src/components/screens/*.astro`) share
  `src/scripts/screens.ts` (switches, charts, goal slider, checklist) on the
  home page and the feature pages.
- Header mega menus and the phone menu: `src/scripts/header.ts`.

## Accessibility
- Reduced motion: everything visible at once, nothing linked to scroll, no
  autoplay (scroll.ts and each component check it).
- Content readable without JavaScript: elements are hidden for their entrance
  only under `html.js`.
- Tabs and galleries are keyboard reachable (buttons, arrow keys on tabs).
