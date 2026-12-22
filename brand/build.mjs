// Builds the Optifin logo files and social cover images.
// Run from the repository root:  node brand/build.mjs
//
// Every SVG it writes is plain shapes: no fonts, no strokes, no transforms.
// Text is drawn as outlines of Hanken Grotesk (the site font), so the files
// look the same on any machine and open as editable shapes in Figma,
// Illustrator or Inkscape. PNG copies are rendered from the same SVG.
import { create } from "fontkitten";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { KERNING } from "./kerning.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FONT_FILE = path.join(HERE, "../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2");

// Brand colours (src/styles/tokens.css).
const INK = "#0b0b0b";
const WHITE = "#ffffff";
const BLUE = "#257de0";
const SOFT = "#a6a6a6";

const n = (v) => String(Math.round(v * 100) / 100);

/* ---------- Font ---------- */

// fontkitten cannot apply a weight to a WOFF2 variable font through its public
// API, so the weight is set on its internals here. If a new version breaks
// this, the outlines in the SVG files stay valid; only rebuilding is affected.
const fontBytes = fs.readFileSync(FONT_FILE);
const probe = create(fontBytes);
Object.defineProperty(probe, "CFF2", { value: {}, configurable: true });
const VariationProcessor = probe._variationProcessor.constructor;
const fonts = new Map();
function fontAt(weight) {
  if (!fonts.has(weight)) {
    const font = create(fontBytes);
    const processor = new VariationProcessor(font, [weight]);
    let ready = false;
    Object.defineProperty(font, "_variationProcessor", { get: () => (ready ? processor : null), configurable: true });
    font._transformGlyfTable();
    ready = true;
    // Move every outline point to this weight. The four extra points stand
    // for the glyph's side bearings, which the library expects at the end.
    const glyphs = font._transformedGlyphs;
    const Point = glyphs.find((g) => g.points?.length).points[0].constructor;
    glyphs.forEach((glyph, id) => {
      if (!glyph.points?.length) return;
      const points = glyph.points.slice();
      for (let i = 0; i < 4; i++) points.push(new Point(false, true, 0, 0));
      processor.transformPoints(id, points);
    });
    fonts.set(weight, font);
  }
  return fonts.get(weight);
}

/**
 * Lays out one line of text. Returns the outline as path data placed at
 * (x, y), where y is the baseline, plus where the ink starts and ends, and
 * `end`, where the next letter would start.
 * `tracking` is letter-spacing in em, as in the site's CSS.
 */
function text(str, { size, weight = 500, tracking = -0.05 }, x = 0, y = 0) {
  const font = fontAt(weight);
  const kerning = KERNING[weight] ?? new Map();
  const s = size / 1000;
  const chars = [...str];
  let pen = x;
  let d = "";
  let inkLeft = null;
  let inkRight = x;
  let inkBottom = y;
  chars.forEach((ch, i) => {
    const glyph = font.glyphForCodePoint(ch.codePointAt(0));
    const commands = glyph.path.commands;
    if (commands.length) {
      for (const { command, args } of commands) {
        const p = args.map((v, j) => n(j % 2 === 0 ? pen + v * s : y - v * s));
        if (command === "moveTo") d += `M${p[0]} ${p[1]}`;
        else if (command === "lineTo") d += `L${p[0]} ${p[1]}`;
        else if (command === "quadraticCurveTo") d += `Q${p[0]} ${p[1]} ${p[2]} ${p[3]}`;
        else if (command === "bezierCurveTo") d += `C${p[0]} ${p[1]} ${p[2]} ${p[3]} ${p[4]} ${p[5]}`;
        else if (command === "closePath") d += "Z";
      }
      const box = glyph.bbox;
      if (inkLeft === null) inkLeft = pen + box.minX * s;
      inkRight = pen + box.maxX * s;
      inkBottom = Math.max(inkBottom, y - box.minY * s);
    }
    const kern = i < chars.length - 1 ? kerning.get(ch + chars[i + 1]) ?? 0 : 0;
    pen += (glyph.advanceWidth + kern) * s + tracking * size;
  });
  return { d, inkLeft: inkLeft ?? x, inkRight, inkBottom, end: pen };
}

/** Text whose ink starts exactly at x (no side bearing). */
function textFrom(str, opts, x, y) {
  const shift = text(str, opts, 0, 0).inkLeft;
  return text(str, opts, x - shift, y);
}

/* ---------- The mark ---------- */

// The mark on a 100 by 100 grid: an open ring (centre 50,50, radius 39,
// 13 thick, round ends, open from -68 to -28 degrees) and three rising bars.
const BARS = [
  [27, 50, 12, 20],
  [44, 37, 12, 33],
  [61, 22, 12, 48],
];

function ringPath(x, y, size) {
  const k = size / 100;
  const at = (radius, degrees) => {
    const a = (degrees * Math.PI) / 180;
    return `${n(x + (50 + radius * Math.cos(a)) * k)} ${n(y + (50 + radius * Math.sin(a)) * k)}`;
  };
  const outer = n(45.5 * k);
  const inner = n(32.5 * k);
  const cap = n(6.5 * k);
  return `M${at(45.5, -28)}A${outer} ${outer} 0 1 1 ${at(45.5, -68)}A${cap} ${cap} 0 0 1 ${at(32.5, -68)}A${inner} ${inner} 0 1 0 ${at(32.5, -28)}A${cap} ${cap} 0 0 1 ${at(45.5, -28)}Z`;
}

function mark(x, y, size, fill) {
  const k = size / 100;
  const bars = BARS.map(([bx, by, bw, bh]) => `<rect x="${n(x + bx * k)}" y="${n(y + by * k)}" width="${n(bw * k)}" height="${n(bh * k)}" rx="${n(3 * k)}"/>`).join("");
  return `<g fill="${fill}"><path d="${ringPath(x, y, size)}"/>${bars}</g>`;
}

/**
 * The mark with the word "Optifin", set as in the site header: the word is
 * as tall as the mark (1em), weight 600, letter-spacing -0.04em, 0.375em gap.
 */
function lockup(x, y, height, fill) {
  // The word's line is centred on the mark: (ascent 1000 - descent 303) / 2.
  const baseline = y + height * (0.5 + 0.3485);
  const word = text("Optifin", { size: height, weight: 600, tracking: -0.04 }, x + height * 1.375, baseline);
  return {
    svg: `${mark(x, y, height, fill)}<path fill="${fill}" d="${word.d}"/>`,
    right: word.inkRight,
    bottom: Math.max(y + height, word.inkBottom),
  };
}

/* ---------- Files ---------- */

const written = [];
function svgFile(width, height, body, title) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(width)} ${n(height)}" width="${n(width)}" height="${n(height)}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;
}
async function save(file, svg, pixelWidth) {
  const target = path.join(HERE, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, svg);
  const png = target.replace(/\.svg$/, ".png");
  const natural = Number(svg.match(/ width="([\d.]+)"/)[1]);
  await sharp(Buffer.from(svg), { density: (72 * pixelWidth) / natural })
    .resize({ width: pixelWidth })
    .png({ compressionLevel: 9 })
    .toFile(png);
  const meta = await sharp(png).metadata();
  written.push(`${file.replace(/\.svg$/, "")}  .svg + .png ${meta.width}x${meta.height}  ${(fs.statSync(png).size / 1024).toFixed(0)} KB`);
}

/* ---------- Logos ---------- */

async function logos() {
  for (const [name, fill] of [["black", INK], ["white", WHITE], ["blue", BLUE]]) {
    await save(`logo/optifin-mark-${name}.svg`, svgFile(100, 100, mark(0, 0, 100, fill), "Optifin"), 1024);
    const word = lockup(0, 0, 100, fill);
    // Same 4.5 margin on every side as the mark has inside its own square.
    await save(`logo/optifin-logo-${name}.svg`, svgFile(word.right + 4.5, word.bottom + 4.5, word.svg, "Optifin"), 2400);
  }
}

/* ---------- Social images ---------- */

function glow(id, cx, cy, radius, opacity) {
  return {
    defs: `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${n(cx)}" cy="${n(cy)}" r="${n(radius)}"><stop offset="0" stop-color="${BLUE}" stop-opacity="${opacity}"/><stop offset="1" stop-color="${BLUE}" stop-opacity="0"/></radialGradient>`,
    id,
  };
}

/** Three rising bars, in the proportions of the mark, standing on the bottom edge. */
function risingBars(right, bottom, barWidth) {
  const k = barWidth / 12;
  const gap = 5 * k;
  const left = right - (3 * barWidth + 2 * gap);
  const shades = [0.22, 0.5, 1];
  return {
    left,
    centre: (left + right) / 2,
    svg: [20, 33, 48]
      .map((h, i) => {
        const height = h * k;
        // The extra radius below the edge hides the bottom corners.
        return `<rect x="${n(left + i * (barWidth + gap))}" y="${n(bottom - height)}" width="${n(barWidth)}" height="${n(height + 3 * k)}" rx="${n(3 * k)}" fill="${BLUE}" fill-opacity="${shades[i]}"/>`;
      })
      .join(""),
  };
}

/**
 * A cover: logo, headline and one small line on the left, rising bars on the
 * right, on black. `left` and `right` keep clear of each network's profile
 * picture and of the parts it crops on phones.
 */
function cover({ W, H, left, right, lines, size, logo, small, barWidth, title }) {
  const bars = risingBars(right, H, barWidth);
  const light = glow("glow", bars.centre, H * 1.05, Math.max(H * 0.95, barWidth * 6), 0.42);

  // Heights of the stack, to centre it.
  const lineStep = size * 0.98;
  const gapLogo = size * 0.5;
  const gapSmall = size * 0.42;
  const cap = 0.697;
  const stack = logo + gapLogo + size * cap + lineStep * (lines.length - 1) + gapSmall + small * cap;
  let y = (H - stack) / 2;

  const mark = lockup(left, y, logo, WHITE);
  y += logo + gapLogo + size * cap;
  const head = lines
    .map((line, i) => {
      const baseline = y + i * lineStep;
      // A line is a list of [words, colour] parts, set one after the other
      // with a space between them.
      const opts = { size, weight: 500, tracking: -0.055 };
      let pen = left - text(line[0][0], opts, 0, 0).inkLeft;
      return line
        .map(([words, fill]) => {
          const part = text(words, opts, pen, baseline);
          pen = text(words + " ", opts, pen, baseline).end;
          return `<path fill="${fill}" d="${part.d}"/>`;
        })
        .join("");
    })
    .join("");
  y += lineStep * (lines.length - 1) + gapSmall + small * cap;
  const line = textFrom("Profit analytics for Shopify  ·  optifin.app", { size: small, weight: 500, tracking: -0.01 }, left, y);

  const body =
    `<defs>${light.defs}</defs>` +
    `<rect width="${W}" height="${H}" fill="${INK}"/>` +
    `<rect width="${W}" height="${H}" fill="url(#${light.id})"/>` +
    bars.svg +
    mark.svg +
    head +
    `<path fill="${SOFT}" d="${line.d}"/>`;
  return svgFile(W, H, body, title);
}

async function social() {
  // Profile picture, for every network (shown as a circle or a rounded square).
  const light = glow("glow", 600, 1380, 900, 0.5);
  await save(
    "social/profile.svg",
    svgFile(1200, 1200, `<defs>${light.defs}</defs><rect width="1200" height="1200" fill="${INK}"/><rect width="1200" height="1200" fill="url(#glow)"/>${mark(290, 290, 620, WHITE)}`, "Optifin"),
    1200,
  );

  const two = [[["Your true profit", WHITE]], [["on every order", BLUE]]];
  const one = [[["Your true profit", WHITE], ["on every order", BLUE]]];
  const title = "Optifin: your true profit on every order. Profit analytics for Shopify.";

  // Share image (Open Graph), 1200 x 630: the cover layout. Also copied to
  // public/og-image.png, the image shown when a page is shared.
  await save("social/og-image.svg", cover({ W: 1200, H: 630, left: 80, right: 1120, lines: two, size: 96, logo: 44, small: 26, barWidth: 104, title }), 1200);
  fs.copyFileSync(path.join(HERE, "social/og-image.png"), path.join(HERE, "../public/og-image.png"));

  // Facebook Page cover. Phones cut about 180 px off each side of this
  // canvas and computers about 48 px off the top and bottom.
  await save("social/facebook-cover.svg", cover({ W: 1640, H: 720, left: 236, right: 1404, lines: two, size: 104, logo: 46, small: 27, barWidth: 104, title }), 1640);

  // X (Twitter) header. The profile picture covers the bottom left.
  await save("social/x-header.svg", cover({ W: 1500, H: 500, left: 420, right: 1400, lines: two, size: 78, logo: 36, small: 21, barWidth: 84, title }), 1500);

  // LinkedIn company page cover (6:1). The logo covers the bottom left.
  await save("social/linkedin-company-cover.svg", cover({ W: 4200, H: 700, left: 800, right: 3900, lines: one, size: 176, logo: 84, small: 50, barWidth: 132, title }), 4200);

  // LinkedIn personal profile banner (4:1). The photo covers the bottom left.
  await save("social/linkedin-personal-banner.svg", cover({ W: 1584, H: 396, left: 430, right: 1500, lines: two, size: 64, logo: 30, small: 18, barWidth: 70, title }), 1584);
}

/* ---------- Shopify App Store icon ---------- */

// 1200 x 1200, square corners (Shopify rounds them), no text, the mark kept
// well inside the edges so it stays clear of the rounding at small sizes.
async function appIcon() {
  const S = 1200;
  const size = 660;
  const at = (S - size) / 2;
  // Black, as the social images: a soft blue light rises from below the mark.
  const black = glow("glow", 600, 1320, 860, 0.55);
  await save(
    "app-store/optifin-app-icon-black.svg",
    svgFile(S, S, `<defs>${black.defs}</defs><rect width="${S}" height="${S}" fill="${INK}"/><rect width="${S}" height="${S}" fill="url(#glow)"/>${mark(at, at, size, WHITE)}`, "Optifin"),
    S,
  );
  // Blue: the brand blue, a little lighter at the top left.
  const shade = `<linearGradient id="shade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${S}" y2="${S}"><stop offset="0" stop-color="#3d8eea"/><stop offset="1" stop-color="#1c6cc9"/></linearGradient>`;
  await save(
    "app-store/optifin-app-icon-blue.svg",
    svgFile(S, S, `<defs>${shade}</defs><rect width="${S}" height="${S}" fill="url(#shade)"/>${mark(at, at, size, WHITE)}`, "Optifin"),
    S,
  );
}

await logos();
await social();
await appIcon();
console.log(written.join("\n"));
