---
title: Your ad platform, MMP and RevenueCat disagree. Reconcile them in this order.
seoTitle: Reconcile ad platform, MMP and RevenueCat data
kicker: Three tools counting the same subscriptions will never match exactly, but every gap has a cause, and checking them in the right order finds it in an afternoon instead of a month.
date: 2026-12-06
description: "Why Meta or Google Ads, your MMP and RevenueCat report different numbers, and the four checks, in order, that explain the gap."
tag: Analytics
cta: >-
  If your ad platform, MMP and subscription backend disagree and nobody can say by how much or why, that gap is usually two or three of the causes above stacked together. Send us one week of the same campaign from all three, and we will take the difference apart in this order and tell you which number to budget on.
related: mobile-attribution-audit
---

An ad platform, a mobile measurement partner and a subscription backend such as RevenueCat count different things on different clocks, so their numbers for the same campaign never match exactly. E2E Apps reconciles them in a fixed order: definition, clock, population, then money, because each step only makes sense once the one before it is settled.

Teams usually start with money, because revenue is what they care about, and that is why the investigation takes weeks. A revenue gap can be a definition gap in disguise. Fix the earlier causes first and most of the later difference disappears with them.

## Step 1: Are they counting the same event?

Check what each tool calls a conversion before comparing a single number.

The common mismatches:

- **A trial mapped as a purchase.** The ad platform reports "purchases" that are trial starts, while RevenueCat counts only paid conversions.
- **A registration or onboarding step mapped as the main conversion,** sent from the app before any money changes hands.
- **Renewals counted in one tool and not another.** Renewals happen on the store's servers, so they only reach an MMP or ad platform if something sends them there. [Renewals happen while your app is closed](/blog/renewals-happen-while-your-app-is-closed) explains why.
- **Refunds and cancellations** removed from revenue in the backend but never sent anywhere else.
- **Duplicates,** where the same purchase is sent from the app's SDK and again from the server without a shared transaction ID.

Write the mapping down, tool by tool, in one table: the event name in each, what actually triggers it, and where it is sent from. Most gaps between "purchases" in an ad platform and payers in RevenueCat are explained by this table alone.

## Step 2: Are they using the same clock?

Same event, different dates. Ad platforms usually credit a conversion to the date of the click or impression. Subscription backends record the date the payment happened. MMPs can report by install date or by event date, depending on the report.

A seven-day trial started on the 28th of the month converts in the following month. In the backend it is next month's revenue; in a report by install date it belongs to this month's cohort. Compare a single week across tools and the same payments land in different weeks.

Line up the time zones too. A backend in UTC and an ad account in Pacific time disagree about which day a late-evening purchase belongs to.

## Step 3: Are they counting the same people?

Ad platforms count conversions the others can never see:

- **View-through conversions,** credited to an ad the person saw but did not tap.
- **Modelled conversions,** estimated where the platform could not observe the user directly.
- **Cross-device conversions,** where the ad was seen on one device and the purchase made on another.

The MMP applies its own attribution windows and rules, so it can give the same install to a different network, or to organic. The subscription backend credits no one: it records every payer, paid and organic alike.

So the ad platform's total for a campaign can legitimately exceed what the MMP attributes to that campaign, and both are smaller than the backend's total. A gap here is not an error. It is the platform reporting a population nobody else can observe, and it needs to be known, not fixed.

## Step 4: Is it the same money?

Only now compare revenue, in this order:

1. **Count first.** Same number of payments for the same cohort, before looking at value.
2. **Then value.** Gross or net of store commission? Before or after tax? Which currency, converted at which date's rate?
3. **Then payback by cohort.** Revenue per install cohort over time, from the backend, as the number of record.

A value gap with matching counts is almost always gross versus net, tax, or currency conversion.

## Which number should you budget on?

Your backend's revenue, by install cohort, for the money. The ad platform's numbers for comparing ad sets and creatives inside that platform, as a relative signal rather than as revenue.

The platform's own figures are what its bidding optimises on, so they are useful for asking which of two ad sets did better. They are not the number to decide how much the channel as a whole is worth. That decision waits for cohorts in the backend to mature.

When the four checks are done and a gap is still unexplained, that leftover is usually something broken in the setup itself, and finding it is what a [mobile attribution audit](/services/mobile-attribution-audit) is for.
