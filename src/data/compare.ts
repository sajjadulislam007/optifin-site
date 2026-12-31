// Comparison pages (competitor research 2026-12-22, prices re-checked 2026-12-26). Facts only, each with its
// source and the date it was checked. Re-check before changing any figure:
// competitors change prices often. Optifin's side comes from site.ts (plans
// from optifin/app/utils/planCatalog.js) and LAUNCH.
import { LAUNCH } from "./site";

export const CHECKED = "26 December 2026";

export type Row = { name: string; us: string; them: string; win?: boolean };
export interface Rival {
  slug: string;
  name: string;
  title: string; // SEO title
  description: string;
  lead: string;
  sources: { label: string; href: string }[];
  /** What a month costs at a given number of orders. */
  costs: { orders: string; us: string; them: string; note: string }[];
  rows: { group: string; rows: Row[] }[];
  stronger: string[]; // where the competitor is ahead, said plainly
  different: string[]; // where Optifin is different
  faq: [string, string][];
}

const ADS_US = LAUNCH.googleAds ? "Google Ads (early access). Meta and TikTok coming soon" : "Coming soon: Google, Meta and TikTok";
const MULTI_US = LAUNCH.multiStore ? "Paid plans: all stores in one total, 20% off each extra store" : "One store per plan";
const ASK_US = LAUNCH.sidekick ? "Ask Shopify Sidekick about your profit (read-only)" : "Not yet";

const US = {
  free: "Yes: Starter, 200 orders a month, every feature",
  extra: "Never. One fixed price on every plan",
  yearly: "Yes, 10 months' price for 12",
  trial: "14 days on your first paid plan",
  gated: "None. Every plan has every feature",
};

export const RIVALS: Rival[] = [
  {
    slug: "trueprofit",
    name: "TrueProfit",
    title: "Optifin vs TrueProfit: Prices and Features Compared",
    description: "Optifin vs TrueProfit for Shopify profit tracking: plans, extra-order charges, which features each plan includes, and integrations. Checked December 2026.",
    lead: "Both show your real Shopify profit. They differ most in how they charge: TrueProfit adds a fee per extra order and keeps some reports for higher plans. Optifin has one price and every feature on every plan.",
    sources: [
      { label: "TrueProfit pricing page", href: "https://trueprofit.io/pricing" },
      { label: "TrueProfit on the Shopify App Store", href: "https://apps.shopify.com/trueprofit" },
    ],
    costs: [
      { orders: "300 orders a month", us: "$19.99", them: "$35", note: "Optifin Growth; TrueProfit Basic" },
      { orders: "1,000 orders a month", us: "$19.99", them: "$100", note: "Optifin Growth; TrueProfit Ultimate (1,500 orders)" },
      { orders: "5,000 orders a month", us: "$49.99", them: "$305", note: "Optifin Scale; TrueProfit Enterprise $200 + 1,500 extra orders at $0.07" },
    ],
    rows: [
      { group: "Price", rows: [
        { name: "Free plan", us: US.free, them: "No. 14-day free trial", win: true },
        { name: "Paid plans", us: "$19.99, $49.99 and $99.99 a month", them: "$35, $60, $100 and $200 a month" },
        { name: "Orders included", us: "1,000, 5,000 and 25,000", them: "300, 600, 1,500 and 3,500" },
        { name: "Extra orders", us: US.extra, them: "$0.30 to $0.07 per extra order, capped by plan", win: true },
        { name: "Yearly billing", us: US.yearly, them: "No yearly plan", win: true },
      ] },
      { group: "Features", rows: [
        { name: "Features held back for higher plans", us: US.gated, them: "P&L and product analytics from $60; marketing attribution only at $200", win: true },
        { name: "Profit and loss report", us: "Every plan", them: "From Advanced ($60)", win: true },
        { name: "Customer lifetime value", us: "Every plan", them: "Every plan" },
        { name: "Several stores", us: MULTI_US, them: "Each store needs its own paid plan" },
        { name: "Asking about your profit in a chat", us: ASK_US, them: "ChatGPT and Claude through TrueProfit MCP" },
      ] },
      { group: "Connections", rows: [
        { name: "Ad platforms", us: ADS_US, them: "Facebook, Google, TikTok, Microsoft, X, Pinterest, Snapchat and Amazon" },
        { name: "Cost connections", us: LAUNCH.shipStation ? "ShipStation. Coming soon: Printful, Printify, Gelato and CJ Dropshipping" : "Coming soon: Printful, Printify, Gelato, CJ Dropshipping, ShipStation", them: "Printful, Printify, Gelato, Shipwire and CJ Dropshipping" },
      ] },
      { group: "Track record", rows: [
        { name: "App Store rating", us: "No reviews yet", them: "4.9 from 936 reviews" },
      ] },
    ],
    stronger: [
      "Many more ad platforms connected today, including Meta and TikTok.",
      "Supplier and print-on-demand cost connections that work today.",
      "A long track record, with hundreds of App Store reviews.",
    ],
    different: [
      "Every feature on every plan, including the free Starter plan.",
      "No charge for extra orders: the price on the page is the price you pay.",
      "Yearly billing at 10 months' price.",
      "A missing cost is never counted as $0: every number says what it rests on, and gaps become a short To do list.",
      "Product costs with start dates, so old orders keep the cost they were sold at.",
    ],
    faq: [
      ["Is Optifin cheaper than TrueProfit?", `At the order volumes we checked, yes: $19.99 against $35 at 300 orders a month, $19.99 against $100 at 1,000, and $49.99 against $305 at 5,000. Optifin also has a free plan for up to 200 orders a month and never charges for extra orders. Prices were checked on ${CHECKED} and can change.`],
      ["Does Optifin connect as many ad platforms as TrueProfit?", "Not yet. Google Ads is in early access. Meta Ads and TikTok Ads are coming soon. TrueProfit lists eight ad platforms today. If you depend on Meta or TikTok spend today, keep that in mind."],
      ["Can I try both?", "Yes. Optifin's Starter plan is free with every feature, and TrueProfit has a 14-day free trial. Both are read-only, so running them side by side changes nothing in your store."],
    ],
  },
  {
    slug: "beprofit",
    name: "BeProfit",
    title: "Optifin vs BeProfit: Prices and Features Compared",
    description: "Optifin vs BeProfit for Shopify profit tracking: plans, extra-order charges, which features each plan includes, and integrations. Checked December 2026.",
    lead: "Both have a free plan and show your real Shopify profit. They differ in what each plan includes: BeProfit keeps the P&L, cohorts and simulators for its $149 plan. Optifin has every feature on every plan.",
    sources: [
      { label: "BeProfit pricing page", href: "https://beprofit.ai/pricing" },
      { label: "BeProfit on the Shopify App Store", href: "https://apps.shopify.com/beprofit-profit-tracker" },
    ],
    costs: [
      { orders: "300 orders a month", us: "$19.99", them: "$29", note: "Optifin Growth; BeProfit Basic" },
      { orders: "1,000 orders a month", us: "$19.99", them: "$129", note: "Optifin Growth; BeProfit Pro $99 + 100 extra orders at $0.30" },
    ],
    rows: [
      { group: "Price", rows: [
        { name: "Free plan", us: US.free, them: "Yes: 150 orders a month, 6 months of history", win: true },
        { name: "Paid plans", us: "$19.99, $49.99 and $99.99 a month", them: "$29, $99 and $149 a month; Enterprise from $249" },
        { name: "Orders included", us: "1,000, 5,000 and 25,000", them: "450, 900 and 1,700" },
        { name: "Extra orders", us: US.extra, them: "$0.30 per extra order on monthly plans, up to $500 a month", win: true },
        { name: "Yearly billing", us: US.yearly, them: "Yes, with no extra-order charges" },
      ] },
      { group: "Features", rows: [
        { name: "Features held back for higher plans", us: US.gated, them: "P&L, LTV cohorts and simulators only on Scale ($149)", win: true },
        { name: "Profit and loss report", us: "Every plan", them: "Scale ($149)", win: true },
        { name: "Profit simulator", us: "Every plan", them: "Scale ($149)", win: true },
        { name: "Customer cohorts", us: "Every plan", them: "Scale ($149)", win: true },
        { name: "Several stores", us: MULTI_US, them: "Enterprise only", win: LAUNCH.multiStore },
        { name: "Asking about your profit in a chat", us: ASK_US, them: "ChatGPT and Claude through BeProfit's MCP" },
      ] },
      { group: "Connections", rows: [
        { name: "Ad platforms", us: ADS_US, them: "Facebook Ads and Google Ads, plus Amazon" },
        { name: "Other connections", us: LAUNCH.shipStation ? "ShipStation. Coming soon: payment providers" : "Coming soon: ShipStation and payment providers", them: "Klaviyo, ShipStation and UPS" },
      ] },
      { group: "Track record", rows: [
        { name: "App Store rating", us: "No reviews yet", them: "4.3 from 201 reviews" },
      ] },
    ],
    stronger: [
      "Meta (Facebook) ad spend connected today.",
      "Shipping and Klaviyo connections today, and a longer track record.",
    ],
    different: [
      "Every feature on every plan: the P&L, cohorts and simulator are not kept for a $149 plan.",
      "No charge for extra orders on any plan.",
      "A larger free plan: 200 orders a month against 150.",
      "More orders for less: 1,000 orders a month for $19.99.",
      "A missing cost is never counted as $0: every number says what it rests on, and gaps become a short To do list.",
      "Product costs with start dates, so old orders keep the cost they were sold at.",
    ],
    faq: [
      ["Is Optifin cheaper than BeProfit?", `At the order volumes we checked, yes: $19.99 against $29 at 300 orders a month, and $19.99 against $129 at 1,000. Both have a free plan: Optifin's counts 200 orders a month, BeProfit's 150. Prices were checked on ${CHECKED} and can change.`],
      ["Which plan do I need for a profit and loss report?", "On Optifin, any plan, including the free Starter plan. On BeProfit, the real-time P&L report is listed on the Scale plan at $149 a month."],
      ["Does Optifin connect Facebook ads like BeProfit?", "Not yet. Google Ads is in early access. Meta Ads is coming soon. If Meta spend is most of your advertising, keep that in mind."],
    ],
  },
];

export const compareUrl = (slug: string) => `/compare/${slug}/`;
