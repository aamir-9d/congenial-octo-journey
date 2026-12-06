---
title: The trials switched off on day one, and why your ad platform never sees them
seoTitle: Day-one trial cancellations your ads never see
kicker: Two campaigns can buy trials at the same price and end up paying very different amounts per subscriber. The difference shows up within a day, in your subscription backend, not in the ad platform.
date: 2026-12-06
description: "Why the share of trials that turn off auto-renew on day one predicts cost per subscriber, where to find it, and how to send a qualified-trial event instead."
tag: Subscriptions
cta: >-
  If your campaigns optimise to trial starts and nobody is watching how many of those trials are switched off the same day, two campaigns at the same cost per trial can be very different businesses. Send us a month of trial events by campaign from your subscription backend, and we will show you which campaigns' trials are cancelled early and what that does to cost per subscriber.
related: subscription-revenue-tracking
---

The share of free trials that turn off auto-renew within a day of starting is one of the earliest signals of what a campaign's subscribers will cost, and the ad platform never sees it. E2E Apps puts it next to cost per trial for every campaign, and where the volume allows, sends a qualified-trial event that only fires for trials still set to renew.

A trial start looks the same to the ad platform whether the person meant to pay or meant to try the app for free and leave. The difference shows up minutes or hours later, in the store's settings, where nothing on the ad side can see it.

## Why do some trials cancel on the first day?

Because many people start a trial with no intention of paying, and switch off renewal straight away so they cannot be charged by mistake. The trial keeps running until its end date either way, so turning off renewal costs them nothing.

Some campaigns attract far more of these people than others: audiences hunting for free tools, creatives that promise the paid feature for free, placements that reward the click rather than the need. A campaign can deliver trials at the target price while most of them are already switched off.

## How much does it change cost per subscriber?

A lot, for two campaigns that look identical on the ad side. An illustrative example, not from any client, with both campaigns buying 1,000 trials at $12 each and 55% of the trials still set to renew converting to paid:

| | Campaign 1 | Campaign 2 |
| --- | --- | --- |
| Cost per trial | $12 | $12 |
| Trials | 1,000 | 1,000 |
| Auto-renew off on day one | 30% | 60% |
| Trials still set to renew | 700 | 400 |
| Paid at 55% | 385 | 220 |
| **Cost per subscriber** | **$31.17** | **$54.55** |

The ad platform reports the same result for both. The backend knows by the next day that one of them costs 75% more per subscriber.

## Where does the signal come from?

From the store, through your subscription backend:

- **App Store.** Apple's App Store Server Notifications send [`DID_CHANGE_RENEWAL_STATUS`](https://developer.apple.com/documentation/appstoreservernotifications/notificationtype) with the subtype [`AUTO_RENEW_DISABLED`](https://developer.apple.com/documentation/appstoreservernotifications/subtype) when auto-renew is turned off. Apple notes the same subtype is sent when the App Store turns renewal off after a refund request.
- **Google Play.** Real-time developer notifications send [`SUBSCRIPTION_CANCELED`](https://developer.android.com/google/play/billing/rtdn-reference) when the user cancels. If the user accepts a retention offer instead, the subscription is not cancelled and a different notification arrives.
- **RevenueCat.** A free trial starts as an [`INITIAL_PURCHASE` event with `period_type` `TRIAL`](https://www.revenuecat.com/docs/integrations/webhooks/event-types-and-fields), and turning off renewal sends a `CANCELLATION` event. A `cancel_reason` of `UNSUBSCRIBE` marks a user's own decision, but RevenueCat says the field is not always included, so do not depend on it alone.

The measure itself is simple: of the trials that started on a given day from a given campaign, how many had renewal switched off within 24 hours.

## How do you use it?

Put it in the campaign table next to cost per trial. Two columns side by side, cost per trial from the ad platform and day-one switch-off rate from the backend, are enough to see which campaigns are buying trials and which are buying subscribers.

A campaign with a high switch-off rate is a reason to stop scaling it now, before its trial window closes and the payment numbers confirm what the first day already showed.

Then compare like with like: the same app, the same trial length, the same countries. Switch-off rates differ by market and by offer, so a fair comparison is between campaigns that sell the same thing to similar people.

## Should you optimise on a qualified trial instead?

If the volume supports it, yes. Instead of sending the trial start as the conversion, send a separate event, for example `trial_qualified`, only for trials that are still set to renew 24 hours after they started. Ad platforms then learn from the trials that tend to pay, not from every trial.

Two things to check first:

1. **Volume.** A qualified-trial event fires less often than a trial start. Make sure each campaign still sends enough of them for its bidding to learn. If it does not, keep optimising on trial starts and use the switch-off rate to judge campaigns instead.
2. **Delivery.** An event sent from your server reaches an ad platform only if it carries the identifiers that platform needs for attribution. For Meta, [the server event that arrives but is never attributed](/blog/meta-cannot-attribute-server-subscription-events) explains what to check.

The event also arrives a day late by design. That delay is the price of a better signal, and for most subscription apps it is worth paying. Setting up these events, and getting them to every ad platform, is part of our [subscription revenue tracking](/services/subscription-revenue-tracking) work.
