// Integration pages. Facts come from the app's module docs and provider
// clients (docs/modules/15-advertising-integrations.md, 02-shopify-api-and-
// webhooks.md, 05 (ShipStation), app/services/integrations/* and the app's English texts; cost apps checked 2027-01-01). Meta and Google launch with V1
// (owner decision 2026-11-15) once certified; their status follows LAUNCH in
// site.ts, so a missed gate turns them back into "Coming soon".
import { LAUNCH } from "./site";

export type IntegrationStatus = "live" | "early" | "soon";

export interface Integration {
  slug: string;
  name: string;
  status: IntegrationStatus;
  title: string; // SEO title
  description: string;
  headline: string;
  lead: string;
  reads: string[];
  notRead: string[];
  permission: string;
  setup: { step: string; detail: string }[];
  unlocks: string[];
  sync: string[];
  limits: string[];
  faq: [string, string][];
}

const AD_SHARED_SYNC = [
  "Up to 365 days of history on the first import, which starts only when you confirm the account.",
  "Refreshed automatically twice an hour, and on demand.",
  "Spend stays in the ad account's currency and is converted to your store currency with dated exchange rates. If a rate is missing, those rows are marked partial and left out of profit rather than converted 1:1.",
];

const AD_SHARED_UNLOCKS = [
  "Ad spend inside net profit and profit after ads",
  "ROAS next to POAS (profit on ad spend), so a campaign that brings revenue but loses money stands out",
  "New-customer CAC from Shopify orders",
  "Platform-reported conversions shown next to Shopify-verified orders, always labelled which is which",
];

export const INTEGRATIONS: Integration[] = [
  {
    slug: "shopify",
    name: "Shopify",
    status: "live",
    title: "Shopify Profit Analytics Integration | Optifin",
    description: "How Optifin connects to Shopify: read access to orders, products, customers, inventory, fulfilments and returns, plus its own store-visit pixel, to calculate true profit.",
    headline: "Built on your Shopify data. Changes nothing you sell.",
    lead: "Optifin installs from the Shopify App Store and reads your orders, products and costs to calculate profit. It never changes your products, orders or prices. The only thing it adds is its own store-visit pixel.",
    reads: ["Orders, line items, discounts, refunds and taxes", "Products, variants and their unit costs", "Customers (subject to Shopify's protected customer data approval)", "Inventory levels and locations", "Fulfilments and returns", "Shopify's shipping label report, for what each label cost", "Store visits from shoppers who allow tracking, through Optifin's pixel: pages and link tags, products viewed, cart, checkout and the order number"],
    notRead: ["Write access to products, orders, prices or settings: Optifin cannot edit them", "Payment card details", "Your storefront theme"],
    permission: "read_products, read_orders, read_all_orders, read_customers, read_inventory, read_locations, read_fulfillments, read_returns, read_reports, write_pixels, read_customer_events",
    setup: [
      { step: "Install from the Shopify App Store", detail: "Approve the permissions. No API keys to copy." },
      { step: "First sync", detail: "Orders and products import in the background; the dashboard shows what is synced so far." },
      { step: "Add costs", detail: "Product costs from Shopify are used automatically; fill the gaps, shipping and fees in Costs." },
    ],
    unlocks: ["Net profit, contribution profit and margin for any period", "Profit by order, product and customer", "Coverage on every figure, so missing costs are never shown as $0"],
    sync: ["Initial import on install, then historical sync in resumable steps.", "New and changed orders arrive through Shopify webhooks in near real time, with a scheduled catch-up sync and reconciliation.", "Refresh on demand on every plan."],
    limits: ["Customer-level data depends on Shopify approving protected customer data access.", "Very large histories take longer to import; comparisons pause until a period is fully synced."],
    faq: [
      ["Can Optifin change my store?", "No. The only permission that writes lets Optifin add its own store-visit pixel (Settings → Customer events). It cannot change your products, orders, prices or settings."],
      ["Does Optifin use my Shopify product costs?", "Yes. The cost per item you enter in Shopify is used automatically, and you can override or add costs in Optifin."],
      ["What happens when I uninstall?", "Access stops immediately and your data is deleted according to Shopify's data-deletion requests and our privacy policy."],
    ],
  },
  {
    slug: "meta-ads",
    name: "Meta Ads",
    status: LAUNCH.metaAds ? "live" : "soon",
    title: LAUNCH.metaAds ? "Meta Ads + Shopify Profit Integration | Optifin" : "Meta Ads + Shopify Profit (Coming Soon) | Optifin",
    description: LAUNCH.metaAds
      ? "Connect Meta Ads to Optifin: read-only Facebook and Instagram ad spend set against Shopify orders and costs for ROAS and POAS."
      : "Coming soon to Optifin: read-only Meta Ads (Facebook and Instagram) spend set against Shopify orders and costs, for ROAS and POAS.",
    headline: "Meta ad spend, measured in profit.",
    lead: "Bring Facebook and Instagram ad spend into Optifin so every campaign is judged on profit after costs, not just platform-reported revenue.",
    reads: ["Ad account name, currency and time zone", "Daily spend, impressions and clicks by campaign, ad set and ad", "Platform-reported conversions and conversion value", "Ad names, status and creative thumbnails"],
    notRead: ["Audiences and targeting", "Budgets and bids", "Anything that changes your ads: access is read-only"],
    permission: "ads_read",
    setup: [
      { step: "Connect", detail: "In Optifin go to Settings → Integrations and choose Connect next to Meta Ads. Sign in to Meta and approve read-only access." },
      { step: "Choose the ad account", detail: "Review the account, its currency and time zone, and the 365-day import window." },
      { step: "Start import", detail: "Nothing is imported until you confirm. Use Verify connection to test access first." },
    ],
    unlocks: AD_SHARED_UNLOCKS,
    sync: AD_SHARED_SYNC,
    limits: ["Meta reports conversions with its own attribution setting; Optifin labels them platform-reported and does not treat them as verified sales.", "Disconnecting in Meta removes Optifin's access immediately, and Meta data-deletion requests remove the imported data."],
    faq: [
      ["Which plans include Meta Ads?", "When Meta Ads opens, it will be on every plan. Starter connects one ad platform; every paid plan connects all supported ad platforms."],
      ["Can Optifin change my Meta campaigns?", "No. It requests only the ads_read permission."],
      ["Why does Optifin show fewer conversions than Ads Manager?", "Meta counts conversions with its own attribution window. Optifin shows Meta's number next to the orders Shopify actually recorded, so you can see both."],
    ],
  },
  {
    slug: "google-ads",
    name: "Google Ads",
    status: LAUNCH.googleAds ? "live" : "soon",
    title: LAUNCH.googleAds ? "Google Ads + Shopify Profit Integration | Optifin" : "Google Ads + Shopify Profit (Coming Soon) | Optifin",
    description: LAUNCH.googleAds
      ? "Connect Google Ads to Optifin: read-only campaign, ad group and Shopping spend set against Shopify orders and costs."
      : "Coming soon to Optifin: read-only Google Ads campaign, ad group and Shopping spend set against Shopify orders and costs.",
    headline: "Google Ads judged on profit.",
    lead: "Import Google Ads spend, including Shopping and Performance Max, and see which campaigns make money after product, shipping and fees.",
    reads: ["Campaign, ad group and ad: daily cost, impressions, clicks", "Platform-reported conversions and conversion value", "Shopping and Performance Max product breakdown (item ID and title)", "Account currency and time zone"],
    notRead: ["Keywords bids and budgets", "Audience lists", "Anything that changes your campaigns"],
    permission: "Google Ads API (adwords) via OAuth, used for read-only reporting queries",
    setup: [
      { step: "Connect", detail: "Settings → Integrations → Connect next to Google Ads, then sign in to Google." },
      { step: "Choose a client account", detail: "Manager (MCC) accounts are not imported; pick the account that runs the ads." },
      { step: "Start import", detail: "Confirm the account and the 365-day window to begin." },
    ],
    unlocks: AD_SHARED_UNLOCKS,
    sync: AD_SHARED_SYNC,
    limits: ["Campaign-level daily cost is the financial source; product rows explain it and are never counted twice.", "Removed campaigns and ads are excluded."],
    faq: [
      ["Which plans include Google Ads?", "Every plan, including the free Starter plan. Starter connects one ad platform; every paid plan connects all supported ad platforms."],
      ["Does it support Performance Max?", "Yes, cost is imported at campaign level and the product breakdown shows which items it was spent on."],
      ["Can I connect a manager account?", "You sign in with any account that has access, then choose the client account to import. A manager account itself is not imported."],
    ],
  },
  {
    slug: "shipstation",
    name: "ShipStation",
    status: LAUNCH.shipStation ? "live" : "soon",
    title: LAUNCH.shipStation ? "ShipStation + Shopify Profit: Real Label Costs | Optifin" : "ShipStation + Shopify Profit (Coming Soon) | Optifin",
    description: LAUNCH.shipStation
      ? "Connect ShipStation to Optifin: what you paid for each shipping label and its insurance, matched to the Shopify order, so profit uses real shipping costs."
      : "Coming soon to Optifin: what you paid for each ShipStation label, matched to the Shopify order, so profit uses real shipping costs.",
    headline: "Real label costs on every order.",
    lead: "Optifin reads what you paid ShipStation for each label and puts it on the Shopify order it shipped, so profit uses the real shipping cost instead of an estimate.",
    reads: ["Each label's cost and insurance cost, in the currency ShipStation charged", "Whether a label was voided, and the status of a Refund Assist refund", "The shipment's order number, to find the Shopify order it belongs to", "Tracking number and label date"],
    notRead: ["Anything that buys, voids or changes labels: Optifin only reads", "Your ShipStation password: you connect with an API key", "Your carrier accounts, rates and settings"],
    permission: "ShipStation API key (V2), used only to read labels and shipments",
    setup: [
      { step: "Create an API key", detail: "In ShipStation go to Settings → Account → API Settings, choose V2 and generate a key. API keys need the Standard plan or higher." },
      { step: "Connect", detail: "In Optifin go to Settings → Integrations, open ShipStation and paste the key. Optifin checks it by reading one label." },
      { step: "Check and import", detail: "See the labels found and the orders they match before anything is counted, then confirm the import." },
    ],
    unlocks: [
      "The real shipping cost on every order, label and insurance together",
      "A ShipStation label replaces your shipping rule's estimate for that order",
      "Orders shipped in several parts add up every label",
      "Voided and refunded labels leave your costs instead of staying in them",
    ],
    sync: [
      "Nothing is counted until you confirm the first import.",
      "Refreshed automatically twice an hour, and on demand.",
      "Labels voided or refunded later are checked again, so a refund that arrives late still leaves profit.",
    ],
    limits: [
      "A label for an order made by hand in ShipStation has no Shopify order, so it is listed but not counted.",
      "A label that the carrier bills only when it scans the parcel is counted when bought; voiding it removes it.",
      "A refund that ShipStation has not confirmed yet is shown, not subtracted.",
    ],
    faq: [
      ["Which plans include ShipStation?", "Every plan, including the free Starter plan."],
      ["Can Optifin buy or void labels?", "No. It only reads labels and shipments, and never changes anything in ShipStation."],
      ["What if I also have a shipping rule?", "For orders with a ShipStation label, the label's real cost is used instead of the rule. Orders without a label keep the rule's estimate."],
    ],
  },
  {
    slug: "stripe",
    name: "Stripe",
    status: LAUNCH.stripe ? "live" : "soon",
    title: LAUNCH.stripe ? "Stripe + Shopify Profit: Real Payment Fees | Optifin" : "Stripe + Shopify Profit (Coming Soon) | Optifin",
    description: LAUNCH.stripe
      ? "Connect Stripe to Optifin: the fee Stripe took from each payment, matched to its Shopify order, so profit uses real payment fees. Read-only."
      : "Coming soon to Optifin: the fee Stripe took from each payment, matched to its Shopify order.",
    headline: "The real Stripe fee on every order.",
    lead: "Optifin reads the fee Stripe kept from each payment and puts it on the Shopify order it belongs to, so profit uses the real fee instead of your estimate.",
    reads: ["The fee on each payment", "Charges and refunds", "Disputes and payouts, kept as a record", "The Shopify order number saved on the payment"],
    notRead: ["Anything that moves money or changes Stripe: Optifin only reads", "Card numbers or customer payment details", "A full-access key: Optifin asks for a read-only restricted key"],
    permission: "Stripe restricted key with Read access only",
    setup: [
      { step: "Create a restricted key", detail: "In Stripe go to Developers → API keys → Create secret key. Choose a third-party service and set Accounts, Balance, Balance transaction sources, Charges and Refunds, Payment disputes and Payouts to Read." },
      { step: "Connect", detail: "In Optifin go to Settings → Integrations → Payments, open Stripe and paste the key. Optifin checks each permission and names any that are missing." },
      { step: "Check and import", detail: "See a sample of the last 30 days and the orders it matches, then choose Start import." },
    ],
    unlocks: [
      "Stripe's real fee replaces your fee estimate on the same orders, so nothing is counted twice",
      "What Stripe kept in fees over the last 30 days, and from how many orders",
      "Payment fees in net profit, order profit and the Profit and Loss report",
    ],
    sync: [
      "Nothing is counted until you start the first import. It reads up to 12 months back.",
      "Checked for new payments every 30 minutes, and on demand.",
    ],
    limits: [
      "A payment is matched when it carries the Shopify order number. Optifin tells you how to add it to payments made outside Shopify.",
      "Payments with no Shopify order are listed, not counted.",
      "Fees count in profit when payment fees are on in Accounting settings.",
    ],
    faq: [
      ["Which plans include Stripe?", "Every plan, including the free Starter plan."],
      ["Can Optifin move money or refund a payment?", "No. It only reads, and it refuses a key that can change anything."],
    ],
  },
  {
    slug: "paypal",
    name: "PayPal",
    status: LAUNCH.paypal ? "live" : "soon",
    title: LAUNCH.paypal ? "PayPal + Shopify Profit: Real Payment Fees | Optifin" : "PayPal + Shopify Profit (Coming Soon) | Optifin",
    description: LAUNCH.paypal
      ? "Connect PayPal to Optifin: the fee PayPal took from each payment, matched to its Shopify order, so profit uses real payment fees. Read-only."
      : "Coming soon to Optifin: the fee PayPal took from each payment, matched to its Shopify order.",
    headline: "The real PayPal fee on every order.",
    lead: "Optifin reads the fee PayPal kept from each completed payment and puts it on its Shopify order, so profit uses the real fee instead of your estimate.",
    reads: ["The fee on each completed payment", "Refunds", "Disputes", "The invoice ID Shopify sends with the payment, to find its order"],
    notRead: ["Anything that moves money or changes PayPal: Optifin only reads", "Your PayPal password: you connect with your app's Client ID and Secret"],
    permission: "PayPal REST app Client ID and Secret (Live), used only to read transactions",
    setup: [
      { step: "Copy your app's keys", detail: "On the PayPal Developer site go to Apps & Credentials, switch to Live and open your app. Copy its Client ID and Secret." },
      { step: "Connect", detail: "In Optifin go to Settings → Integrations → Payments, open PayPal and paste both. Optifin checks the access." },
      { step: "Check and import", detail: "See a sample of the last 30 days and the orders it matches, then choose Start import." },
    ],
    unlocks: [
      "PayPal's real fee replaces your fee estimate on the same orders, so nothing is counted twice",
      "Each fee counted once, matched through Shopify's payment ID or the order number",
      "Payment fees in net profit, order profit and the Profit and Loss report",
    ],
    sync: [
      "Nothing is counted until you start the first import. It reads up to 12 months back.",
      "Checked for new payments every 30 minutes, and on demand.",
    ],
    limits: [
      "PayPal shares new payments after a delay, so a fee can take up to 3 hours to appear. Optifin says so while it matters.",
      "A payment made outside Shopify needs the order number in its PayPal invoice ID to be matched.",
      "Fees count in profit when payment fees are on in Accounting settings.",
    ],
    faq: [
      ["Which plans include PayPal?", "Every plan, including the free Starter plan."],
      ["Why is today's fee not there yet?", "PayPal shares new payments after a delay of up to about 3 hours. The fee appears at a later sync."],
    ],
  },
  {
    slug: "shippo",
    name: "Shippo",
    status: LAUNCH.shippo ? "live" : "soon",
    title: LAUNCH.shippo ? "Shippo + Shopify Profit: Real Label Costs | Optifin" : "Shippo + Shopify Profit (Coming Soon) | Optifin",
    description: LAUNCH.shippo
      ? "Connect Shippo to Optifin: what you paid for each shipping label, matched to its Shopify order, so profit uses real shipping costs. Read-only."
      : "Coming soon to Optifin: what you paid for each Shippo label, matched to its Shopify order.",
    headline: "Real Shippo label costs on every order.",
    lead: "Optifin reads what you paid Shippo for each label and puts it on the Shopify order it shipped, so profit uses the real shipping cost instead of an estimate.",
    reads: ["What you paid for each label", "Voided and refunded labels", "Shippo orders, to find the Shopify order each label belongs to"],
    notRead: ["Anything that buys, voids or changes labels: Optifin only reads", "A test token on a live account: Optifin asks for your live token"],
    permission: "Shippo live API token, used only to read labels and orders",
    setup: [
      { step: "Copy your live token", detail: "In Shippo go to Settings → Advanced → API and copy your live token." },
      { step: "Connect", detail: "In Optifin go to Settings → Integrations → Shipping, open Shippo and paste the token." },
      { step: "Check and import", detail: "See a sample of the last 30 days and the orders it matches, then choose Start import." },
    ],
    unlocks: [
      "The real label cost replaces your shipping estimate on the same orders",
      "What you paid Shippo for labels, and on how many orders",
      "Shipping profit: what customers paid against what shipping really cost",
    ],
    sync: [
      "Nothing is counted until you start the first import. It reads up to 12 months back.",
      "Checked for new labels every 30 minutes, and on demand.",
    ],
    limits: [
      "A label is matched when it was bought from the Shopify order in Shippo.",
      "A voided or refunded label is listed as voided and not counted.",
      "A label whose order date is more than 2 days off is not matched, because one Shippo account can serve several stores.",
    ],
    faq: [
      ["Which plans include Shippo?", "Every plan, including the free Starter plan."],
      ["What if I also have a shipping rule?", "For orders with a Shippo label, the label's real cost is used instead of the rule. Orders without a label keep the rule's estimate."],
    ],
  },
  {
    slug: "printful",
    name: "Printful",
    status: LAUNCH.printful ? "live" : "soon",
    title: LAUNCH.printful ? "Printful + Shopify Profit: Real Print Costs | Optifin" : "Printful + Shopify Profit (Coming Soon) | Optifin",
    description: LAUNCH.printful
      ? "Connect Printful to Optifin: what Printful charged to make and ship each order, matched to its Shopify order, so profit uses real costs. Read-only."
      : "Coming soon to Optifin: what Printful charged to make and ship each order.",
    headline: "What Printful charged, on every order.",
    lead: "Optifin reads what Printful charged to make and ship each order and puts it on the Shopify order, so profit uses your real print-on-demand costs.",
    reads: ["The product cost and shipping Printful charged for each order", "Tax or VAT Printful charged", "Your Shopify order reference and SKUs, to match each item", "Order updates as they happen"],
    notRead: ["Anything that creates or changes orders: Optifin only reads", "Your retail prices: they are not costs"],
    permission: "Printful private token for one store: View orders, and View and manage store webhooks (for live updates)",
    setup: [
      { step: "Create a token", detail: "In the Printful developer portal open Tokens, create a token for a single store and tick only View orders of the authorized store and View and manage store webhooks." },
      { step: "Connect", detail: "In Optifin go to Settings → Integrations → Products, open Printful and paste the token. Optifin checks the access, the store and the update link." },
      { step: "Check and import", detail: "See a sample of the last 30 days and the orders it matches, then choose Start import." },
    ],
    unlocks: [
      "Printful's product cost replaces your product cost on those orders",
      "Printful's shipping replaces your shipping estimate",
      "A check that product, shipping and tax add up to what Printful charged",
    ],
    sync: [
      "Nothing is counted until you start the first import. It reads up to 12 months back.",
      "Updated as Printful sends changes, every 30 minutes, and on demand.",
    ],
    limits: [
      "An order counts once Printful ships it. Until then it keeps your estimate.",
      "Orders made by hand in Printful have no Shopify order and are not counted.",
      "Tax is taken off profit only if you turn it on in Accounting settings. Leave it off if you claim it back.",
    ],
    faq: [
      ["Which plans include Printful?", "Every plan, including the free Starter plan."],
      ["What happens when an order is cancelled?", "A cancelled or refunded Printful order is no longer counted as a cost."],
    ],
  },
  {
    slug: "gelato",
    name: "Gelato",
    status: LAUNCH.gelato ? "live" : "soon",
    title: LAUNCH.gelato ? "Gelato + Shopify Profit: Real Print Costs | Optifin" : "Gelato + Shopify Profit (Coming Soon) | Optifin",
    description: LAUNCH.gelato
      ? "Connect Gelato to Optifin: what Gelato charged to make, pack and ship each order, matched to its Shopify order, so profit uses real costs. Read-only."
      : "Coming soon to Optifin: what Gelato charged to make and ship each order.",
    headline: "What Gelato charged, on every order.",
    lead: "Optifin reads Gelato's receipt for each order (product, packaging and shipping) and puts it on the Shopify order, so profit uses your real print-on-demand costs.",
    reads: ["Product, packaging and shipping prices from each order's receipt", "Carrier surcharges, counted with shipping", "VAT and refunds", "The Shopify order line each item came from"],
    notRead: ["Anything that changes Gelato: Optifin only reads", "Draft orders that have no price yet"],
    permission: "Gelato API key, used only to read orders",
    setup: [
      { step: "Create an API key", detail: "In Gelato go to Developer → API keys and create a key." },
      { step: "Connect", detail: "In Optifin go to Settings → Integrations → Products, open Gelato and paste the key." },
      { step: "Check and import", detail: "See a sample of the last 30 days and the orders it matches, then choose Start import." },
    ],
    unlocks: [
      "Gelato's product cost replaces your product cost on those orders",
      "Gelato's shipping, surcharges included, replaces your shipping estimate",
      "Packaging counted from the receipt, not guessed",
    ],
    sync: [
      "Nothing is counted until you start the first import. It reads up to 12 months back.",
      "Checked for new orders every 30 minutes, and on demand.",
    ],
    limits: [
      "An order counts once it is paid and shipped. A pending order is shown, not counted.",
      "A fully refunded order is no longer counted. A partly refunded order is shown, with its cost unchanged.",
      "VAT is taken off profit only if you turn it on in Accounting settings.",
    ],
    faq: [
      ["Which plans include Gelato?", "Every plan, including the free Starter plan."],
      ["How are Gelato items matched to my products?", "Through the Shopify order line each item came from, so you do not need matching SKUs."],
    ],
  },
  {
    slug: "recharge",
    name: "Recharge",
    status: LAUNCH.recharge ? "live" : "soon",
    title: LAUNCH.recharge ? "Recharge + Shopify Profit: Subscribers | Optifin" : "Recharge + Shopify Profit (Coming Soon) | Optifin",
    description: LAUNCH.recharge
      ? "Connect Recharge to Optifin: see which customers subscribe, their renewals, failed charges and cancellations next to their profit. Read-only."
      : "Coming soon to Optifin: subscriptions, renewals and cancellations from Recharge next to customer profit.",
    headline: "Know which customers subscribe.",
    lead: "Optifin reads your Recharge subscriptions and charges and shows them on each customer, so you see subscribers, renewals and cancellations next to the profit they bring.",
    reads: ["Subscriptions and their status", "Charges: renewals, failed charges and refunded charges", "Recharge orders, to link renewals to customers", "Store information, to check it is the same Shopify store"],
    notRead: ["Customer details, payment methods or addresses: Optifin refuses access that includes them", "Anything that changes Recharge: Optifin only reads"],
    permission: "Recharge API token with Read access to Store information, Orders and Subscriptions",
    setup: [
      { step: "Create a token", detail: "In Recharge go to Tools & apps → API tokens and create a token with read access to Store information, Orders and Subscriptions." },
      { step: "Connect", detail: "In Optifin go to Settings → Integrations → Customers, open Recharge and paste the token. Recharge must be installed on the same Shopify store." },
      { step: "See your subscribers", detail: "Open Analyze → Customers to see each customer's subscription status." },
    ],
    unlocks: [
      "A subscription status on every customer: active, cancelled or expired",
      "Active subscriptions, renewal orders, failed charges and refunded charges for each customer",
      "Subscribers next to their lifetime value and profit",
    ],
    sync: [
      "Checked every 30 minutes, and updated as it happens when you add your Recharge client secret.",
      "Recharge shares the last 90 days of charges.",
    ],
    limits: [
      "Recharge data is for information only: sales, profit and refunds always come from your Shopify orders.",
      "Charges older than 90 days are not shared by Recharge.",
      "Subscription forecasts are not part of Optifin.",
    ],
    faq: [
      ["Which plans include Recharge?", "Every plan, including the free Starter plan."],
      ["Does Recharge change my profit?", "No. Your sales and profit come from Shopify orders. Recharge adds who subscribes, their renewals and cancellations."],
    ],
  },
  {
    slug: "tiktok-ads",
    name: "TikTok Ads",
    status: "soon",
    title: "TikTok Ads + Shopify Profit Integration | Optifin",
    description: "Optifin's TikTok Ads connection (coming soon): read-only campaign and ad spend set against Shopify orders and costs for real profit on TikTok.",
    headline: "TikTok ads, with the costs included.",
    lead: "See whether TikTok campaigns earn money once product cost, shipping and fees are taken out of the orders they drive.",
    reads: ["Advertiser name, currency and time zone", "Daily spend, impressions and clicks by campaign, ad group and ad", "Platform-reported purchases"],
    notRead: ["Audiences and targeting", "Budgets and bids", "Creative content", "Anything that changes your ads"],
    permission: "Read-only Ad Account Information and Reporting",
    setup: [
      { step: "Connect", detail: "Settings → Integrations → Connect next to TikTok Ads, then sign in to TikTok for Business." },
      { step: "Choose the advertiser", detail: "Review its currency, time zone and the 365-day import window." },
      { step: "Start import", detail: "Confirm to begin. Disconnecting revokes Optifin's token with TikTok." },
    ],
    unlocks: AD_SHARED_UNLOCKS,
    sync: AD_SHARED_SYNC,
    limits: ["TikTok purchases are platform-reported and labelled as such.", "The advertiser must be linked to a TikTok Business Center."],
    faq: [
      ["When will TikTok Ads be available?", "After launch. The connection is built and will open once TikTok's review is complete. Email us to be told when it is ready."],
      ["Does Optifin support TikTok Shop?", "Not yet. This connection covers TikTok ad spend for your Shopify store."],
      ["Can Optifin change my TikTok campaigns?", "No. Access is read-only."],
    ],
  },
];

export const integrationUrl = (slug: string) => `/integrations/${slug}/`;
export const STATUS_LABEL: Record<IntegrationStatus, string> = { live: "Available", early: "Early access", soon: "Coming soon" };
// Only items already on the Coming soon page (src/data/site.ts COMING_SOON).
export const PLANNED = [
  { name: "Microsoft, Pinterest and Snapchat Ads", body: "More ad platforms set against profit." },
];
