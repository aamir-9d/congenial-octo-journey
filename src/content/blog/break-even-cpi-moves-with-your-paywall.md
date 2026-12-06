---
title: Your break-even CPI moves every time the paywall changes
seoTitle: Break-even CPI moves with your paywall
kicker: The most you can pay for an install is set by what happens after it, so a better paywall raises the ceiling and a bid target set at launch quietly goes stale.
date: 2026-12-06
description: "How to calculate break-even CPI and break-even cost per trial for a subscription app, and why both move whenever the paywall or the price changes."
tag: Subscriptions
cta: >-
  If your trial or install targets were set at launch and the paywall has changed since, the ceiling has probably moved and nobody re-did the sum. Send us your price, your store's net share and your trial-to-paid by install cohort, and we will work out the break-even CPI and cost per trial you can actually bid to.
related: payback-calculator
---

Break-even CPI is the most you can pay for an install and still get the money back from that install's own revenue. E2E Apps calculates it from three numbers, and because two of them are set by your paywall, the ceiling moves every time the paywall does.

Most subscription apps set a cost target once, at launch, from a benchmark or from what the first week happened to cost. Then the paywall gets better, or the price changes, and the target stays where it was. The ad platform keeps hitting it, the dashboard looks fine, and the app either leaves half its room unused or starts buying installs it cannot afford.

## How do you calculate break-even CPI?

Multiply what a paying user is worth by the share of installs that become paying users.

**Break-even CPI = net revenue per payer × install-to-trial rate × trial-to-paid rate**

Net revenue per payer is what reaches you after the store's commission and any tax the store collects, over the period you are willing to wait for payback. If your payback window is one year, use first-year revenue only. Renewals you have not seen yet do not belong in a bid.

An illustrative example, not taken from any client:

| | Before | After a paywall change |
| --- | --- | --- |
| Net first-year revenue per payer | $40 | $40 |
| Install to trial | 10% | 10% |
| Trial to paid | 20% | 40% |
| **Break-even CPI** | **$0.80** | **$1.60** |

Nothing about the traffic changed. The paywall did, and the most you can pay for the same install doubled.

## What is the break-even cost per trial?

The same sum, one step later. If your campaigns optimise to trial starts, this is the number your target should be built from.

**Break-even cost per trial = net revenue per payer × trial-to-paid rate**

With the figures above, that is $8 per trial at 20% trial-to-paid, and $16 at 40%.

That is where a launch target goes wrong. An $8 trial target set when trial-to-paid was 20% leaves half the room unused once the paywall converts at 40%. The opposite also happens, and it is the expensive direction: scaling pulls in weaker users, trial-to-paid falls, and the platform keeps delivering trials at $8 while each one is now worth less than that.

## Where should trial-to-paid come from?

From your subscription backend, by install cohort, once the trial window has closed. Not from the ad platform, and not from the last seven days.

The ad platform sees the trial start. It does not see whether the trial converted, unless you send that back, and even then it reports by the date it received the event, not the date the user installed. A seven-day trial started on the 30th converts in the next month's numbers.

So the reliable figure is: users who installed in a given week, how many started a trial, and how many of those trials became a first payment. Read it only for weeks whose trials have all resolved. Our [subscription revenue tracking](/services/subscription-revenue-tracking) work starts there, because every target downstream depends on it.

## How does price change the ceiling?

The price sets net revenue per payer, so it moves break-even CPI directly. For an annual plan sold up front:

**Maximum CPI = annual price × your share after commission × install-to-paid rate**

Your share depends on the store, the market and your programme. For subscriptions, Apple says you receive [70% in a subscriber's first year of paid service and 85% after that](https://developer.apple.com/app-store/subscriptions/), and members of the [App Store Small Business Program](https://developer.apple.com/app-store/small-business-program/) pay a reduced 15% commission. Google Play's subscription fee now differs by market and by how much you earn, so read its [service fees page](https://support.google.com/googleplay/android-developer/answer/112622) for the markets you sell in. For a payback window of one year, use the first-year share.

An illustrative example for a $49.99 annual plan where 4% of installs pay:

| Your share after commission | Net per payer | Maximum CPI |
| --- | --- | --- |
| 70% | $34.99 | $1.40 |
| 85% | $42.49 | $1.70 |

Two cautions before you raise a price to raise the ceiling. A higher price usually converts worse, so the test is whether conversion falls by less than the price rose, measured on your own users. And use install-to-paid from your own data, not a trial benchmark from someone else's app.

## When should the target be reset?

Every time one of its inputs moves:

1. **The paywall changes.** Design, copy, plan order, the trial offer. Wait for the first cohorts after the change to resolve, recalculate, then move the target.
2. **The price changes,** in any market you buy traffic in.
3. **Before a budget increase.** Scaling changes who you reach. Recalculate first, so the platform scales against the right ceiling.
4. **The store's share changes,** for example when you join or leave a reduced-commission programme.

Move the target in steps rather than all at once; an automated campaign treats a large change as new instructions and relearns, which [costs money of its own](/blog/the-learning-period-is-a-line-in-your-budget).

To see how these inputs turn into a payback day rather than a single ceiling, put your own numbers into the [payback calculator](/payback-calculator).
