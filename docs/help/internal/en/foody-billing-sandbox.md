---
title: Live and sandbox Foody subscriptions
description: Backoffice → Payments & devices → Foody billing → Production or Sandbox. Admin → My Foody subscription.
apps: foodyadmin
tags:
  - account
  - foody-billing-sandbox
updatedAt: '2027-01-02'
featureId: foody-billing-sandbox
audience: internal
releaseStatus: local-release-unverified
---
Backoffice → Payments & devices → Foody billing → Production or Sandbox. Admin → My Foody subscription.

> **Release availability must be confirmed**
> This application exists in the source workspace. This guide does not confirm public distribution or availability in your installed release.

## Availability and access

A Foody superadmin configures the billing merchant. Only an authorized owner accepts payment. Production is available on the production API. Each environment keeps its own credentials, offers, mandates and documents. Publishing rates in Plans & modules never initiates a charge.

<span id="production-merchant" />

## Configure the live merchant

In **Foody billing → Production**, enter Foody’s live EMEA values in **Verifone user ID**, **API key**, **Foody merchant entity ID** and **Hosted Checkout / CVV contract ID**. For renewals, add the separate **Recurring / No-CVV contract ID** and **Reuse token scope ID**. Leaving a field blank keeps only the value saved in this environment.

Select **Foody** for in-house documents. Use Invoice4U only with an active contract. Select **Allow owners to start paid subscriptions**, then **Enable monthly and annual automatic payments** for card trials and renewals. Click **Save production settings**. Saving does not verify the contract. Check the first sale and its document separately.

<span id="production-routing" />

## Check subscriptions and scheduled live charges

CST test accounts remain isolated. Check the environment, active contracts and pending payments first. Disable new subscriptions to pause new sales. Renewals have a separate control. Never retry a sale to obtain an invoice. Check the original Verifone transaction and the document queue of its issuer.

<span id="merchant" />

## Configure Foody’s own Verifone merchant

In **Foody billing → Sandbox** enter the Foody CST user ID, API key, entity and hosted Checkout contract. To test recurring payments, enter the No-CVV contract and reuse token scope. Enable sandbox checkout and monthly and annual recurring payments, then save. On the production site, select one **CST test restaurant** without modular billing enrollment. Selecting **None** disables testing there. Before switching restaurants, verify any pending payment and stop the active mandate in the current restaurant’s Admin. Saved credentials can be kept by leaving those fields blank.

<span id="offer" />

## Publish a plan or a custom offer

**Plans & modules** controls shared catalogue prices, licences and features. Under **Restaurants → Billing & modules → Publish a private offer**, select **Published plan**, **Finalized quote** or **Custom offer**. Choose a base under **Access after payment** for quotes and custom offers. For a custom offer, include or exclude features, check dependencies and adjust licences. Enter monthly and optional annual amounts, VAT, date and terms. Review and click **Publish offer**. This version replaces public selection for this restaurant alone. Access stays unchanged until payment. Copy the owner link for them to sign in to Admin.

<span id="pay" />

## Pay and verify in sandbox

As the restaurant owner open **My Foody subscription**. Select the offer and review the total including VAT. Monthly billing requires authorizing the displayed monthly debit. For annual billing, select the separate authorization to pay that amount every 12 months, or leave it unchecked to prepay just one year. Accept the terms, continue to Verifone with a CST test card, and verify the payment on return. Billing shows the next debit amount and date for a confirmed mandate. Use **Stop automatic renewal** to end future debits.

The hosted checkout uses the Foody CST merchant for subscription tests. In production, open the billing page for the test restaurant selected in Backoffice. A checkout that fails to open can appear as an incomplete payment. Check for a confirmed payment or a pending verification before starting again.

<span id="registered-card" />

## Verify the first recurring sale

New CST links collect the full first payment including VAT. Any separate card verification must capture zero. The following steps apply only to earlier test mandate links.

For a renewable subscription, find the ILS 0.01 `SIGNUP` and its recurring mandate in Verifone Central. In **Billing → Subscription**, check the amount including VAT and the date under **Test mandate confirmed**. For a new monthly subscription whose summary specifies a first charge on confirmation, Foody submits the first `CHARGE` on that day. Subsequent charges are monthly. For an existing mandate, follow the date shown under **Subscription**. With annual renewal, Foody submits the prepaid annual charge after confirmation and renews every 12 months. The first sale for the full price uses the mandate reference followed by `-P1`. Verify the captured amount before checking the paid period or invoice. The owner can cancel the test mandate while the first charge is scheduled. An older verification link can still show **Test card verified** with a separate owner confirmation.

The monthly due date follows the original day in Israel local time. If the next month is shorter, the date falls on its last day. If the sale is still pending verification, look up its `-P1` reference in Verifone Central first.

<span id="renewal" />

## Test the first monthly renewal

After the initial payment and mandate are confirmed, open **Restaurants → selected restaurant → Billing & modules**. Choose **Test first monthly renewal** or **Tester le premier renouvellement annuel**, depending on the agreed cycle. Check the CST amount and period start, then confirm. A successful renewal adds one month or 12 months from the existing paid-through date. The early test is available once per mandate. If the result is pending or uncertain, use **Verify payment**.

<span id="measure" />

## Read observed usage

Open **Billing → Usage** to view recorded SMS verification requests, WhatsApp order messages and supported OpenAI and Claude activity for the UTC month. Streamed delivery-note extractions appear under input and output tokens for the provider used, OpenAI or Claude. The provider’s usage statement shows the actual charge.

For the breakdown by feature and paying account, open **Platform → AI providers → AI usage and costs**. The older counters can overlap this report. Do not add them together. This tracking is independent of sandbox billing.

<span id="modular-provisioning" />

## Invite a new sandbox restaurant

In the development Backoffice open **Restaurants → Onboard New**. Enter the restaurant name, owner email, menu language and restaurant currency. Choose **Public catalogue** or **Custom offer**. The public catalogue uses the software rates published by Foody Landing in ILS per location per month excluding VAT. A custom offer records selected modules and extra named POS licences, the monthly price, optional annual price, VAT treatment and terms. Enable Trial, enter at least 14 days and select the modules the owner may test, or leave Trial disabled for payment during account setup. Send the invitation. Use **Resend invitation** if delivery fails.

<span id="modular-owner" />

## Activate a trial or pay from the invitation

Follow the invitation to confirm the account and open Billing for the specified restaurant. For a public offer, choose modules and review the monthly amount. For a private offer, review the agreed terms. Choose **Start my trial** when offered; the displayed end date starts from that confirmation and a retry keeps the original date. Billing remains available after expiry. Without a trial, the owner confirms the available payment cycle and terms to open hosted sandbox checkout. The application activates the paid scope after server verification. If the payment is pending, use the existing verification action. Monthly checkout requires the sandbox merchant’s recurring contract. New public subscriptions include setup and training. Hardware is billed separately.

Standard monthly software has no minimum term. Annual prepayment covers 12 months for the price of 11 on software modules and plans: ILS 490/month becomes ILS 5,390/year excluding VAT, saving ILS 490. Additional licences, hardware, options and payment services do not receive this discount. Accepted offers, saved invitations and negotiated prices retain their agreed terms.

The email uses the restaurant language. A new owner uses Set up my account. An owner with an active account uses Sign in to open Billing.

<span id="modular-access" />

## Review module access

Initial modules follow the public grid: Restaurant for POS and table service, Orders for the website and delivery, Kitchen for inventory and preparation. For a versioned offer, the published and then accepted composition defines accessible capabilities and quotas precisely. Role permissions remain necessary. A locked Admin page explains which offer includes the feature and invites the owner to Billing. Editing the catalogue does not rewrite accepted rights. Restaurants outside versioned onboarding keep their contract and existing checks.

<span id="commercial-licences" />

## Configure separate quotas and custom offers

In the reviewed grid, **Active POS devices** counts authorized order-taking devices: an iPad or a terminal running the POS. Restaurant and Restaurant + Online include 2 devices, Integral 3. Each employee keeps a personal account; **Personal POS accounts without a per-employee charge** removes the named POS limit and surcharge, while retaining chef, KDS and permission controls. A payment-only Mini does not consume a POS device; its EMV service is billed separately. Kitchen includes 1 chef and 1 KDS. In **Custom offer**, an explicit or automatic plan supplies its allowances; added licences are included in the entered custom amount. Total accounts and devices remain separate: blank means unlimited, zero means none. Existing trials and contracts retain their rights; there is no automatic migration.

The catalogue also previews an annual amount of 11 months for each module or plan. Editing a monthly price updates this preview; the annual rule is not a second price to enter. Enter agreed amounts explicitly in custom offers: existing private offers are never recalculated.

<span id="invoice4u-qa" />

## Verify Invoice4U issuance and delivery

For the CST pilot, configure the API with Foody’s Invoice4U QA organization, a synthetic customer in that organization and a controlled test inbox. The owner enables email delivery in the test restaurant’s Admin. Verify a collected monthly or annual installment, its amount and PDF under **Subscription invoices**, then check the message in the test inbox. Card registration and declines create no document. After an uncertain issue response, the server looks up the original reference in Invoice4U. **Foody review needed** requires checking the accounting record. If email delivery is uncertain, check the inbox before requesting a resend.

For Verifone issuance, select the development restaurant and configure its authorized test inbox. Verify that the Foody merchant organization has an Invoice4U receipt contract. Foody requests an invoice-receipt on the first charge for the full monthly or annual price including VAT. Central shows the ILS 0.01 mandate signup separately. Each subsequent renewal requests its own invoice-receipt. Admin shows the request until the original is matched. Check the fiscal document type, sale reference, buyer, document number, VAT, total and delivery to the authorized inbox. If the original is missing, locate the existing sale before taking accounting action. When Foody emails is available in Backoffice, verify the Foody plan subscription template in the controlled inbox. Check the original payment information and the PDF when ready. The restaurant mailbox never sends this notice.

<span id="manage-trial" />

## Manage a restaurant trial and reset sandbox billing

Open **Restaurants → the restaurant → Billing & modules → Trial management** in the development Backoffice. To start a trial, choose at least 14 days and click **Start a new trial**. If prompted, select the modules to include. During an active trial, enter the number of days to add and click **Extend trial**. **End trial now** asks for confirmation and ends access immediately. The owner can still open Billing. A paid subscription or a payment being processed can restrict these actions. **Reset sandbox billing** retires the offer and stops its renewals after confirmation. Trial dates stay as recorded. The owner keeps the payment and invoice history and can choose from the published catalogue. Operators can reconcile uncertain archived payments using the matching transaction ID in Verifone Central. Verification updates the archived payment independently of the current subscription.

<span id="demo-acquiring" />

## Prepare a demo and review card acquiring

For an eligible restaurant without paid service or a pending offer, open **Prepared demo · 14-day trial** then **Prepare demo for this owner**. Share the owner link without recreating the restaurant or menu. The 14 days start when the owner activates the three modules in Admin. Website invitations lead to the same flow. Review **Foody billing → Card acquiring requests** and open the restaurant to handle the request or check its merchant number. Restaurant card processing requires separate setup from subscription payments.

<span id="offline-payments" />

## Record an earlier payment

In **Billing & modules → Payments & documents**, review existing payments. Open **Record a payment** and enter the method, gross amount, unique internal reference and actual receipt date. Never enter bank details. For a cheque, record the due date and track deposit, clearance or rejection. Mark cleared only after bank confirmation. Allocate by inclusive service dates. For a partial payment, keep the full agreed price and apply the amount received. Check the balance and next date. Reconcile conflicts with mandates or covered periods before further payment. Recording does not change access.

<span id="paper-documents" />

## Prepare Foody paper documents

In **Foody billing → Foody paper documents**, set the issuer for the selected environment. Leave preview only until accounting, numbering, archiving and delivery have been reviewed. Open **Payments to confirm or document** and select the payment. Check prior documents, buyer, VAT rate, details and allocation number where needed. Choose a tax invoice, receipt or combined document as appropriate. Download and check the draft. Once approved, confirm issuance once. Print and sign the original and deliver it to the customer. The issue date is today. Admin provides a copy. Use a linked credit note or receipt cancellation for corrections.

## If the operation fails

Use the displayed reference in Verifone Central if a payment requires review. Backoffice can verify a matching transaction by ID for an uncertain renewal. Verification does not initiate a new charge. A failed or expired attempt can be followed by a new checkout when eligible.
