---
title: Web-to-app, and how a Smart Script carries the ad click from your website into the app
seoTitle: Web-to-app and the AppsFlyer Smart Script
kicker: Sending ad traffic to your website before the app store keeps more of the revenue and lets you tag the user from the very first click. Here is why it matters most on iOS, and how an AppsFlyer Smart Script stops those installs being counted as organic.
date: 2026-12-01
description: "Why web-to-app matters, especially on iOS, and how the AppsFlyer Smart Script carries campaign data from your website through the store into the app."
tag: Web-to-app
author: aamir
cta: >-
  If your website has App Store and Google Play buttons and your web campaigns still show up as organic installs, send us the site address and your OneLink template. We will tell you whether a Smart Script is running for real visitors, what it passes, and what the install records in AppsFlyer will say.
related: mobile-attribution-audit
---

Web-to-app tracking follows a person from an ad, through your website, into your app, so the install and the payment are credited to the campaign that started them. E2E Apps sets it up with the AppsFlyer Smart Script, and this is how it works.

A user sees your ad, taps it, and lands on your website. They read, compare a plan or two, and tap "Download on the App Store". A few minutes later they open the app.

In your attribution tool, that person is usually organic. The ad that started it, the campaign, the keyword: gone. The store button on the website was a plain link, the store passed nothing on, and the app had no way to know where the person came from.

Done properly, web-to-app is one of the most useful things a subscription app can set up, and on iOS it is often the clearest view of paid traffic you have.

## Why send ad traffic to the web first?

Because a payment on your website keeps more of the money, the ad click is measured on a page you control, and the offer can be tested before anyone reaches a store.

**You keep more of each payment.** Inside the app, a subscription goes through the store, and the store takes its cut. Apple keeps [30% of an auto-renewing subscription in its first year and 15% after](https://developer.apple.com/app-store/subscriptions/) (15% from the start for members of the [App Store Small Business Program](https://developer.apple.com/app-store/small-business-program/)). Google Play's service fee changed in 2026: for users in the US, the EEA and the UK who install from 30 June 2026, [subscriptions carry a 10% fee plus a 5% billing fee](https://support.google.com/googleplay/android-developer/answer/112622), and elsewhere the long-standing 15% still applies. A purchase made on your website pays no store fee, only your payment processor's, which for a standard US card on [Stripe is 2.9% plus 30 cents](https://stripe.com/pricing).

The rules on sending iOS users from the app to the web are moving too. Apple's [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) now allow apps on the US storefront to include buttons and links to buy elsewhere. Whether Apple may charge any commission on those purchases is still being decided in court, with the [Supreme Court hearing the case on 11 January 2027](https://www.supremecourt.gov/search.aspx?filename=/docket/docketfiles/html/public/25-1311.html). Plan for web payments; do not plan on the fee question being settled.

**You measure the click on your own page.** When the ad sends people to your website, the click lands somewhere you control. Your page can read the campaign tags and the click IDs that the ad platform attached, and keep them, from the first second of the visit. Google attaches a `gclid` to a normal web click and a [`gbraid` to a web click that ends in an iOS app](https://support.google.com/analytics/answer/11367152). Nothing about that depends on what the user later answers to Apple's tracking prompt.

**You can test before the store.** A landing page can explain the product, show the price, and filter out people who would never subscribe, before anyone downloads anything. That is cheaper to change than an app release.

## Why does web-to-app matter most on iOS?

On iOS, the app can only use the advertising identifier if the user allows tracking. Most do not. AppsFlyer reports that [about 40% of users who see the prompt allow tracking, and about 30% overall](https://www.appsflyer.com/blog/measurement-analytics/att-opt-in-measurement) once you count those who are never shown it. For the rest, an install cannot be tied to the ad click one to one.

Web-to-app changes where the measurement starts. The ad click arrives on your website, with its campaign tags and its click ID, before any prompt exists. If the user then pays on the web, the whole path from click to payment is on your own site and can be reported back to the ad platform as a web conversion. If the user goes to the App Store instead, the click on your website is still recorded with everything it carried, and the install is matched to it, as the next sections explain.

Be clear about one limit. When AppsFlyer matches a website click to an iOS install without the advertising identifier, [it uses probabilistic modelling](https://support.appsflyer.com/hc/en-us/articles/207447053): an aggregate, campaign-level match, made within a short window and not based on unique IDs. It is good enough to tell which campaigns drive installs. It is not a per-user record, and nobody should sell it to you as one.

> **Want web-to-app set up for you?** We set up the website side (the Smart Script, the store buttons, the click IDs and the consent rules), and we show you the clicks and installs arriving in AppsFlyer before we hand it over. [Tell us about your app and website](/#contact).

## What does the AppsFlyer Smart Script do?

It turns the plain store buttons on your website into OneLinks that carry the visitor's campaign details, so the install is credited to the campaign instead of being counted as organic.

A store button on a website is just a link to the App Store or Google Play. The store does not pass your campaign tags on to the app. Without something in between, every install that came through your website looks the same: organic, or "website" at best.

AppsFlyer's answer is a OneLink: a link that records the click with its campaign details, then sends the user on to the right store. The **Smart Script** is a small script on your website that builds that OneLink for each visitor, from whatever arrived on the landing page URL. AppsFlyer describes it as something that [can be set up by the marketer in Google Tag Manager](https://support.appsflyer.com/hc/en-us/articles/360000677217), without a developer changing the site.

## How does the Smart Script work, step by step?

1. **The ad click lands on your page** with its tags on the URL: `utm_source`, `utm_campaign`, `utm_medium`, and click IDs such as `gclid` or `fbclid`.
2. **The Smart Script reads them** and [maps each one to a OneLink parameter](https://support.appsflyer.com/hc/en-us/articles/4413588932241): the media source (`pid`), the campaign (`c`), and the channel, ad set and ad. Click IDs go into the spare `af_sub1` to `af_sub5` fields so they appear in AppsFlyer's raw data. The media source is mandatory; with nothing on the URL, the script falls back to a default you choose, such as `website`.
3. **It builds a OneLink URL** for this visitor, through its `generateOneLinkURL` function.
4. **The store buttons are switched to that URL.** Until this happens, nothing reaches AppsFlyer. The script itself sends no event; the click on the rewritten button is what gets recorded.
5. **The visitor taps the button.** AppsFlyer records the click with every parameter, then forwards the visitor to the App Store or Google Play.
6. **The app opens for the first time**, and the AppsFlyer SDK in the app matches the install to that click: on Android through the store's install referrer, on iOS through the modelling described above.
7. **The install appears under your media source and campaign**, not as organic.

For desktop visitors, who cannot install a phone app from the page they are on, the script can draw a QR code carrying the same OneLink (`displayQrCode`), so the phone that scans it is attributed to the same campaign.

## How do you set up a Smart Script in Google Tag Manager?

We set up a Smart Script as four pieces in Google Tag Manager. If GTM itself needs setting up, our [Google Tag Manager post](/blog/google-tag-manager-meta-and-google-ads) covers it.

**1. Keep the campaign details for the whole visit.** A small tag stores the campaign tags and click IDs in first-party cookies when the visitor lands. The Smart Script reads the current page's URL, so without this, a visitor who lands on one page and taps "Download" on another arrives as `website` with nothing else.

**2. The Smart Script itself.** It takes the media source from `pid` or `utm_source` and the campaign from `c` or `utm_campaign`, and falls back to the stored cookies when the URL is bare. Each click ID gets one fixed slot (for example `gclid` in `af_sub1`, `fbclid` in `af_sub2`, `ttclid` in `af_sub3`), and the defaults are real names, never empty.

**3. A link updater.** It replaces every App Store, Google Play and existing OneLink button on the page with the generated URL, on every device, as soon as the URL exists, and again for buttons that appear later. It records one impression, so AppsFlyer can show views as well as clicks.

**4. A click event for your other tools.** GA4 and the ad platforms count "app store click" on the OneLink domain as well as on the store domains, so their reports do not break once the buttons have been rewritten.

All four respect the consent banner: they wait for the permission your regions require, and only then run.

## What goes wrong in Smart Script setups?

These come up again and again when we review existing setups. Each one quietly sends installs back to organic.

- **The script never runs for real visitors.** The GTM snippet is missing from the site, only half of it is installed, or the tag waits for a consent that the banner never sends. In GTM everything looks configured; on the live site, nothing happens. Of all the faults on this list, this is the one we find most often.
- **The Google click ID is never captured.** The setting that puts `gclid` into an `af_sub` field is written as if it were a URL parameter name, so the script looks for a parameter that never exists.
- **Only the landing page counts.** The visitor lands on the pricing page with full campaign tags, browses, and taps "Download" two pages later. Without the cookie step, the install arrives as `website`.
- **Click IDs in the wrong slots.** The script and the link updater write different click IDs into the same `af_sub` field, so one overwrites the other.
- **Mobile only, and late.** The buttons are rewritten only on phones, and only after a delay of several seconds. Desktop visitors and fast tappers go unattributed.
- **Defaults that mean nothing**, such as a media source of `undefined`, or a Google Ads source name spelled differently from the one AppsFlyer expects.
- **Reports that break after the fix.** A GA4 event that fired on clicks to `apps.apple.com` stops counting the moment the buttons point to a OneLink instead.

Each of these takes minutes to fix once found. The hard part is checking the live site, not the container.

> **Not sure your Smart Script is doing anything?** Send us your website and OneLink template. We will tap through it on a phone and a desktop and tell you what AppsFlyer receives. [Ask us to check it](/#contact).

## How is the payment measured after web-to-app?

Web-to-app does the most when the money is measured too. If the user subscribes on your website, report that purchase to the ad platform and to AppsFlyer from your server, with the same click details you kept at the start, so the campaign that earned it gets the credit. If they subscribe in the app, the store's server notifications carry the renewals your SDK never sees. Either way, the subscription has to reach the platforms once, with its value, and not twice. That is the work behind [subscription revenue tracking](/services/subscription-revenue-tracking).

## A web-to-app checklist

- The store buttons on your live site point to a OneLink, not straight to a store, on phone and desktop.
- A test click from a URL with `utm_source` and `utm_campaign` shows up in AppsFlyer's raw data with those values, and with your click ID in its `af_sub` slot.
- A visitor who lands on one page and taps "Download" on another keeps their campaign.
- Desktop visitors get a QR code or a link sent to their phone.
- GA4 still counts store clicks after the buttons changed.
- The scripts wait for the consent your regions require.
