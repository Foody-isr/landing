---
title: 'Internal operations, infrastructure and cloning'
description: 'Backoffice → Platform → Operations, Servers or Clone data. Check service status before taking action.'
apps: both
tags:
  - internal
  - backoffice-operations
updatedAt: '2026-12-21'
featureId: backoffice-operations
audience: internal
releaseStatus: available
---
Backoffice → Platform → Operations, Servers or Clone data. Check service status before taking action.

<span id="status" />

## Inspect service status

Choose development or production and inspect checked-at timestamps, operational/degraded/down status and errors. Read-only refresh does not deploy or repair a service. Do not interpret an old successful check as current health. If the status endpoint fails, the summary shows **Status checks unavailable**. Use **Check now** to retry.

<span id="infra" />

## Review infrastructure controls

Read instance state, auto/always-on mode, hours, translation toggle and cost data before any approved start/stop or schedule change. A production action can interrupt service and requires the applicable human authorization. Check the resulting state and report failure explicitly.

<span id="clone" />

## Preview a clone before import

Choose source/target and allowed data clusters, export only the authorized scope, then preview the selected import file and report. Review conflicts and destructive effects before explicit commit. Keep exported restaurant/customer data outside the help repository and never run a production clone merely to test this guide.

<span id="refresh-development-data" />

## Restore a reviewed production snapshot in development

Have an operator stage an anonymized production snapshot compatible with the development schema. Sign in to development Backoffice as a superadmin with MFA. Under Clone data, find the Refresh all development data section, choose Refresh status, and check the capture time and the restaurant, order, payment and website counts. Type REPLACE DEVELOPMENT DATA and select Replace development database. The request enters a queue and the development API may be briefly unavailable during the switch. Reopen Clone data and wait for the restoration and API health check to succeed before reproducing the bug. If the worker is disabled or no reviewed snapshot is ready, ask the development operator to provision or stage it. The previous development database is retained for recovery.

<span id="check-development-google-delivery" />

## Check Google Maps in development delivery

After the operator enables the development server’s Google configuration, use a synthetic address in a test restaurant. Check suggestions, selecting a full address, a short route and the dispatch map. For guest checkout, publish Address autocomplete on the development website and verify a suggestion before placing any sandbox order. If suggestions or the map are unavailable, ask the operator to check the API restrictions and quota for the development credentials.

<span id="ordering-ai-demo" />

## Manage Foody’s AI account and authorize a restaurant demo

In Platform → AI providers, choose OpenAI or Claude (Anthropic) for the Foody account. Enter the two keys or select Use existing Foody server keys for empty slots to import keys already present in this environment. Select Save AI account. The selected provider handles text and documents, including public help questions. Global catalogue icons use Foody’s OpenAI key. To fund a demo, select Allow Foody to fund approved restaurant demos. Under Restaurants → restaurant → AI account, enable its demo access and save. Check the displayed payer and provider. A restaurant’s selected key takes priority. A provider rejection leaves that restaurant responsible for its requests. Photos and audio require an OpenAI key on the paying account. Cloning and development database refreshes exclude keys and demo permissions.

<span id="monitor-ai-usage" />

## Compare AI costs by restaurant

As a superadmin, open **Platform → AI providers → AI usage and costs**. Choose the UTC month and search by restaurant name or ID. Header totals cover the entire month even during a search. Expand a restaurant to check features, providers, models and paying accounts. **Foody platform** groups public help and shared icons. To isolate one restaurant, open **Restaurants → restaurant → AI account**.

USD costs use public rates for usage measured since activation. Calls with missing rates or incomplete usage remain visible and are excluded from costs. Check provider statements for discounts, free allowances and final costs. This report does not change subscriptions or initiate payments. Use **Refresh** after a call or **Retry** if loading fails.

<span id="simulate-ai-pricing" />

## Set AI rates and included tokens by subscription

As a superadmin, open **Platform → AI providers → AI pricing and included tokens**. Enter a whole monthly Foody token allowance per restaurant. 100 tokens equal ₪1 before VAT. A bundle uses its own allowance. Standalone module allowances add up. Active trials use **Trial**. The allowance resets monthly in UTC even with an annual subscription.\n\nUnder **Feature rates**, select a measured unit and price in ₪ before VAT for each feature. A zero price keeps the feature free. One action can require several successful calls. Audio minutes, thousands of characters and thousands of provider tokens are prorated. Only Foody-funded usage counts towards the simulation. USD provider costs remain unchanged.\n\nChoose a plan to simulate. Enter volume and API cost per unit to try a month. **Try example** fills six rates and 1,500 tokens for the selected plan. **Reset** restores saved values. Trial volumes and API costs stay in the browser. Review overage and the amount left after API costs.\n\nSelect **Show the monthly simulation to owners in Foody Admin** to share the estimate with owners. **Save pricing** saves prices, units, allowances and visibility for all restaurants. The latest revision recalculates the whole current UTC month. To check a restaurant, open its **AI account** tab. If another operator updated the grid, reload the latest rates and reapply your changes. No payments, subscription changes or restrictions are triggered.
