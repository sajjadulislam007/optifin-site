---
title: "Connect Google Ads"
description: "Connect Google Ads to Optifin (early access) to see ad spend inside net profit, with ROAS and POAS side by side. Read-only access."
sidebar:
  order: 1
---

Connecting an ad platform brings your ad spend into Optifin, so net profit, profit after ads and POAS include what you actually paid for advertising.

Google Ads is available in early access, on every plan. If sign-in does not work for your account, email [support@optifin.app](mailto:support@optifin.app) and we will help. Meta Ads and TikTok Ads are [coming soon](/docs/account/coming-soon/); until then, you can add their spend as a [custom cost](/docs/costs/custom-costs/).

## Connect

1. Go to **Settings → Integrations** and choose **Connect** next to Google Ads.
2. Sign in to Google and approve **read-only** access.
3. Choose the ad account: the client account that runs your ads, not a manager (MCC) account.
4. Check the account's currency, time zone and the import window (up to 365 days), then choose **Start import**. Nothing is imported until you confirm.

Use **Verify connection** to check access without importing anything.

## What is imported

- Daily spend, impressions and clicks by campaign, ad group and ad.
- Conversions and conversion value as the platform reports them.
- For Google Shopping and Performance Max, which products the spend went to.

Optifin never changes your campaigns, budgets or bids, and does not read audiences or targeting.

## How often it updates

Spend refreshes automatically twice an hour, and you can refresh on demand. Amounts stay in the ad account's currency and are converted to your store currency with the exchange rate for each day. If a rate is missing, those days are marked partial and left out of profit rather than converted 1:1.

## Ad spend check

Every day Optifin compares the spend it imported with the ad account's own daily total. Differences of up to 1% are normal and ignored. A bigger gap adds a To do task to refresh or reconnect the account, and when 5% or more is missing, ad figures (ad spend, ROAS, POAS, profit after ads) show a note such as "Ad spend: 85% of Google's reported spend imported". The task closes by itself once the numbers match.

## Platform numbers vs Shopify numbers

Ad platforms count conversions with their own attribution windows, so they often claim more sales than Shopify recorded. Optifin shows both, always labelled **Platform reported** or **Shopify verified**, and calculates profit from Shopify's orders.

## Plans

Starter connects one ad platform. Growth, Scale and Plus connect every supported ad platform.

## Disconnect

Choose **Disconnect** in Settings → Integrations, or remove Optifin's access in your Google account settings. Access stops immediately.

## Related

- [Break-even ROAS calculator](/tools/break-even-roas-calculator/)
- [How net profit is calculated](/docs/numbers/how-profit-is-calculated/)
