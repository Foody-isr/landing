---
title: Windows kitchen display pilot
description: Select the restaurant in the development Admin and open Settings → Kitchen displays.
apps: foodyadmin
tags:
  - settings
  - web-devices-pilot
updatedAt: '2026-11-29'
featureId: web-devices-pilot
audience: internal
releaseStatus: local-release-unverified
---
Select the restaurant in the development Admin and open Settings → Kitchen displays.

> **Release availability must be confirmed**
> This application exists in the source workspace. This guide does not confirm public distribution or availability in your installed release.

## Availability and access

Setup requires an owner or manager with settings.edit, a compatible development API and a Windows display provisioned for the pilot.

<span id="pair-windows-kitchen-display" />

## Pair a Windows kitchen display

Under **Kitchen screen for Windows**, activate the development pilot for this restaurant and add the Windows device. Save its Preparation or Expo profile with the relevant sources, order types and categories. Choose the device, set whether it can complete and recall work, and generate the pairing code. Enter it on the prepared Windows display within ten minutes. Confirm the station name, a routed test order and **Last contact**. When taking a device out of service, use **Revoke access**. A new code also replaces the old identity.

<span id="work-on-the-windows-board" />

## Work on the Windows kitchen board

On the French display, **En cours** shows active tickets and **Terminés** opens completed work. Use the arrow buttons when the tickets span multiple pages. The **À préparer** panel shows quantities by item. The station profile controls whether held quantities are counted separately and whether held tickets are shown. Tap an item or **Terminer le ticket** to complete it. An Expeditor can prioritize an active ticket and, when allowed by the profile, use **Rappeler le ticket** to choose which stations recall it.

<span id="restore-kitchen-display" />

## Restore the kitchen board

When the display reports a lost connection, read the age of the last board and continue on the working station. After restoring the network, wait for the refreshed board. If a completion or recall lost its response, verify the ticket before trying again. Test that Assigned Access relaunches Edge and that the Windows client certificate restores the same device after a browser restart or power cycle.

## If the operation fails

If the board is out of date, continue service on another station. Wait for a fresh board and check the ticket before retrying an interrupted action.
