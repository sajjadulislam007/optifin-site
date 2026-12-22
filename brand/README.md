# Optifin brand files

Made by `build.mjs` from the site's own logo, colours and font. Not part of the
website build and not deployed.

## Logo (`logo/`)

| File | What it is |
|---|---|
| `optifin-mark-*.svg` | The circle with the three bars, on a 100 by 100 grid |
| `optifin-logo-*.svg` | The circle with the word "Optifin" |

Each comes in black (`#0b0b0b`), white and blue (`#257de0`), with a PNG copy on
a transparent background (mark 1024 px, logo 2400 px wide).

## Social images (`social/`)

| File | Size | Use |
|---|---|---|
| `profile` | 1200 x 1200 | Profile picture on every network |
| `facebook-cover` | 1640 x 720 | Facebook Page cover |
| `x-header` | 1500 x 500 | X (Twitter) header |
| `linkedin-company-cover` | 4200 x 700 | LinkedIn company page cover |
| `linkedin-personal-banner` | 1584 x 396 | LinkedIn personal profile banner |
| `og-image` | 1200 x 630 | Share image for links to the site; also written to `public/og-image.png` |

Upload the PNG. The SVG of each is the editable original.

## Editing

Every SVG is plain shapes: no fonts, strokes or transforms, so it opens the
same in Figma, Illustrator or Inkscape. Text is outlines, so it cannot be
retyped there. To set new text, use Hanken Grotesk (weight 600 and letter
spacing -4% for the word "Optifin"; weight 500 and -5.5% for headlines), or
change the words in `build.mjs` and run, from the repository root:

```
node brand/build.mjs
```

`kerning.mjs` holds the font's letter-pair spacing, measured in Chrome.

## Shopify App Store icon

`app-store/optifin-app-icon-black.png` and `-blue.png`: 1200 x 1200, square
corners (Shopify rounds them itself), no text, the white mark centred at 55%
of the width so it stays clear of the rounded corners and reads at small sizes.
