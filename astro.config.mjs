// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// Marketing pages live in src/pages; Starlight serves the docs under /docs
// (content in src/content/docs/docs). Starlight adds @astrojs/sitemap.
export default defineConfig({
  site: "https://www.optifin.app",
  // The guides became the blog on 2026-12-23. The server sends these as 301s
  // (ops/Caddyfile); these pages cover the dev server and any other host.
  redirects: {
    "/guides": "/blog",
    "/guides/[...id]": "/blog/[...id]",
  },
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "Optifin Docs",
      description: "Guides for Optifin, the Shopify profit analytics app.",
      logo: { light: "./src/assets/brand/icon.svg", dark: "./src/assets/brand/icon-dark.svg", alt: "" },
      favicon: "/favicon.svg",
      disable404Route: true,
      customCss: ["./src/styles/docs-fonts.css", "./src/styles/tokens.css", "./src/styles/starlight.css"],
      social: [{ icon: "email", label: "Email support", href: "mailto:support@optifin.app" }],
      head: [
        { tag: "meta", attrs: { property: "og:image", content: "https://www.optifin.app/og-image.png" } },
        { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
        { tag: "meta", attrs: { name: "twitter:image", content: "https://www.optifin.app/og-image.png" } },
        { tag: "meta", attrs: { property: "og:image:type", content: "image/png" } },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        { tag: "meta", attrs: { property: "og:image:alt", content: "Optifin: your true profit on every order. Profit analytics for Shopify." } },
        { tag: "link", attrs: { rel: "apple-touch-icon", href: "/apple-touch-icon.png" } },
        { tag: "link", attrs: { rel: "icon", href: "/favicon.ico", sizes: "32x32" } },
        { tag: "link", attrs: { rel: "icon", type: "image/png", sizes: "96x96", href: "/favicon-96x96.png" } },
        { tag: "link", attrs: { rel: "manifest", href: "/site.webmanifest" } },
      ],
      components: {
        SocialIcons: "./src/components/docs/DocsLinks.astro",
        ThemeSelect: "./src/components/docs/ThemeSelect.astro",
      },
      sidebar: [
        {
          label: "Getting started",
          items: [
            { label: "Welcome", slug: "docs" },
            { slug: "docs/getting-started/install" },
            { slug: "docs/getting-started/first-sync" },
            { slug: "docs/getting-started/add-product-costs" },
            { slug: "docs/getting-started/trusted-profit" },
            { slug: "docs/getting-started/dashboard-tour" },
          ],
        },
        { label: "Understanding your numbers", items: [{ autogenerate: { directory: "docs/numbers" } }] },
        { label: "Dashboard", items: [{ autogenerate: { directory: "docs/dashboard" } }] },
        { label: "Costs", items: [{ autogenerate: { directory: "docs/costs" } }] },
        { label: "Orders and products", items: [{ autogenerate: { directory: "docs/orders-and-products" } }] },
        { label: "Customers", items: [{ autogenerate: { directory: "docs/customers" } }] },
        { label: "Reports", items: [{ autogenerate: { directory: "docs/reports" } }] },
        { label: "Ads and marketing", items: [{ autogenerate: { directory: "docs/marketing" } }] },
        { label: "News, alerts and delivery", items: [{ autogenerate: { directory: "docs/delivery" } }] },
        { label: "Planning and simulator", items: [{ autogenerate: { directory: "docs/planning" } }] },
        { label: "To do and data health", items: [{ autogenerate: { directory: "docs/action-center" } }] },
        { label: "Account and help", items: [{ autogenerate: { directory: "docs/account" } }] },
      ],
    }),
  ],
});
