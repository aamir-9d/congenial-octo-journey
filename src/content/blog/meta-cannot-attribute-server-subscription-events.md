---
title: Meta receives your subscription events but credits none of them to an ad
seoTitle: Meta gets subscription events but credits no ad
kicker: Server-sent subscription events can arrive in Meta every day and still never be attributed, because they reached Meta without the identifiers it matches on. Three checks find it before you pick an optimisation event.
date: 2026-12-06
description: "Why subscription events sent to Meta from a server, such as RevenueCat, can arrive without being attributed to any ad, and the three checks that find it."
tag: Analytics
cta: >-
  If Meta shows your subscription events arriving but your campaigns report few or none of them, the events are probably reaching Meta without the identifiers it attributes on. Send us your RevenueCat or server integration settings and a screenshot of the event in Events Manager, and we will tell you which identifier is missing and where to add it.
related: event-tracking-plan
---

Meta can receive a subscription event from your server every day and still credit none of them to an ad, because an event without the right identifiers can be counted but not matched to anyone who saw an ad. E2E Apps checks three things before any subscription event is chosen as what a campaign optimises toward: how it arrives, whether it is attributed, and whether the sender is set up to include the identifiers.

The symptom is easy to miss. Events Manager shows the subscription event arriving on iOS and Android. The campaign reports show few or none. Nothing looks broken, because receiving the event and attributing it are two different things.

## Why are server events harder to attribute than SDK events?

Because the server does not know who the user is to Meta unless the app tells it.

An event logged by Meta's SDK inside the app is sent from the device, along with what the SDK can read there. A renewal or a trial conversion happens on the store's servers, so subscription tools such as RevenueCat send it to Meta from their own server instead. That server only has the identifiers the app collected and passed to it earlier.

For app events sent through Meta's [Conversions API](https://developers.facebook.com/docs/marketing-api/conversions-api/app-events), the identifiers that tie an event to a person include the anonymous ID Meta's SDK creates (`anon_id`) and the device's advertising ID (`madid`). Meta lists both as optional fields, so an event without either is still accepted. It is simply much harder to match to anyone.

## Check 1: How does the event arrive?

Find out whether each subscription event reaches Meta from the app's SDK or from a server, and if from a server, which one. Write it in the tracking plan next to the event.

Events from the SDK carry the device's context with them. Events from a server carry only what the sender attached. If the same event arrives both ways, both copies need the same event ID so Meta can drop the duplicate.

## Check 2: Is it attributed, or only received?

Look at attributed results, not received events. Events Manager shows that an event arrived. Ads Manager and the Insights API show whether any of those events were credited to an ad.

If an event arrives daily but campaigns never report it, it is reaching Meta without what Meta needs to connect it to an ad.

## Check 3: Is the sender set up to include the identifiers?

For RevenueCat's [Meta Ads integration](https://www.revenuecat.com/docs/integrations/attribution/meta-ads), the setup lives in two places.

**In the RevenueCat dashboard,** the fields depend on how events are sent. The Conversions API route asks for a dataset ID and an access token; the App Events route asks for the Meta App ID and a client token. An empty or wrong field means nothing is delivered at all.

**In the app,** RevenueCat's SDK has to collect the identifiers before any purchase: `collectDeviceIdentifiers()` and `setFBAnonymousID(...)` with the anonymous ID from Meta's SDK. On iOS, `collectDeviceIdentifiers()` should be called again after the user answers the tracking prompt, so the advertising ID is captured once it exists.

RevenueCat states which customer attributes must be set for it to attempt delivery to Meta. On iOS, that is the Meta anonymous ID or the advertising ID, together with a tracking status of authorised, unless you turn on the Conversions API setting that sends events without tracking consent. On Android, it is the Meta anonymous ID or the Google advertising ID. RevenueCat treats an empty or zeroed advertising ID as missing.

Open a few recent paying customers in RevenueCat and look for those attributes. If they are empty, the app is not collecting them, and fixing the integration settings will not help.

## What should you optimise on until it is fixed?

The deepest event that is actually attributed. If subscription events are not reaching campaigns, optimising toward them gives the bidding almost nothing to learn from. Optimise on an event that is attributed, such as installs or an in-app event logged by the SDK, until the identifiers are flowing and the subscription event shows up in campaign results.

Then change over deliberately. A new optimisation event means the delivery system has to learn again, so confirm the event is attributed in campaign results first, and only then move spend onto it.

Deciding which events go where, and from which source, is what an [event tracking plan](/services/event-tracking-plan) sets down. If the event you want to send is a qualified trial rather than every trial start, [the trials switched off on day one](/blog/trials-switched-off-on-day-one) explains why.
