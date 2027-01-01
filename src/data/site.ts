// Single source for site-wide facts. Every claim here must be true for the
// released app (checked against ../optifin on 2026-12-21: production main
// 8529f6c, app version optifin-11). Prices mirror
// optifin/app/utils/planCatalog.js (FIXED_2026) and the App Store listing.

export const SITE = {
  name: "Optifin",
  url: "https://www.optifin.app",
  appUrl: "https://app.optifin.app",
  appStoreUrl: "https://apps.shopify.com/optifin",
  supportEmail: "support@optifin.app",
  tagline: "Your true Shopify profit, after every cost.",
  description:
    "Shopify profit tracking after product costs, shipping, payment fees, ads and running costs, on every order. Optifin shows what is missing. Free plan.",
};

// The business behind Optifin, exactly as on its trade licence
// (Dhaka North City Corporation e-Trade Licence TRAD/DNCC/034748/2026,
// issued 30 December 2026, valid to 30 June 2027; renew and update yearly).
// Only business facts are published here, never the owner's personal details.
export const COMPANY = {
  legalName: "Optifin",
  // The legal form, used on the privacy policy and terms.
  kind: "a sole proprietorship registered in Dhaka, Bangladesh",
  // How the About and Support pages describe the business.
  business: "a registered information technology business in Dhaka, Bangladesh",
  street: "Chha-56, North Badda, Badda",
  city: "Dhaka",
  postalCode: "1212",
  country: "Bangladesh",
  countryCode: "BD",
  address: "Chha-56, North Badda, Badda, Dhaka-1212, Bangladesh",
  licence: "TRAD/DNCC/034748/2026",
  licenceIssuer: "Dhaka North City Corporation",
};

// Social accounts, shown in the footer and given to search engines (sameAs).
// Leave href empty until an account exists; empty ones are not shown.
export const SOCIAL = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/optifin-app/" },
  { name: "X", href: "https://x.com/optifinapp" },
  { name: "Facebook", href: "https://www.facebook.com/optifinapp/" },
].filter((s) => s.href);

/** App Store link with campaign tracking for the page it is used on. */
export function installUrl(campaign: string) {
  const params = new URLSearchParams({
    utm_source: "optifin.app",
    utm_medium: "website",
    utm_campaign: campaign,
  });
  return `${SITE.appStoreUrl}?${params}`;
}

// Header navigation lives in components/Header.astro and data/nav.ts.

export type Feature = {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  summary: string;
  screen: string;
  /** One large sentence for the feature page. Words in *stars* are blue. */
  statement: string;
  icon: string;
  points: { title: string; body: string }[];
  docs: string;
  seoTitle: string;
  // Launch items this feature depends on; hidden until they are live.
  launch?: LaunchKey[];
  seoDescription: string;
};

// What is switched on in production (PUBLIC_FEATURES in the app server's
// .env, checked 2026-12-20). Set an item to false if the app turns it off:
// it then leaves the feature pages and returns to Coming soon everywhere.
//
// Google Ads, ShipStation, Stripe, PayPal, Shippo, Printful, Gelato and
// Recharge are PRODUCTION_READY in the app (main, 2026-12-31; owner asked
// 2027-01-01 to show them all). Each goes live for merchants when its switch
// is ON in production. Meta, TikTok and the other connectors stay off until
// each is tested (owner decision 2026-12-19). Run `npm run check-app` to compare this
// with the switches recorded in app-sync.json. Google Sheets delivery went live with the
// December release (owner, 2026-12-22).
export const LAUNCH = {
  metaAds: false,
  googleAds: true, // Available
  shipStation: true, // Available: label costs from ShipStation
  stripe: true, // Available: the fee on each Stripe payment
  paypal: true, // Available: the fee on each PayPal payment
  shippo: true, // Available: label costs from Shippo
  printful: true, // Available: print-on-demand costs
  gelato: true, // Available: print-on-demand costs
  recharge: true, // Available: subscriptions
  // Parked 2026-11-15 (no merchant demand); not shown anywhere on the site.
  productFunnel: false,
  surveys: false,
  alerts: true,
  reportDelivery: true, // profit digest email and scheduled email reports
  googleSheets: true, // in production (owner confirmed 2026-12-22)
  multiStore: true, // All stores (Module 33), paid plans
  sidekick: true, // read-only Sidekick tools (Module 32), in production (owner confirmed 2026-12-22)
} as const;
export type LaunchKey = keyof typeof LAUNCH;
export const launched = (keys: LaunchKey[] = []) => keys.every((k) => LAUNCH[k]);
const when = <T,>(keys: LaunchKey[], items: T[]): T[] => (launched(keys) ? items : []);

const ALL_FEATURES: Feature[] = [
  {
    slug: "profit-dashboard",
    statement: "A missing cost is *never* counted as *$0.*",
    icon: "chart",
    name: "Profit dashboard",
    eyebrow: "Dashboard",
    title: "Your true profit, and what is still missing.",
    summary:
      "Profit, sales, margin and orders for any dates. Every number says whether it rests on complete costs, and a missing cost is never counted as $0.",
    screen: "dashboard-key-performance",
    points: [
      { title: "It tells you what is missing", body: "A card that rests on incomplete costs says so, such as “Ad spend is not counted yet”. A missing cost is never shown as $0." },
      { title: "Fair comparisons", body: "Compare with the previous period, month or year. When a comparison would mislead, it pauses and the card says why." },
      { title: "A setup guide", body: "While a cost is missing, the dashboard shows what is left and lets you type a unit cost right there." },
      { title: "Today so far", body: "Today against yesterday at the same time of day, so half a day is never set against a whole one." },
      { title: "Click any number", body: "Open the orders or products behind a card, on the same dates." },
      { title: "Where your sales went", body: "One bar shows the product costs, shipping, fees, ads and running costs taken from your sales, and what you kept." },
      { title: "Trend", body: "Sales and profit day by day or week by week, with partial days marked." },
      { title: "Make it yours", body: "Choose the cards, keep several dashboards, set goals and write your own formulas." },
      { title: "Export", body: "Download the dashboard as CSV, Excel or PDF." },
    ],
    docs: "/docs/dashboard/overview/",
    seoTitle: "Shopify Profit Tracker Dashboard That Shows Gaps | Optifin",
    seoDescription:
      "A Shopify profit dashboard that shows profit, margin and where your sales went, and says when a cost is missing instead of counting it as $0.",
  },
  {
    slug: "costs",
    statement: "Old orders keep their *old* costs.",
    icon: "coins",
    name: "Costs",
    eyebrow: "Costs",
    title: "Every cost in one place, with nothing silently missing.",
    summary:
      "Product costs with start dates, shipping rules and label costs, payment fees, bundles and your running costs such as rent and apps.",
    screen: "costs-overview",
    points: [
      { title: "Product costs with history", body: "From Shopify's cost per item, a CSV file or your own entry. Costs have start dates, so old orders keep the old cost." },
      { title: "Shipping", body: "Rules by country, method or weight, real label costs from ShipStation or Shippo, or a file of the labels you paid for." },
      { title: "Print on demand", body: "What Printful and Gelato charged to make and ship each order, in place of your estimate." },
      { title: "Shipping profit", body: "What customers paid for shipping against what it cost you, and your rules against the real label cost." },
      { title: "Payment fees", body: "The fee Shopify recorded, the real fee from Stripe or PayPal, or your own rates for each way your customers pay." },
      { title: "Bundles", body: "Give a bundle a recipe and its cost comes from the products inside it." },
      { title: "Running costs", body: "Rent, staff, apps and packaging, once or every month, spread over the right days." },
      { title: "See what is missing", body: "Know which products and orders still lack a cost, and fix them from the same screen." },
    ],
    docs: "/docs/costs/product-costs/",
    seoTitle: "Shopify COGS and Cost Tracking | Optifin",
    seoDescription:
      "Track product costs (COGS), shipping, payment fees, bundles and running costs for your Shopify store, and see which costs are still missing.",
  },
  {
    slug: "orders-and-products",
    statement: "See what *every* order left you.",
    icon: "box",
    name: "Orders and products",
    eyebrow: "Orders and products",
    title: "Profit on every order and every product.",
    summary:
      "Open any order to see the sale, each cost and what was left. Rank products by profit after their costs and ads, not by how much they sell.",
    screen: "orders",
    points: [
      { title: "Every order, line by line", body: "Sale, discounts, refunds, product cost, shipping and fees for each order, and where each figure came from." },
      { title: "Orders that lost money", body: "One click shows only the orders that cost more than they brought in." },
      { title: "Products ranked by profit", body: "Margins, missing-cost flags, break-even ROAS and side-by-side comparison of products." },
      { title: "Check against Shopify", body: "Compare Optifin's totals with Shopify's own and look into any difference." },
      { title: "Returns, by outcome", body: "Which returns were paid back, given as store credit or exchanged, and the return rate of each product." },
    ],
    docs: "/docs/orders-and-products/order-profit/",
    seoTitle: "Shopify Order and Product Profitability | Optifin",
    seoDescription:
      "See profit for every Shopify order and product, with each cost line by line, missing-cost flags and a check against Shopify's own totals.",
  },
  {
    slug: "customers",
    statement: "Value customers by *profit,* not by sales.",
    icon: "users",
    name: "Customers",
    eyebrow: "Customers",
    title: "Know what a customer is really worth.",
    summary:
      "Lifetime value on profit, repeat orders by first-order month, and customer groups such as loyal, new or slipping away.",
    screen: "customer-value",
    points: [
      { title: "Lifetime value on profit", body: "What customers bring in sales and in profit, side by side, with acquisition cost where ad spend is known." },
      { title: "Customers by first-order month", body: "See how much profit each month's new customers bring, and how many come back." },
      { title: "Customer groups", body: "Ready-made groups such as loyal, new or slipping away, plus your own rules." },
      { title: "Subscribers from Recharge", body: "Connect Recharge to see who subscribes, their renewals, failed charges and cancellations." },
    ],
    docs: "/docs/customers/lifetime-value/",
    seoTitle: "Shopify Customer Lifetime Value on Profit | Optifin",
    seoDescription:
      "Measure Shopify customer lifetime value on profit, see repeat orders by first-order month, and group customers by what they are worth.",
  },
  {
    slug: "marketing",
    statement: "A campaign that sells but *loses* money stands out.",
    icon: "target",
    name: "Marketing",
    eyebrow: "Google Ads",
    title: "Judge ads by profit, not clicks.",
    summary:
      "Connect Google Ads and see ad spend next to the sales Shopify recorded and the profit that was left, campaign by campaign.",
    screen: "marketing-trend",
    points: [
      { title: "Google Ads", body: "A read-only connection imports daily spend, clicks and conversions by campaign. Meta Ads and TikTok Ads are coming soon." },
      { title: "Profit after ads", body: "ROAS next to profit after ads, so a campaign that brings sales but loses money stands out." },
      { title: "Google's numbers and Shopify's", body: "Conversions Google reports sit next to the orders Shopify recorded, always labelled which is which." },
      { title: "Ad spend you can trust", body: "Optifin checks the imported spend against the ad account's own total and flags a gap instead of quietly leaving costs out." },
      { title: "Channels and UTM links", body: "Sales by channel and campaign from your Shopify orders, even before an ad account is connected." },
    ],
    docs: "/docs/marketing/ad-connections/",
    seoTitle: "Google Ads Profit Tracking for Shopify | Optifin",
    seoDescription:
      "Connect Google Ads to see Shopify profit after ad spend, ROAS next to profit, and a check that every dollar of ad spend was imported.",
    launch: ["googleAds"],
  },
  {
    slug: "alerts-and-delivery",
    statement: "Missing costs are *never* quiet.",
    icon: "mail",
    name: "Email and alerts",
    eyebrow: "Email and alerts",
    title: "Your profit, sent to you.",
    summary:
      "A profit email daily, weekly or monthly, scheduled reports with a file attached, and news when something about your business changes.",
    screen: "alerts",
    points: [
      { title: "Profit by email", body: "Sales, profit and margin with the change from last time, daily, weekly or monthly." },
      { title: "Scheduled reports", body: "Profit and loss, saved reports and dashboards, sent as CSV, Excel or PDF on your schedule." },
      ...when(["googleSheets"], [{ title: "Google Sheets", body: "Keep a saved report in sync with a spreadsheet you choose." }]),
      { title: "Good to know", body: "When profit drops, refunds rise or a discount loses money, you hear about it. You choose what you are told, and when." },
      { title: "Missing costs are never quiet", body: "A missing cost always becomes a task on your To do list, on every plan." },
    ],
    docs: "/docs/delivery/profit-digest/",
    seoTitle: "Shopify Profit Email and Alerts | Optifin",
    seoDescription:
      "Get your Shopify profit by email daily, weekly or monthly, scheduled reports with a file attached, and news when profit or costs change.",
    launch: ["alerts", "reportDelivery"],
  },
  {
    slug: "reports",
    statement: "From gross sales to *net profit,* line by line.",
    icon: "doc",
    name: "Reports",
    eyebrow: "Reports",
    title: "A real profit and loss, and reports you can build.",
    summary:
      "A profit and loss report from gross sales to net profit, sales tax and sales channel reports, and 12 report templates you can change, save and export.",
    screen: "profit-and-loss",
    points: [
      { title: "Profit and loss", body: "From gross sales to net profit, line by line, for any dates, in amounts or as a share of sales." },
      { title: "Sales tax", body: "Tax collected, refunded and the tax you file, by region and by rate, kept apart from tax a sales channel files for you." },
      { title: "Sales channels", body: "Profit before ads for Online Store, Point of Sale, Shop and every other channel." },
      { title: "Your own reports", body: "Start from one of 12 templates or build your own, then save it." },
      { title: "Files", body: "Export to CSV, Excel or PDF, or have it emailed on a schedule." },
    ],
    docs: "/docs/reports/profit-and-loss/",
    seoTitle: "Shopify Profit and Loss Report | Optifin",
    seoDescription:
      "A Shopify profit and loss report from gross sales to net profit, plus 12 report templates with CSV, Excel and PDF export.",
  },
  {
    slug: "action-center",
    statement: "Only what *you* can fix, one question at a time.",
    icon: "check",
    name: "To do",
    eyebrow: "To do",
    title: "Problems become a short to-do list.",
    summary:
      "Only what you can fix, one question at a time. Each item goes when it is solved, and a bell on every page shows what is waiting.",
    screen: "action-center",
    points: [
      { title: "Only what you can fix", body: "Missing product costs, shipping or payment fees, each with how much of your sales it affects and one question to answer." },
      { title: "A bell on every page", body: "See how many things are waiting without leaving the page you are on." },
      { title: "Data health", body: "One checklist shows what is complete and what needs you, so you know when to trust a number." },
    ],
    docs: "/docs/action-center/cases/",
    seoTitle: "Shopify Profit To Do List and Data Health | Optifin",
    seoDescription:
      "Optifin turns missing costs into a short to-do list, one question at a time, with a data health checklist that shows when to trust your profit.",
  },
  {
    slug: "simulator",
    statement: "Try it here before you try it in your *store.*",
    icon: "sliders",
    name: "Planning",
    eyebrow: "Simulator and planning",
    title: "Test a decision before you make it.",
    summary:
      "Try a price, a supplier or an ad budget and see every step between sales and profit move. Then set a profit goal for the month and watch your real results against it.",
    screen: "simulator",
    points: [
      { title: "What if you…", body: "Change your prices, product costs, shipping or ad spend and see what happens to profit." },
      { title: "A plan for the month", body: "Monthly or quarterly plans with a base, best and worst case, then your real results against the plan." },
      { title: "Goals on the dashboard", body: "Put the plan's goal next to the number on your dashboard and see if you are ahead." },
    ],
    docs: "/docs/planning/simulator/",
    seoTitle: "Shopify Profit Simulator and Planning | Optifin",
    seoDescription:
      "Test price, cost and ad-spend changes for your Shopify store before you make them, and plan monthly profit against your real results.",
  },
  {
    slug: "all-stores",
    statement: "All your stores, *one* profit.",
    icon: "globe",
    name: "All your stores",
    eyebrow: "All your stores",
    title: "Every store, one profit.",
    summary:
      "See up to 10 Shopify stores as one business, in one currency, with rent and other shared costs split between them.",
    screen: "all-stores",
    points: [
      { title: "One total", body: "Profit, sales and orders of every store together, each day converted to the currency you choose." },
      { title: "Which store moved your profit", body: "Step by step, what each store added or took away since the period before." },
      { title: "Shared costs", body: "Rent, staff or an app you pay once, split by sales, by orders or equally. Each store's own profit stays the same." },
      { title: "Compare two stores", body: "Two stores side by side, and the same product across stores by SKU." },
      { title: "You choose who sees it", body: "Only you at first. Choose Everyone in a store to share the total with the people who work there." },
      { title: "20% off extra stores", body: "Every store in the total needs a paid plan. One store pays the full price and every other store gets 20% off." },
    ],
    docs: "/docs/dashboard/all-stores/",
    seoTitle: "Shopify Multi-Store Profit Dashboard | Optifin",
    seoDescription:
      "See the profit of up to 10 Shopify stores together, in one currency, with shared costs split by sales, orders or equally. Compare stores side by side.",
    launch: ["multiStore"],
  },
  {
    slug: "sidekick",
    statement: "Ask a question. Get *Optifin's* numbers.",
    icon: "chat",
    name: "Ask Sidekick",
    eyebrow: "Ask Sidekick",
    title: "Ask Sidekick about your profit.",
    summary:
      "Ask Shopify's Sidekick about your profit and get Optifin's own figures back: the same numbers as your dashboard, with a note when costs are still missing.",
    screen: "sidekick",
    points: [
      { title: "Profit for any dates", body: "Profit, sales, orders and costs for the dates you name, marked as profit so far when a cost is missing." },
      { title: "Compare periods", body: "Against the period before or last year. Changes are held back while either period is missing costs." },
      { title: "Products", body: "Your best and worst products by profit, the ones losing money and the ones with no cost." },
      { title: "Missing costs", body: "What is missing, how much it affects, and the page where you fix it." },
      { title: "Ads", body: "Spend, ROAS, MER and profit after ads, by channel." },
      { title: "Your To do list", body: "What only you can fix, most important first." },
      { title: "Read only", body: "Sidekick only reads Optifin's figures. It cannot change your store or your settings, and gets no customer names or emails." },
      { title: "From the dashboard", body: "Open More on the dashboard and choose Ask Sidekick about this period." },
    ],
    docs: "/docs/dashboard/ask-sidekick/",
    seoTitle: "Ask Shopify Sidekick About Your Profit | Optifin",
    seoDescription:
      "Ask Shopify Sidekick about your store's profit, products, ads and missing costs, and get the same figures as your Optifin dashboard. Read only.",
    launch: ["sidekick"],
  },
];

export const FEATURES: Feature[] = ALL_FEATURES.filter((f) => launched(f.launch));

export const ALSO_INCLUDED = [
  "Discounts: which codes made or lost money",
  "Returns: what each reason cost you",
  ...(LAUNCH.multiStore ? ["All your stores in one total, up to 10 stores"] : []),
  ...(LAUNCH.sidekick ? ["Ask about your profit in Shopify's Sidekick"] : []),
  "Many currencies, read as one set of numbers",
  "Channels and UTM links from your Shopify orders",
  "Correct VAT for prices that include tax",
  "Data health: what is complete and what to fix",
];

// Items leave Coming soon automatically when their launch keys are live.
const ROADMAP: { title: string; body: string; icon: string; launch?: LaunchKey[] }[] = [
  { title: "Meta Ads", body: "Facebook and Instagram ad spend next to your real sales.", icon: "plug", launch: ["metaAds"] },
  { title: "TikTok Ads", body: "TikTok ad spend next to your Shopify sales.", icon: "plug" },
  { title: "Shopify Payments fees", body: "Fees checked against your Shopify Payments payouts, and a walk from card sales to your payout.", icon: "coins" },
  { title: "Shipping connections", body: "What each label cost, from ShipStation and Shopify Shipping.", icon: "box", launch: ["shipStation"] },
  { title: "Shopify Shipping connection", body: "What you paid for labels bought in Shopify.", icon: "box" },
  { title: "More supplier connections", body: "Printing and shipping costs from Printify and CJ Dropshipping.", icon: "box" },
  { title: "Google Sheets sync", body: "A saved report kept in sync with a spreadsheet you choose.", icon: "calendar", launch: ["googleSheets"] },
];
export const COMING_SOON = ROADMAP.filter((item) => !item.launch || !launched(item.launch));

// Plans: optifin/app/utils/planCatalog.js (FIXED_2027, owner decision
// 2026-12-26). Every plan has every feature; plans differ by amounts. Yearly
// is ten months' price. No charge for extra orders.
export type Plan = {
  key: string;
  name: string;
  price: number; // per 30 days, USD
  yearly: number; // per year, USD
  orders: number; // each billing cycle
  lines: string[];
  featured?: boolean;
};
export const PLANS: Plan[] = [
  {
    key: "starter", name: "Starter", price: 0, yearly: 0, orders: 200,
    lines: ["Every report included", "One ad platform", "One scheduled report", "One saved custom report", "90 days of history"],
  },
  {
    key: "growth", name: "Growth", price: 19.99, yearly: 199.9, orders: 1_000, featured: true,
    lines: ["Everything in Starter", ...(LAUNCH.multiStore ? ["All your stores together, 20% off extra stores"] : []), "All supported ad platforms", "10 scheduled reports", "10 saved custom reports", "A full year of history"],
  },
  {
    key: "scale", name: "Scale", price: 49.99, yearly: 499.9, orders: 5_000,
    lines: ["Everything in Growth", "25 scheduled reports", "50 saved custom reports", "Full order history"],
  },
  {
    key: "plus", name: "Plus", price: 99.99, yearly: 999.9, orders: 25_000,
    lines: ["Everything in Scale", "Room for hundreds of orders a day"],
  },
];
/** "$19.99" or "$999.90". */
export const usd = (n: number) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const MULTI_STORE_DISCOUNT = 0.2;

// Plan comparison (pricing page). Values in plan order. Checked against
// planCatalog.js entitlements on 2026-12-21.
type Row = { name: string; note: string; v: string[] };
const Y = ["Yes", "Yes", "Yes", "Yes"];
export const PLAN_TABLE: { group: string; rows: Row[] }[] = [
  { group: "Orders and history", rows: [
    { name: "Orders each billing cycle", note: "Each new order counts once. Test orders, refunds, updates and imported past orders do not count.", v: ["200", "1,000", "5,000", "25,000"] },
    { name: "Charge for extra orders", note: "The price never goes up because you sold more.", v: ["None", "None", "None", "None"] },
    { name: "Order history", note: "How far back your reports can go.", v: ["90 days", "1 year", "Full", "Full"] },
  ] },
  { group: "Profit", rows: [
    { name: "Profit dashboard", note: "Sales, every cost and what you keep, for any dates.", v: Y },
    { name: "Profit by order, product and customer", note: "Open any of them to see each cost.", v: Y },
    { name: "Profit and loss report", note: "From gross sales to net profit, line by line.", v: Y },
    { name: "Sales tax and sales channel reports", note: "Tax by region and rate, and profit for each sales channel.", v: Y },
    { name: "Saved dashboards", note: "Keep a different set of cards for each person or job.", v: ["1", "5", "20", "20"] },
    { name: "Your own metrics", note: "Write a formula once and use it as a card.", v: ["3", "25", "25", "25"] },
    { name: "Goals on each dashboard", note: "Put a target next to a number.", v: ["3", "12", "40", "40"] },
  ] },
  { group: "Costs", rows: [
    { name: "Product, shipping and payment costs", note: "From Shopify, rules, files or your own entry.", v: Y },
    { name: "Running costs", note: "Rent, apps, staff and packaging, spread over the right days.", v: Y },
    { name: "Missing-cost warnings", note: "A missing cost is shown as a gap, never as $0.", v: Y },
    { name: "Rows in a cost export", note: "For checking or editing in a spreadsheet.", v: ["500", "5,000", "20,000", "20,000"] },
  ] },
  { group: "Marketing and customers", rows: [
    { name: "Ad platforms", note: "Google Ads today. Meta and TikTok are coming soon.", v: ["1", "All", "All", "All"] },
    { name: "Customer value and repeat orders", note: "What each group of new customers is worth.", v: Y },
    { name: "Your own customer groups", note: "Besides the groups that are ready to use.", v: ["3", "10", "50", "50"] },
    { name: "Discounts and returns", note: "See which ones made or lost money.", v: Y },
  ] },
  { group: "Planning", rows: [
    { name: "Profit simulator", note: "Test a price, an ad budget or a shipping change.", v: Y },
    { name: "Saved simulations", note: "Keep a test and come back to it.", v: ["3", "10", "50", "50"] },
    { name: "Financial plans", note: "A goal for the month or quarter, against real results.", v: ["1", "5", "20", "20"] },
  ] },
  { group: "Reports and stores", rows: [
    { name: "Scheduled reports", note: "Sent by email, daily, weekly or monthly.", v: ["1", "10", "25", "25"] },
    { name: "People on each schedule", note: "How many can get the same email.", v: ["1", "5", "10", "10"] },
    { name: "Saved custom reports", note: "Choose the columns and keep the report.", v: ["1", "10", "50", "50"] },
    { name: "Files", note: "Download what you see.", v: ["CSV, Excel, PDF", "CSV, Excel, PDF", "CSV, Excel, PDF", "CSV, Excel, PDF"] },
    ...(LAUNCH.multiStore ? [{ name: "All your stores together", note: "Up to 10 stores in one total. Each needs a paid plan.", v: ["No", "Yes", "Yes", "Yes"] }] : []),
  ] },
];

// 14-day free trial on the first paid plan (app module 23). Plans sold since
// 2026-12-15 have no usage charge, so nothing is charged during a trial.
export const TRIAL_DAYS = 14;
export const TRIAL_NOTE =
  "All charges are in USD and billed through Shopify, every 30 days or once a year. There is no charge for extra orders. The free trial is for your first paid plan.";

export const OVER_LIMIT =
  "The price stays the same. On a paid plan, the first time you pass the limit, every order is still counted. If it happens again in a later cycle, newer orders wait until the next cycle or until you move up. On Starter, new orders wait after the first 200.";

export const FAQ: { q: string; a: string }[] = [
  { q: "What does Optifin do?", a: "Optifin is a Shopify app that shows your true profit. It takes product costs, shipping, payment fees, ads and running costs off your sales, and tells you when a cost is missing." },
  { q: "Does Optifin work inside Shopify?", a: "Yes. You install it from the Shopify App Store and use it inside your Shopify admin. There is no separate account or login." },
  { q: "Which languages is Optifin in?", a: "English, French, German, Spanish, Brazilian Portuguese, Italian, Dutch and Japanese. Optifin uses the language of your Shopify admin and shows English for any other language." },
  { q: "Where do my costs come from?", a: "Product costs can come from Shopify's cost per item, a CSV file or your own entry. Shipping, payment fees and running costs such as rent are added with simple rules or files." },
  { q: "What happens if a cost is missing?", a: "Optifin shows the gap and never counts it as $0. The To do page and Data health list what to fix." },
  { q: "Why can Optifin differ from Shopify's reports?", a: "Shopify reports sales. Optifin also takes off costs that Shopify does not track. Time zone, refunds and tax settings can differ too. You can compare the two totals inside the app." },
  { q: "How much does Optifin cost?", a: "Starter is free for up to 200 orders each billing cycle. Growth is $19.99, Scale is $49.99 and Plus is $99.99 a month. If you pay yearly, you pay for 10 months and get 12. There is no charge for extra orders." },
  { q: "What if I get more orders than my plan includes?", a: OVER_LIMIT },
  { q: "How does the free trial work?", a: "Your first paid plan starts with 14 free days. Shopify shows the first charge date before you approve." },
  ...(LAUNCH.multiStore ? [{ q: "Can I see all my stores together?", a: "Yes, with stores on a paid plan. The total converts currencies, and you can split shared costs such as rent between stores." }] : []),
  { q: "Is my data safe?", a: "Optifin only reads your store and keeps each store's data separate. It does not store customer names, emails or street addresses." },
  { q: "How do I cancel?", a: "Switch to Starter or uninstall Optifin. It takes effect straight away and Shopify stops the charges." },
];

export const PRICING_FAQ: { q: string; a: string }[] = [
  { q: "How am I charged?", a: "Through Shopify, on your Shopify bill. Optifin never asks for card details." },
  { q: "What if I get more orders than my plan includes?", a: OVER_LIMIT },
  { q: "Which orders count?", a: "Each new order counts once. Test orders, refunds, updates and imported past orders do not count." },
  { q: "How does the free trial work?", a: "Your first paid plan starts with 14 free days. Shopify shows the first charge date before you approve. If you change plan during the trial, you keep the days you have left." },
  { q: "What do I save by paying yearly?", a: "You pay for 10 months and get 12. If you go back to Starter during the year, the unused months come back as a Shopify app credit." },
  ...(LAUNCH.multiStore ? [{ q: "What do I pay for more than one store?", a: "One store pays the full price. Every other store gets 20% off when it chooses a paid plan: Growth is $15.99, Scale is $39.99 and Plus is $79.99 a month." }] : []),
  { q: "How do I cancel?", a: "Switch to Starter or uninstall Optifin. It takes effect straight away and Shopify stops the charges." },
];
