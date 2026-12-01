---
title: Google Tag Manager for app marketers, and how to set up Meta and Google Ads in it
seoTitle: Google Tag Manager setup for Meta and Google Ads
kicker: One container decides which tags run, when, and with whose consent. Here is why it is worth setting up properly, the order we build it in, and how the Meta and Google Ads tags go in without double-counting a single conversion.
date: 2026-12-01
description: "Why Google Tag Manager matters, and how to set up the Google Ads and Meta tags in it: consent first, one tag per conversion, and no double counting."
tag: Analytics
author: aamir
cta: >-
  If your website already has a GTM container and you are not sure which tags fire, twice, or before consent, send us view access and the list of conversions you report on. We will tell you what each tag does today, what is counted twice, and what the clean container should look like.
related: event-tracking-plan
---

Google Tag Manager (GTM) is one container on your website that loads every marketing and analytics tag, and decides when each one runs and with what consent. This guide from E2E Apps covers why to set it up and how to add Google Ads and Meta to it without counting a conversion twice.

Every ad platform asks for a piece of code on your website. Google Ads wants its tag, Meta wants its pixel, TikTok wants its own, and analytics wants another. Pasted straight into the site, each one needs a developer, a release, and a guess about whether it still works three months later.

Google Tag Manager puts all of them in one container. The website loads the container once, and everything else is set up, tested and published from GTM's own screens. That is the whole idea, and it is why almost every growth team ends up with one.

It is also why the container becomes the place where measurement quietly goes wrong. We regularly open containers in which the same purchase is counted twice, tags fire before the visitor has agreed to anything, and a test setting from launch day is still live. None of that shows up as an error. It shows up as numbers that do not agree.

## Why set up Google Tag Manager?

So that every tag lives in one place, changes go live without a developer, each change can be previewed and rolled back, and consent is enforced once for every tag.

**One place for every tag.** The site carries one snippet. Adding Meta, Google Ads or a new analytics event is a change in GTM, not a change to the website's code.

**Changes without a release.** A marketer can add a conversion on Tuesday without waiting for the next sprint. This is the reason teams adopt it, and also the reason it needs rules: anyone with publish rights can change what every platform is told.

**A preview before anything goes live.** GTM's Preview mode shows which tags fire on each page and click, and with what values, before the change is published.

**A history of every version.** Each publish is a numbered version. When a number moves, you can see what changed in the container that day, and roll back.

**Consent in one place.** The consent banner tells GTM what the visitor allowed, and every tag can be told to wait for the right permission. Doing that tag by tag in the site's code is how sites end up firing ads tags before anyone said yes.

> **Want this set up for you?** We build GTM containers for app and subscription businesses: consent, Google Ads, Meta, GA4 and, if you have an app, the web-to-app links. [Tell us about your site](/#contact) and we will reply with what it needs.

## What do you need before building a GTM container?

Gather these first. Most broken containers were built tag by tag, as each request came in, without them.

- **Every domain the visitor passes through**: the main site, any app or checkout subdomain, and the payment provider.
- **Who will install the snippet**: a developer, or an admin in WordPress, Webflow, Shopify or Framer.
- **Your consent tool and the regions you sell to.** Visitors from the European Economic Area and the UK need ads and analytics storage to start as denied.
- **The platform IDs**: the GA4 measurement ID, the Google Ads conversion ID and one label per conversion action, the Meta pixel ID, and any others.
- **The conversions you actually report on**, named once and used everywhere: for example `generate_lead`, `sign_up` and `purchase`, which are among [GA4's recommended event names](https://support.google.com/analytics/answer/9267735), with value, currency and an order ID on purchases.
- **Whether there is an app.** If there is, the store buttons on the website need the web-to-app setup in [our post on the Smart Script](/blog/web-to-app-and-the-appsflyer-smart-script).

## How should the GTM snippet be installed?

GTM gives you two pieces of code: a script for the page `<head>` and a `<noscript>` part for just after the opening `<body>`. Install both, and install them once.

Three install mistakes come up again and again:

- **Only the `<noscript>` part installed.** The container then never runs for anyone with JavaScript, which is everyone. GTM's own screens look perfect, because the container itself is fine.
- **The container loaded twice**, once by the theme and once by a plugin. Every tag fires twice.
- **The same IDs also hard-coded on the page.** If the developer added the Google tag or the Meta pixel directly and GTM adds them as well, every page view and conversion is counted twice. Pick one source for each ID, and make it GTM.

## Consent mode in Google Tag Manager

The consent banner's tag runs on **Consent Initialization - All Pages**, before anything else. It sets the defaults, then updates them when the visitor chooses.

Under Google's Consent Mode, four signals matter for ads and analytics: `ad_storage`, `ad_user_data`, `ad_personalization` and `analytics_storage`. For visitors in the EEA, Google requires you to [collect consent and pass these signals](https://support.google.com/google-ads/answer/13695607) for ads measurement and personalisation. For the EEA and the UK, start all four as denied. Elsewhere, follow your own policy, but never default everything to granted everywhere just to make the numbers look healthier.

Then give every marketing tag (Meta, TikTok, LinkedIn and the rest) an additional consent requirement of `ad_storage`, and check that no tag also has a second "All Pages" trigger that bypasses the wait. That second trigger is the most common way a consent setup is defeated without anyone noticing.

## Google Ads conversion tracking in GTM

Google Ads needs three pieces, in this order.

**1. The Google tag.** One tag with your Google Ads ID (it starts `AW-`), firing on **Initialization - All Pages**. If you use GA4 as well, it has its own Google tag with the measurement ID.

**2. The Conversion Linker.** It [stores the ad click information](https://support.google.com/tagmanager/answer/7549390) on your own domain so that a conversion later in the visit can be credited to the click. A Google tag that runs on every page [already includes it](https://support.google.com/google-ads/answer/13262500); if you add a separate Conversion Linker tag, put it on **All Pages**, never on a button click, and keep its cross-domain list to your production domains.

**3. One conversion tag per conversion action.** In Google Ads, the account has one [conversion ID and each conversion action its own label](https://support.google.com/tagmanager/answer/6105160). Create one Google Ads Conversion Tracking tag for each action, fired by the event that means the conversion happened (for example a `purchase` event pushed by the checkout), not by a page view that can be reloaded. On purchases, pass the order or transaction ID, so a repeat fire is not counted twice, and pass the value and currency.

**Enhanced conversions** add a hashed copy of the email or phone number the visitor typed, so Google can match more conversions to clicks. It is [switched on in the Google tag](https://support.google.com/google-ads/answer/13262500) ("Allow user-provided data capabilities"), with the data supplied by a user-provided data variable in GTM. Set it up for the same Google Ads account the conversion belongs to; mixing accounts is a quiet way for it to do nothing.

## Meta Pixel and Conversions API in GTM

Meta has two halves: the pixel in the browser and the Conversions API from a server. Use both, and make them agree.

**The pixel.** Meta says its pixel [works in most tag managers](https://developers.facebook.com/docs/meta-pixel/get-started). Add it through a tag template in GTM, with your pixel ID, firing the base page view on every page once consent allows it. Then add one tag per standard event you report on, such as `Lead`, `CompleteRegistration` or `Purchase`, each fired by the matching event from your site, with value and currency on purchases.

**An event ID on every event.** Give each browser event an ID that is unique to that action, for example from a "unique event ID" variable. This is what lets Meta recognise the same purchase when it arrives twice.

**The Conversions API.** Browsers block and drop a share of pixel events. The Conversions API sends the same events from a server, so they arrive anyway. The usual GTM route is a [server-side container](https://developers.facebook.com/documentation/ads-commerce/conversions-api/guides/gtm-server-side): the website sends its events to your server container on a subdomain such as `sst.yoursite.com`, and the server container passes them to Meta. Send the **same event name and the same event ID** that the browser pixel sent. Meta [treats two events as one when their ID and name match](https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/), within 48 hours, and keeps one. Without the shared ID, every server event is counted on top of the browser one.

Two server-side habits to keep: never leave a test event code in production (it routes real conversions into Meta's test view), and do not leave idle server containers running and billing after a project ends.

> **Need the Conversions API working without double counting?** We set up the pixel, the server container and the deduplication, and we show you the matched events in Meta before we call it done. [Ask us to set it up](/#contact).

## What to check before publishing a GTM container

Every time, not just the first time:

1. **Open Preview** on desktop and with a phone-sized screen. Each tag should fire once, on the right event, and only after the right consent. Test once declining and once accepting.
2. **Look at the network requests.** The Google Ads, GA4 and Meta requests should carry the right IDs, values and event ID.
3. **Use each platform's own checker**: GA4 DebugView, Meta's Test Events (then remove the test code), Google Ads tag diagnostics.
4. **Publish with a version name and a note** that says what changed and why. Delete stale workspaces.
5. **Compare the numbers after a day or two** across GA4, Google Ads and Meta. They will never match exactly, but a gap of double means something is firing twice.

## What goes wrong in GTM containers?

Across the containers we review, the same handful of problems account for most of the wrong numbers:

- A conversion counted twice, because the tag is both hard-coded on the site and in GTM, or because the browser pixel and the Conversions API send different event IDs.
- Marketing tags firing before consent, through a second trigger nobody remembers adding.
- A staging or test site sending real conversions, because the staging host is blocked on some conversion tags and not others.
- Event names built from page text, such as "Clicked {{Click Text}}", which turn one action into hundreds of event names that no report can group.
- Personal data, such as an email address, written into a cookie or browser storage by a custom tag.
- Templates and server containers left behind after the tags that used them were removed.

Each of these is a few minutes to fix once found. Finding them is the work.

## A GTM naming convention that pays for itself

Name everything so the next person can read the container without you. A pattern that works: `Platform - Type - Detail` for tags (`GA4 - Event - generate_lead`, `Meta - Event - Lead`, `Ads - Conversion - purchase`), `CE - event_name` for custom event triggers, and `DLV -` for data layer variables, with one folder per platform.
