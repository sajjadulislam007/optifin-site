// Header and footer menus (redesign 2026-12, from the redesign prototype). Links
// point at pages that exist; launch-gated features drop out through FEATURES.
import { FEATURES, LAUNCH, installUrl } from "./site";
import { TOOLS, toolUrl } from "./tools";
import { INTEGRATIONS, STATUS_LABEL, integrationUrl } from "./integrations";

export type Logo = { src: string; bg?: string; size?: string };
export type MenuLink = { href: string; label: string; blurb?: string; tag?: string; logo?: Logo; icon?: string };
export type MenuCol = { title: string; links: MenuLink[] };
// A highlighted card at the end of a menu (competitor research 2026-12-22:
// TrueProfit, Peel and Polar feature one item in every menu).
export type MenuCard = { tone: "dk" | "bl" | "tile"; href: string; eyebrow: string; title: string; body?: string; sign?: string; per?: string; points?: string[]; list?: MenuLink[]; cta: string; ctaHref?: string };
// more: small pill links under the main items.
export type Menu = { id: string; label: string; big?: MenuLink[]; cols: MenuCol[]; more?: MenuLink[]; four?: boolean; card?: MenuCard };

// Shown under every menu: the one thing no competitor offers (2026-12-22).
export const TRUST = ["Every feature on every plan", "Free up to 200 orders a month", "No charge for extra orders", "Read-only access to your store"];

const has = (slug: string) => FEATURES.some((f) => f.slug === slug);
const f = (slug: string) => `/features/${slug}/`;

const PRODUCT: MenuLink[] = [
  { href: f("profit-dashboard"), label: "Profit dashboard", icon: "chart", blurb: "True profit, and what is still missing" },
  { href: f("costs"), label: "Costs", icon: "coins", blurb: "Products, shipping, fees, ads and rent" },
  { href: f("orders-and-products"), label: "Orders", icon: "tag", blurb: "Profit on every order, line by line" },
  { href: f("orders-and-products"), label: "Products", icon: "box", blurb: "What earns and what only looks busy" },
  { href: f("customers"), label: "Customers", icon: "users", blurb: "Lifetime value, repeat orders and groups" },
  ...(has("marketing") ? [{ href: f("marketing"), label: "Marketing", icon: "target", blurb: "Ads and channels judged on profit" }] : []),
  { href: f("reports"), label: "Reports", icon: "doc", blurb: "Profit and loss, and 12 templates" },
  { href: f("simulator"), label: "Planning", icon: "sliders", blurb: "Test a price, then plan the month" },
  ...(has("all-stores") ? [{ href: f("all-stores"), label: "All your stores", icon: "globe", blurb: "One profit total for every store" }] : []),
  ...(has("sidekick") ? [{ href: f("sidekick"), label: "Ask Sidekick", icon: "chat", blurb: "Ask Shopify's Sidekick about your profit" }] : []),
  { href: f("action-center"), label: "To do and data health", icon: "check", blurb: "What is missing, and how to fix it" },
  ...(has("alerts-and-delivery") ? [{ href: f("alerts-and-delivery"), label: "Email and alerts", icon: "mail", blurb: "Your profit, sent to you" }] : []),
];

const PROBLEMS: MenuLink[] = [
  { href: f("profit-dashboard"), label: "“I don't know my real profit”", icon: "chart", blurb: "See what you kept after every cost." },
  { href: f("costs"), label: "“My costs are missing or out of date”", icon: "coins", blurb: "Find every gap, and fix it." },
  has("marketing")
    ? { href: f("marketing"), label: "“Are my ads making money?”", icon: "target", blurb: "Profit after ads, campaign by campaign." }
    : { href: toolUrl("break-even-roas-calculator"), label: "“Are my ads making money?”", icon: "target", blurb: "Find where your ads stop losing money." },
  { href: f("orders-and-products"), label: "“Which products actually make money?”", icon: "box", blurb: "Rank products by profit, not sales." },
  { href: f("customers"), label: "“Are my customers worth what I pay?”", icon: "users", blurb: "Lifetime value on profit." },
  has("alerts-and-delivery")
    ? { href: f("alerts-and-delivery"), label: "“I find problems too late”", icon: "bell", blurb: "Alerts and a profit email." }
    : { href: f("action-center"), label: "“I find problems too late”", icon: "bell", blurb: "Problems as a short to-do list." },
];

// Who buys profit apps on Shopify (research 2026-12-22): mostly owners who run
// the store themselves and are leaving a spreadsheet, then stores that pay for
// ads, thin-margin dropshipping and print-on-demand stores, owners with more
// than one store, and the bookkeeper who closes the month. Ordered by store
// and need, not job title.
// Recent changelog items (src/pages/changelog.astro).
// Keep the two in step when a release ships.
export const RECENT: MenuLink[] = [
  ...(LAUNCH.stripe && LAUNCH.paypal ? [{ href: integrationUrl("stripe"), label: "Real fees from Stripe and PayPal" }] : []),
  ...(LAUNCH.printful && LAUNCH.gelato ? [{ href: integrationUrl("printful"), label: "Printful and Gelato costs" }] : []),
  ...(LAUNCH.shipStation ? [{ href: integrationUrl("shipstation"), label: "ShipStation label costs" }] : []),
  { href: "/pricing/", label: "Every feature on every plan" },
  ...(LAUNCH.multiStore ? [{ href: f("all-stores"), label: "All your stores in one total" }] : []),
  ...(LAUNCH.googleAds ? [{ href: integrationUrl("google-ads"), label: "Google Ads, on every plan" }] : []),
  { href: "/features/action-center/", label: "To do, with a bell on every page" },
].slice(0, 3);

const LOGOS: Record<string, Logo> = {
  shopify: { src: "/logos/shopify.svg", size: "17px" },
  "meta-ads": { src: "/logos/meta.svg", size: "19px" },
  "google-ads": { src: "/logos/googleads.svg", size: "17px" },
  "tiktok-ads": { src: "/logos/tiktok.webp", bg: "#000", size: "28px" },
  shipstation: { src: "/logos/shipstation.svg", bg: "#11003a", size: "28px" },
  stripe: { src: "/logos/stripe.svg", bg: "#533afd", size: "28px" },
  paypal: { src: "/logos/paypal.webp", size: "16px" },
  shippo: { src: "/logos/shippo.png", size: "20px" },
  printful: { src: "/logos/printful.svg", size: "20px" },
  gelato: { src: "/logos/gelato.webp", size: "17px" },
  recharge: { src: "/logos/recharge.webp", size: "28px" },
};

// Comparison pages (src/data/compare.ts).
export const COMPARE: MenuLink[] = [
  { href: "/compare/trueprofit/", label: "Optifin vs TrueProfit", icon: "swap" },
  { href: "/compare/beprofit/", label: "Optifin vs BeProfit", icon: "swap" },
];

const ROLES: MenuLink[] = [
  { href: f("profit-dashboard"), label: "Store owners and founders", icon: "store" },
  { href: has("marketing") ? f("marketing") : toolUrl("break-even-roas-calculator"), label: "Stores that pay for ads", icon: "megaphone" },
  { href: f("costs"), label: "Dropshipping and print-on-demand", icon: "shirt" },
  ...(LAUNCH.multiStore ? [{ href: f("all-stores"), label: "Owners with several stores", icon: "grid" }] : []),
  { href: f("reports"), label: "Bookkeepers and accountants", icon: "calc" },
];

// Articles from the blog (src/content/blog) shown in the Resources menu.
export const GUIDES: MenuLink[] = [
  { href: "/blog/shopify-profit-tracking/", label: "Shopify profit tracking", icon: "chart" },
  { href: "/blog/how-to-calculate-true-profit-on-shopify/", label: "How to calculate true profit on Shopify", icon: "coins" },
  { href: "/blog/how-to-track-cogs-in-shopify/", label: "How to track COGS in Shopify", icon: "box" },
  { href: "/blog/break-even-roas-explained/", label: "Break-even ROAS explained", icon: "target" },
  { href: "/blog/contribution-margin-ecommerce/", label: "Contribution margin explained", icon: "pie" },
];

const TOOL_ICON: Record<string, string> = {
  "profit-margin-calculator": "trend",
  "contribution-margin-calculator": "pie",
  "shopify-fees-calculator": "card",
  "fixed-cost-break-even-calculator": "scale",
  "landed-cost-calculator": "anchor",
  "returns-cost-calculator": "undo",
  "pricing-markup-calculator": "tag",
  "discount-break-even-calculator": "percent",
  "free-shipping-threshold-calculator": "truck",
  "break-even-roas-calculator": "target",
  "poas-mer-calculator": "gauge",
  "ltv-cac-calculator": "hourglass",
};

const shortTool = (name: string) => name.replace(/ calculator$/, "").replace(/^LTV to CAC.*/, "LTV to CAC and payback");

export const MENUS: Menu[] = [
  {
    id: "product", label: "Product", big: PRODUCT,
    card: { tone: "dk", href: "/changelog/", eyebrow: "Changelog", title: "December 2026", list: RECENT, cta: "See the changelog" },
    cols: [],
    more: [
      { href: "/features/", label: "All features", icon: "layers" },
      { href: "/integrations/", label: "Integrations", icon: "plug" },
      { href: "/coming-soon/", label: "Roadmap", icon: "calendar" },
    ],
  },
  {
    id: "solutions", label: "Solutions", big: PROBLEMS,
    card: { tone: "bl", href: "/pricing/", eyebrow: "Starter plan", sign: "Free.", title: "Start free.", body: "200 orders a month and every feature. No trial that runs out.", cta: "Install free", ctaHref: installUrl("menu-card") },
    cols: [
      { title: "Built for", links: ROLES },
      { title: "Compare", links: COMPARE },
    ],
  },
  {
    id: "resources", label: "Resources", four: true,
    card: { tone: "tile", href: toolUrl("break-even-roas-calculator"), eyebrow: "Free calculator", sign: "2.07×", title: "Break-even ROAS", body: "The return on ad spend where your ads stop losing money.", cta: "Work out yours" },
    cols: [
      { title: "Learn", links: [
        { href: "/docs/", label: "Documentation", icon: "book" },
        { href: "/docs/getting-started/install/", label: "Getting started", icon: "play" },
        { href: "/blog/", label: "Blog: The Margin", icon: "compass" },
        { href: "/changelog/", label: "Changelog", icon: "history" },
        { href: "/support/", label: "Support", icon: "lifebuoy" },
        { href: "/about/", label: "About Optifin", icon: "globe" },
        { href: "/security/", label: "Security and data", icon: "shield" },
      ] },
      { title: "From the blog", links: GUIDES },
      { title: "Free calculators", links: TOOLS.map((t) => ({ href: toolUrl(t.slug), label: shortTool(t.name), icon: TOOL_ICON[t.slug] })) },
      { title: "Integrations", links: [
        ...INTEGRATIONS.filter((i) => i.status !== "soon").map((i) => ({ href: integrationUrl(i.slug), label: i.name, logo: LOGOS[i.slug], tag: i.status === "live" ? "Live" : STATUS_LABEL[i.status] })),
        { href: "/integrations/", label: "All integrations", icon: "plug" },
      ] },
    ],
  },
];

export const FOOTER: MenuCol[] = [
  { title: "Product", links: [
    { href: "/features/", label: "All features" },
    { href: f("profit-dashboard"), label: "Profit dashboard" },
    { href: f("costs"), label: "Costs" },
    { href: f("orders-and-products"), label: "Orders and products" },
    { href: f("customers"), label: "Customers" },
    { href: "/pricing/", label: "Pricing" },
    { href: "/coming-soon/", label: "Roadmap" },
  ] },
  { title: "Resources", links: [
    { href: "/docs/", label: "Documentation" },
    { href: "/blog/", label: "Blog" },
    { href: "/tools/", label: "Free calculators" },
    { href: "/integrations/", label: "Integrations" },
    { href: "/changelog/", label: "Changelog" },
    { href: "/compare/", label: "Compare" },
  ] },
  { title: "Company", links: [
    { href: "/about/", label: "About" },
    { href: "/security/", label: "Security and data" },
    { href: "/support/", label: "Support" },
  ] },
  { title: "Legal", links: [
    { href: "/privacy/", label: "Privacy policy" },
    { href: "/terms/", label: "Terms of service" },
  ] },
];
