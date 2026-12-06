---
title: SKAN conversion values only change on the device, not on your server
seoTitle: SKAN conversion values only change on the device
kicker: A purchase confirmed on your server does not change the SKAdNetwork or AdAttributionKit conversion value until the app runs and updates it. If the user never opens the app again inside the window, the postback goes out without the purchase.
date: 2026-12-06
description: "Why a server-side subscription does not update the SKAN or AdAttributionKit conversion value until the app runs, and how to stop postbacks missing purchases."
tag: SKAdNetwork
cta: >-
  If your SKAN or AdAttributionKit postbacks show fewer paying users than your subscription backend for the same campaigns, some conversion values are probably being set on a server and never reaching the device. Send us your conversion value schema and how purchases reach your MMP, and we will show you where in the window the update is lost.
related: skan-adattributionkit-setup
---

A SKAdNetwork or AdAttributionKit conversion value can only be updated by the app, on the device, so a purchase confirmed on your server changes nothing in the postback until the app runs again and writes the new value. E2E Apps checks every conversion value schema for this, because a purchase that lands while the app is closed can miss its window entirely.

Most subscription stacks confirm the purchase on the server: the store tells your backend or RevenueCat, the backend tells the MMP, and the MMP knows the user paid. It is easy to assume the conversion value followed. It did not, unless code ran on the device afterwards.

## Who can change the conversion value?

Only the app. In SKAdNetwork 4, the app calls [`updatePostbackConversionValue(_:coarseValue:lockWindow:completionHandler:)`](https://developer.apple.com/documentation/storekit/skadnetwork/updatepostbackconversionvalue(_:coarsevalue:lockwindow:completionhandler:)). In AdAttributionKit, Apple's guide says the app [updates the conversion values when it launches](https://developer.apple.com/documentation/adattributionkit/receiving-ad-attributions-and-postbacks), through `Postback.updateConversionValue`.

Apple documents only these on-device methods. Your MMP may receive the purchase from your server and work out the value the user should have, but the value Apple sends in the postback is the one the app last wrote on the device.

## When does it matter?

Whenever the purchase happens on a server and the app does not run again inside the conversion window.

SKAdNetwork 4 has [three conversion windows](https://developer.apple.com/documentation/storekit/receiving-postbacks-in-multiple-conversion-windows): days 0 to 2, days 3 to 7 and days 8 to 35. AdAttributionKit uses the [same three ranges](https://developer.apple.com/documentation/adattributionkit/receiving-postbacks-in-multiple-conversion-windows). Each window's value is fixed when the window ends.

The cases that break it:

- **A trial that converts to paid on day 3 or day 7.** The charge happens on Apple's servers. If the user does not open the app until after the window it falls in has closed, that window goes out without the payment.
- **A purchase completed outside the app,** such as on the web, and confirmed to your backend.
- **A fine value set late.** Apple sends the fine-grained value only in the first postback; later postbacks carry only the coarse value, and Apple says the method ignores the fine value after the first window.

## How do you find out how often it happens?

Compare two counts for the same campaigns and install weeks: payers in your subscription backend, and payers implied by the conversion values in your postbacks.

The postbacks will always show fewer, because of privacy thresholds and users who never allowed a postback at all. What you are looking for is a gap that grows around the windows where paid conversions happen, such as the day a trial ends. That is the shape of updates that never reached the device.

Your MMP's raw data may also say whether a conversion value it calculated was actually confirmed on the device, or whether the window closed first. The field names differ by MMP; ask for the status of the conversion value, not just the value.

## How do you stop purchases missing the window?

1. **Update the value on the next app launch.** When the app starts, ask your backend or MMP SDK for the user's current state and write the conversion value before anything else. A user who opens the app inside the window carries the purchase into the postback.
2. **Put the paying event in the window where it actually happens.** If trials convert on day 7, a schema that saves revenue for the third window wastes the second. Map the value to the moment money changes hands, not to where it would be tidy.
3. **Give the user a reason to open the app.** A notification after a trial converts, such as a welcome to the paid plan, is useful in its own right and gives the app a chance to write the value.
4. **Lock a window only when nothing more can change in it.** Locking sends the postback sooner but ignores later updates in that window.
5. **Have one owner for the conversion value.** If the MMP SDK and an ad network SDK both write it, the last call wins. Decide which one writes, and turn the other off.

The [SKAN and AdAttributionKit setup](/services/skan-adattributionkit-setup) page covers schemas, windows and postback copies in more detail. For how the install itself is attributed, see [how SKAdNetwork works](/blog/leveraging-skan-for-ios).
