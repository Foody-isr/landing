---
title: Use Foody Assistant on iPhone
description: >-
  This guide accompanies the iPhone chat pilot for restaurant owners and managers. The restaurant name appears at the
  top of the conversation.
apps: both
tags:
  - analytics
  - owner-assistant
updatedAt: '2026-12-10'
featureId: owner-assistant
audience: internal
releaseStatus: local-release-unverified
---
This guide accompanies the iPhone chat pilot for restaurant owners and managers. The restaurant name appears at the top of the conversation.

> **Release availability must be confirmed**
> This application exists in the source workspace. This guide does not confirm public distribution or availability in your installed release.

## Availability and access

Sign in with your Foody account and choose the restaurant. Its AI Assistant feature must be enabled. Reports require analytics access. Marking an item sold out requires menu editing access.

<span id="sales-report" />

## View and export today’s sales

Tap the sales suggestion and open Sales report for revenue, order count and average ticket. The report shows the date, time zone and date basis. The chart compares the two displayed days. Export PDF opens the iOS share sheet with the saved figures.

<span id="current-series-sales" />

## View current series sales

Tap the current series sales suggestion or type “What are the sales for the current series?” The report uses the current Foody Admin series, its service dates and its orders, including rescheduled dates. Open Sales report to see revenue, order count and average ticket. Use Export PDF to share the report. Sales shortcuts work when the AI provider is unavailable. Tap Back to chat after a failed request to choose a shortcut.

<span id="current-series-stock" />

## Mark an item sold out

For a restaurant using fulfillment series, choose Mark an item sold out, enter its name and send the prepared message. An exact, unique name applies the change immediately. When a name or a free-form request needs clarification, choose the item using its category and series. The result identifies the item and series changed.

<span id="resume" />

## Resume a conversation

Reopen the app or tap Conversations to find your dated results for this restaurant. New conversation starts a separate thread. After a network interruption, Retry reuses the same request. The three-line menu at the top right opens the restaurant dashboard. You can still open this menu if the server reports that chat is unavailable.

<span id="appearance" />

## Choose the app appearance

In the chat, open Restaurant dashboard at the top right, then tap the gear to open Settings. Under Appearance, choose Dark or Light to keep that appearance when you reopen the app. System follows the iPhone setting. The chat and onscreen reports use your choice. Exported PDFs have a white background.

<span id="restaurant-model-account" />

## Choose the provider for free-form requests

The owner manages the account under Foody Admin → Settings → Account → AI account and billing. In the iPhone pilot, ask about today’s sales in your own words. OpenAI or Claude interprets the request using the restaurant’s key or its authorized Foody demo account. The report uses the signed-in restaurant’s sales. Built-in shortcuts remain available without a model call.
