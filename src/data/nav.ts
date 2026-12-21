// Header and footer menus (redesign 2026-12, from experiments/looks). Links
// point at pages that exist; launch-gated features drop out through FEATURES.
import { FEATURES, LAUNCH } from "./site";
import { TOOLS, toolUrl } from "./tools";
import { INTEGRATIONS, STATUS_LABEL, integrationUrl } from "./integrations";

export type MenuLink = { href: string; label: string; blurb?: string; tag?: string };
export type MenuCol = { title: string; links: MenuLink[] };
export type Menu = { id: string; label: string; big?: MenuLink[]; cols: MenuCol[]; four?: boolean };

const has = (slug: string) => FEATURES.some((f) => f.slug === slug);
const f = (slug: string) => `/features/${slug}/`;

const PRODUCT: MenuLink[] = [
  { href: f("profit-dashboard"), label: "Profit dashboard", blurb: "True profit, and what is still missing" },
  { href: f("costs"), label: "Costs", blurb: "Products, shipping, fees, ads and rent" },
  { href: f("orders-and-products"), label: "Orders", blurb: "Profit on every order, line by line" },
  { href: f("orders-and-products"), label: "Products", blurb: "What earns and what only looks busy" },
  { href: f("customers"), label: "Customers", blurb: "Lifetime value, repeat orders and groups" },
  ...(has("marketing") ? [{ href: f("marketing"), label: "Marketing", blurb: "Ads and channels judged on profit" }] : []),
  { href: f("reports"), label: "Reports", blurb: "Profit and loss, and 12 templates" },
  { href: f("simulator"), label: "Planning", blurb: "Test a price, then plan the month" },
  { href: f("action-center"), label: "To do", blurb: "Problems as a short list" },
  ...(has("alerts-and-delivery") ? [{ href: f("alerts-and-delivery"), label: "Email and alerts", blurb: "Your profit, sent to you" }] : []),
];

const PROBLEMS: MenuLink[] = [
  { href: f("profit-dashboard"), label: "“I don't know my real profit”", blurb: "See what you kept after every cost." },
  { href: f("costs"), label: "“My costs are missing or out of date”", blurb: "Find every gap, and fix it." },
  has("marketing")
    ? { href: f("marketing"), label: "“Are my ads making money?”", blurb: "Profit after ads, campaign by campaign." }
    : { href: toolUrl("break-even-roas-calculator"), label: "“Are my ads making money?”", blurb: "Find where your ads stop losing money." },
  { href: f("orders-and-products"), label: "“Which products actually make money?”", blurb: "Rank products by profit, not sales." },
  { href: f("customers"), label: "“Are my customers worth what I pay?”", blurb: "Lifetime value on profit." },
  has("alerts-and-delivery")
    ? { href: f("alerts-and-delivery"), label: "“I find problems too late”", blurb: "Alerts and a profit email." }
    : { href: f("action-center"), label: "“I find problems too late”", blurb: "Problems as a short to-do list." },
];

const ROLES: MenuLink[] = [
  { href: f("profit-dashboard"), label: "Store owners and founders" },
  { href: has("marketing") ? f("marketing") : f("customers"), label: "Marketing and ads managers" },
  { href: f("reports"), label: "Finance and bookkeeping" },
  { href: f("costs"), label: "Operations and merchandising" },
];

export const GUIDES: MenuLink[] = [
  { href: "/guides/how-to-calculate-true-profit-on-shopify/", label: "How to calculate true profit on Shopify" },
  { href: "/guides/how-to-track-cogs-in-shopify/", label: "How to track COGS in Shopify" },
  { href: "/guides/break-even-roas-explained/", label: "Break-even ROAS explained" },
];

const shortTool = (name: string) => name.replace(/ calculator$/, "").replace(/^LTV to CAC.*/, "LTV to CAC and payback");

export const MENUS: Menu[] = [
  {
    id: "product", label: "Product", big: PRODUCT,
    cols: [{ title: "More", links: [
      { href: "/features/", label: "All features" },
      ...(LAUNCH.multiStore ? [{ href: "/#stores", label: "All your stores" }] : []),
      { href: "/integrations/", label: "Integrations" },
      { href: "/coming-soon/", label: "Roadmap" },
    ] }],
  },
  {
    id: "solutions", label: "Solutions", big: PROBLEMS,
    cols: [
      { title: "Built for", links: ROLES },
      { title: "Free", links: [{ href: "/tools/", label: "Profit calculators" }] },
    ],
  },
  {
    id: "resources", label: "Resources", four: true,
    cols: [
      { title: "Learn", links: [
        { href: "/docs/", label: "Documentation" },
        { href: "/docs/getting-started/install/", label: "Getting started" },
        { href: "/guides/", label: "Profit guides" },
        { href: "/changelog/", label: "Changelog" },
      ] },
      { title: "Guides", links: GUIDES },
      { title: "Free calculators", links: TOOLS.map((t) => ({ href: toolUrl(t.slug), label: shortTool(t.name) })) },
      { title: "Integrations", links: INTEGRATIONS.map((i) => ({ href: integrationUrl(i.slug), label: i.name, tag: i.status === "live" ? undefined : STATUS_LABEL[i.status] })) },
      { title: "Help", links: [
        { href: "/support/", label: "Support" },
        { href: "/docs/account/troubleshooting/", label: "Troubleshooting" },
        { href: "/security/", label: "Security and data" },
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
    { href: "/guides/", label: "Guides" },
    { href: "/tools/", label: "Free calculators" },
    { href: "/integrations/", label: "Integrations" },
    { href: "/changelog/", label: "Changelog" },
  ] },
  { title: "Company", links: [
    { href: "/security/", label: "Security and data" },
    { href: "/support/", label: "Support" },
  ] },
  { title: "Legal", links: [
    { href: "/privacy/", label: "Privacy policy" },
    { href: "/terms/", label: "Terms of service" },
  ] },
];
