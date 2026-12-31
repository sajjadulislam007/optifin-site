---
title: "Connect payment, shipping and print apps"
description: "Connect Stripe, PayPal, ShipStation, Shippo, Printful, Gelato or Recharge to Optifin so profit uses real fees, label costs and print costs."
sidebar:
  order: 5
---

Connect the apps you already pay, and Optifin uses what they really charged instead of your estimate on the same orders. Nothing is counted twice. Every connection is read-only and on every plan, including Starter.

| App | What Optifin reads | What it replaces |
|---|---|---|
| [Stripe](/integrations/stripe/) | The fee on each payment | Your payment fee estimate |
| [PayPal](/integrations/paypal/) | The fee on each completed payment | Your payment fee estimate |
| [ShipStation](/integrations/shipstation/) | What each label and its insurance cost | Your shipping estimate |
| [Shippo](/integrations/shippo/) | What you paid for each label | Your shipping estimate |
| [Printful](/integrations/printful/) | Product, shipping and tax for each order | Your product cost and shipping estimate |
| [Gelato](/integrations/gelato/) | Product, packaging and shipping from each receipt | Your product cost and shipping estimate |
| [Recharge](/integrations/recharge/) | Subscriptions, renewals and failed charges | Nothing: it adds who subscribes |

## Connect

1. Go to **Settings → Integrations** and open the tab for the app: **Payments**, **Shipping**, **Products** or **Customers**.
2. Paste the key or token from the app. Each integration page says exactly where to create it and which access to give. Optifin checks the access before it saves anything.
3. See a sample of the last 30 days and the orders it matches, then choose **Start import**. Nothing is counted before you do. The import reads up to 12 months back.

After that, Optifin checks for new data every 30 minutes. Choose **Sync now** to check straight away. Recharge has no preview: open **Analyze → Customers** to see subscribers.

## Good to know

- **Payment fees and tax** count only when they are turned on in **Settings → Accounting**. Leave tax off if you claim it back.
- **Orders are matched to Shopify orders.** Payments, labels or print orders made outside Shopify are listed but not counted until they carry the Shopify order number.
- **Print orders count once shipped.** Until then the order keeps your estimate.
- **PayPal** shares new payments after a delay, so a fee can take up to 3 hours to appear.
- **Disconnecting** deletes the key. The costs already imported stay.

## Related

- [Shipping costs and payment fees](/docs/costs/shipping-and-fees/)
- [Product costs](/docs/costs/product-costs/)
- [All integrations](/integrations/)

Still stuck? Email [support@optifin.app](mailto:support@optifin.app).
