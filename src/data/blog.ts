// The blog, "The Margin" (2026-12-23): name, categories and small helpers.
// Posts live in src/content/blog/; the old /guides/ addresses redirect here
// (astro.config.mjs and ops/Caddyfile).
import { getCollection, type CollectionEntry } from "astro:content";

export const BLOG = {
  name: "The Margin",
  tagline: "The Optifin blog on Shopify profit",
  lead: "Plain answers on the numbers that decide whether a store makes money: costs, margins, ads and what you actually keep.",
};

export type Post = CollectionEntry<"blog">;

// Each category has an icon (src/components/Icon.astro) and a cover tone.
export const CATEGORIES = [
  { slug: "profit-basics", name: "Profit basics", icon: "coins", tone: "ink" },
  { slug: "costs", name: "Costs", icon: "box", tone: "blue" },
  { slug: "advertising", name: "Advertising", icon: "megaphone", tone: "sky" },
  { slug: "pricing", name: "Pricing", icon: "percent", tone: "ink" },
  { slug: "reports", name: "Reports", icon: "chart", tone: "blue" },
] as const;

export type Category = (typeof CATEGORIES)[number];
export const category = (slug: string): Category => CATEGORIES.find((c) => c.slug === slug) ?? CATEGORIES[0];

export const postUrl = (p: Post) => `/blog/${p.id}/`;
export const categoryUrl = (slug: string) => `/blog/?c=${slug}#posts`;

export const date = (d: Date) => d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

/** Newest first. */
export async function posts() {
  return (await getCollection("blog")).sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}
