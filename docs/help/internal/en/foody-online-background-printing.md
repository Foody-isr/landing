---
title: Foody Online background printing pilot
description: >-
  Internal Foody operators use this procedure in development. The API and signed FoodyPOS build must use APNs Sandbox.
  Explicitly enable the test restaurant on the API.
apps: foodypos
tags:
  - internal
  - pos-online-background-printing
updatedAt: '2026-12-02'
featureId: pos-online-background-printing
audience: internal
releaseStatus: local-release-unverified
---
Internal Foody operators use this procedure in development. The API and signed FoodyPOS build must use APNs Sandbox. Explicitly enable the test restaurant on the API.

> **Release availability must be confirmed**
> This application exists in the source workspace. This guide does not confirm public distribution or availability in your installed release.

<span id="prepare-ipad-print-profile" />

## Prepare the iPad and printer

Open the signed FoodyPOS development build and sign in on an enrolled iPad with access to printing settings. Enable Background App Refresh, local network access, banners and sounds. On the same local network, assign a profile with online kitchen tickets to the Ethernet Epson TM-m30III bound to this iPad. Select the test order’s category and one copy.

<span id="verify-server-wake-and-double-ding" />

## Verify the server wake and Double ding

Open Settings in full screen, then place one synthetic pickup or delivery order in Foody Online development using the approved deferred-payment flow or sandbox payment. Let the API send both notifications. Observe the single physical ticket, the banner and both bell strikes without interacting with the iPad. Sound follows iPadOS and the staff member’s new-order preference. If the ticket is delayed, check print history before requesting a reprint. iPadOS schedules the background wake and FoodyPOS can process retained jobs once reopened. Restore temporary printer and checkout settings.
