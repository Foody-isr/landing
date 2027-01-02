---
title: Internal restaurant onboarding and users
description: Backoffice → Management → Restaurants or Users. Open Onboard New from Restaurants.
apps: both
tags:
  - internal
  - backoffice-onboarding
updatedAt: '2027-01-02'
featureId: backoffice-onboarding
audience: internal
releaseStatus: available
---
Backoffice → Management → Restaurants or Users. Open Onboard New from Restaurants.

<span id="create" />

## Prepare an onboarding record

Review invite versus manual setup, restaurant identity, locale, currency and owner details before submission. Use development for rehearsal. Production creation and outbound invitations are real mutations and require the applicable human authorization. In the development billing pilot, the same wizard publishes the sandbox offer and its trial settings before inviting the owner. Consult the internal sandbox billing procedure.

The owner and any new branch manager receive their invitation in the restaurant’s default language. Verify the establishment and the language in the email before testing activation.

When live checkout is enabled, **Subscription offer** provides the public catalogue or a private offer with the agreed modules, licences and trial. Check the **Production** badge before inviting the owner. The owner completes payment in Billing.

<span id="users" />

## Manage operator-approved users

Find the intended user, verify restaurant/role and apply only the requested account change. Password-setting controls must use protected forms, never logs or support articles. Check the saved result and preserve unrelated access.

<span id="related-service-controls" />

## Access the new controls

Usage and quotas compares service consumption across restaurants. Review allocation and the restaurant-detail link open monthly limits; saving requires a reason and preserves all counters. These controls are superadmin-only and separate from the storefront sign-in preference.

The global fleet can record a terminal as under repair or returned and maintain its declared commercial identifiers. This neither reassigns hardware nor configures a new payment supplier; follow the confirmed regional Verifone procedure before returning it to service.

<span id="search" />

## Search restaurants and users

In Restaurants, search by name or slug. In Users, search by name, email or phone and select a role if needed. Use **Clear search** or **Clear filters** to return to the full list. If the request fails, **Retry** repeats the last search.

<span id="versioned-commercial-access" />

## Commercial access in development

For a restaurant enrolled in the versioned development catalogue, this function must be included in its offer or active trial as well as permitted by the staff role. An excluded feature is rejected by the server. Check Billing for modules and licences, then ask the owner to review an addition. Account and physical POS quotas are separate; exceeding a quota requires the corresponding licences. Historical contracts are not automatically changed.

<span id="send-owner-password-link" />

## Send the owner a password link

In Backoffice open **Restaurants → the restaurant → Features & access → Owner**. Check the saved address. To edit it, enter the new owner login email and select **Save**. Select **Send link** to send a single-use password link valid for 24 hours to the saved address. You can send it again from the same card. The success message confirms acceptance by the mail service. If acceptance is unconfirmed, check the saved address and retry. If the address changed in another tab, reload the card first. For support, sign into FoodyAdmin with your own superadmin account and authenticator and select the restaurant if it is linked to your account.

<span id="demo-acquiring" />

## Prepare a demo and review card acquiring

For an eligible restaurant without paid service or a pending offer, open **Prepared demo · 14-day trial** then **Prepare demo for this owner**. Share the owner link without recreating the restaurant or menu. The 14 days start when the owner activates the three modules in Admin. Website invitations lead to the same flow. Review **Foody billing → Card acquiring requests** and open the restaurant to handle the request or check its merchant number. Restaurant card processing requires separate setup from subscription payments.
