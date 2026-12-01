---
title: Why an install arrives without the advertising ID after the user said yes
seoTitle: ATT allowed, but the install has no IDFA
kicker: The user tapped Allow, yet the install reached your MMP with no advertising identifier. The cause is almost always order and waiting time, and every part of it can be tested before release.
date: 2026-11-28
description: "The user tapped Allow on the ATT prompt, yet the install has no IDFA. Why the SDK sent first, and how to set the wait and test every answer."
tag: iOS
cta: >-
  If installs from users who allowed tracking are still reaching your MMP without the advertising identifier, the fix is usually a few lines of start-up order and one timeout value, but finding which flow sends early takes a proxy and a test device. Send us the start-up code and the ATT settings you use, and we will tell you where the install leaves before the answer.
related: att-consent-timing
---

A user installs the app, sees Apple's tracking prompt, and taps Allow. The status on the device is authorised. Yet the install your MMP recorded has no advertising identifier attached, so it cannot be matched on that identifier at all.

Nothing in the logs looks broken. The SDK started, the install was sent, the prompt appeared and was answered. All of it happened, just in the wrong order.

## The install left before the answer

Apple's rule is simple. On iOS 14.5 and later, the [advertising identifier](https://developer.apple.com/documentation/adsupport/asidentifiermanager/advertisingidentifier) returns all zeros until the app has requested tracking authorisation and received it. Before the user answers, there is no identifier to send.

An MMP SDK, left to its defaults, does not know a prompt is coming. It starts, records the first launch, and sends it. If that happens a few seconds before the user taps Allow, the install record is built from what was available at that moment, which is everything except the identifier. The answer arrives afterwards and has nothing to attach to.

So "consent granted, no IDFA" is rarely a consent problem. It is a race between two things in your start-up code, and the SDK won it.

## Three moving parts

The result depends on three things working together. Get any one wrong and the other two do not save you.

**When the prompt is shown.** Some apps ask at launch. Others ask after onboarding, a sign-up screen or a paywall. The later the prompt, the longer the SDK has to hold the install back, and the more flows there are in which the prompt might not appear at all.

**How long the SDK waits.** Each of the three main MMPs has a setting that makes the SDK hold its first send until the ATT status is known or a timeout runs out. If the timeout ends before the user answers, the SDK sends without the identifier. The wait has to cover the real time between launch and the prompt being answered, not the time it takes on a developer's phone.

**Whether the app is active when it asks.** Apple's documentation for [requestTrackingAuthorization(completionHandler:)](https://developer.apple.com/documentation/apptrackingtransparency/attrackingmanager/requesttrackingauthorization(completionhandler:)) lists the cases in which the system does not show the prompt and runs the completion handler immediately instead. One of them is when the app's state is anything other than `UIApplicationStateActive`. A request made too early in start-up, or while a system sheet is covering the app, can return without asking anyone. The same page lists the other silent cases: tracking restricted on the device, "Allow Apps to Request to Track" turned off in Settings, a request already pending, and a call from an app extension.

Apple also documents a quieter outcome. If the system dismisses the prompt without a decision, the status is [notDetermined](https://developer.apple.com/documentation/apptrackingtransparency/attrackingmanager/authorizationstatus/notdetermined), and the app needs to ask again to get an answer. An SDK waiting on a decision that never came will simply time out.

## How each MMP handles the wait

The settings have different names and slightly different behaviour. Read your own SDK version's documentation before changing anything; these are what the public docs say today.

**AppsFlyer.** The iOS integration guide uses [`waitForATTUserAuthorization(timeoutInterval:)`](https://dev.appsflyer.com/hc/docs/integrate-ios-sdk), called in `applicationDidBecomeActive` before `start`. The guide says to call it only if the app really calls `requestTrackingAuthorization` somewhere. For the timeout, it gives two examples: 60 seconds should be enough when the prompt appears at launch, and 120 seconds when it appears after a tutorial that takes about two minutes.

**Adjust.** There are two mechanisms. The older one is [`attConsentWaitingInterval`](https://dev.adjust.com/en/sdk/ios/features/att), which delays sending for up to 360 seconds. After the timeout ends or the user answers, the SDK sends everything it recorded during the delay. If the user closes the app before either happens, the timeout restarts on the next open.

The newer one is [First Session Delay](https://dev.adjust.com/en/sdk/ios/features/first-session-delay), available from SDK 5.3.0. You enable it on the config with `enableFirstSessionDelay()`, and the SDK holds the first session in memory and sends nothing until you call `Adjust.endFirstSessionDelay()`. Showing the ATT dialog and acting on the answer is listed as a supported action during the delay. Adjust says it can replace the waiting interval, and that if both are set, the delay takes precedence and the interval is ignored.

First Session Delay has one sharp edge. Adjust's page says that if the delay is not ended during the app's runtime, delayed calls are lost on restart and the next launch starts as a delayed first session again. In practice that means ending the delay on every path: allowed, denied, restricted, prompt never shown, and a timeout of your own for the user who leaves the prompt on screen and walks away.

**Singular.** The SDK's config exposes `waitForTrackingAuthorizationWithTimeoutInterval`. Singular's public [iOS sample app](https://github.com/singular-labs/ios-sample-app/blob/master/ios-sample-app/ios-sample-app/AppDelegate.m) sets it to 180, with the comment that this delays sending events for up to three minutes or until tracking is authorised. As with the others, the value has to match where your prompt actually sits.

In all three cases, the wait only helps if it is set before the SDK starts. A correct timeout configured after `start` changes nothing for the install that has already been sent.

If you are choosing between asking at launch and asking later, our [ATT and consent timing page](/services/att-consent-timing) sets out the order step by step and the trade-off between the two positions.

## Test it before release

None of this shows up in a simulator. Apple's documentation says the advertising identifier returns all zeros in Simulator regardless of settings, so the test that matters runs on a real device, with a network proxy so you can see when the MMP's first request actually leaves.

Run each of these on a fresh install:

1. **Allow.** The first MMP request should leave after you tap Allow, and the install should carry the identifier.
2. **Ask App Not to Track.** The install should still be recorded, with no identifier and a denied status.
3. **Leave the prompt on screen.** Wait past your timeout. The install should be sent once the wait ends. Nothing should be lost.
4. **Quit while the prompt is showing.** Kill the app, relaunch, and confirm the install is still recorded. This is the case First Session Delay can lose if the delay is not ended on every path.
5. **Open from a deep link.** A cold start from a link often takes a different route through start-up. The SDK should wait the same way, and the prompt should still appear.
6. **Skip onboarding.** If users can skip or close the flow that leads to the prompt, check that the prompt still appears somewhere, or that the wait ends cleanly when it does not.
7. **Tracking off in Settings.** With "Allow Apps to Request to Track" off, there is no prompt. The app should carry on and the SDK should not sit out its full timeout for an answer that cannot come.

If the prompt sits behind a paywall or a sign-up screen, time how long real users take to reach it, not how long it takes you. The timeout has to cover the slow end of that range.

## What to check in the MMP data afterwards

Once the release is out, three numbers tell you whether it worked.

**Identifiers over installs.** Divide installs that carry an identifier by all installs, not by the users who answered the prompt. A consent rate calculated only over people who answered leaves out everyone who never saw the prompt, and that is exactly the group a timing bug produces.

**The not-determined share.** A large or growing share of installs with no answer points to the prompt not appearing, appearing behind a screen people abandon, or the wait ending before they reach it. Split it by app version and by campaign. A jump that starts with one release is a start-up change, not a change in your users.

**Allowed installs with no identifier.** If your MMP's raw data lets you see the ATT status next to the identifier, any install that is authorised but has an empty identifier is the race described above, caught in the act. That count should be zero after the fix, and checking it on every release is the cheapest way to keep it there.

Fixing the order recovers the identifier for users who allow tracking. For the many who decline, measurement has to start before the app: [web-to-app with the AppsFlyer Smart Script](/blog/web-to-app-and-the-appsflyer-smart-script) records the ad click on your own website, whatever the user later answers.
