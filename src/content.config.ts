import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { docsLoader, i18nLoader } from "@astrojs/starlight/loaders";
import { docsSchema, i18nSchema } from "@astrojs/starlight/schema";

export const collections = {
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
  blog: defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
    schema: z.object({
      title: z.string(),
      /** Shorter title for search results (60 characters with " | Optifin"). */
      seoTitle: z.string().max(50).optional(),
      description: z.string().max(170),
      published: z.coerce.date(),
      updated: z.coerce.date().optional(),
      readingMinutes: z.number().int().positive(),
      /** A slug from CATEGORIES in src/data/blog.ts. */
      category: z.enum(["profit-basics", "costs", "advertising", "pricing", "reports"]),
      /** Put this post in the large tile at the top of the blog. */
      featured: z.boolean().optional(),
      /** The picture on its cover, drawn from the post's own example (src/components/BlogCover.astro). */
      cover: z.enum(["waterfall", "split", "roas", "coverage", "tracker"]).optional(),
      /** Without a cover scene: a number from the post, shown large, with what it is. */
      figure: z.string().optional(),
      figureLabel: z.string().optional(),
    }),
  }),
};
