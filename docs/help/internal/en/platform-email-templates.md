---
title: Manage Foody email templates
description: 'As a Foody superadmin, open Platform → Email templates in Backoffice.'
apps: both
tags:
  - internal
  - platform-email-templates
updatedAt: '2026-12-15'
featureId: platform-email-templates
audience: internal
releaseStatus: local-release-unverified
---
In Backoffice, sign in as a Foody superadmin and open Platform → Foody emails.

> **Release availability must be confirmed**
> This application exists in the source workspace. This guide does not confirm public distribution or availability in your installed release.

<span id="scope" />

## Choose a Foody message

Choose an email language and search the library by template or trigger. Publishing affects Foody communications only. Newsletters and custom designs belong to this library.

<span id="triggers" />

## Find the sending event

Under Triggers, find the Foody event and its language. Select Customize or Edit. Distinguish owner activation, inviting a manager during branch opening and access to an offer with an existing account. The website contact form notifies sales in English.

<span id="platform-events" />

## Foody account security

Registration and recovery outside a storefront belong to the global Foody account flow. Email code sign-in and post-order address verification remain shared. The staff password reset link and global customer codes use English. Choose separate templates for two-factor setup and login. You can edit the button label. Foody supplies the link and code.

<span id="subscription-documents" />

## Distinguish notices and attachments

A subscription, upgrade or renewal notice can precede the invoice. With an attached PDF, use Subscription invoice or Invoice resend. The invoice number and file depend on the document being present. Foody plan subscription is the fallback when no specific template is published. Authorized recipients, consent, original PDF and pilot notices are preserved.

<span id="design" />

## Design an email

Search for a template or trigger. Start from a suggested layout, duplicate an existing template or select **New template**, choose a type and language and open the editor. Under **Message**, enter an internal name, subject and preview text. Insert variables as needed. Under **Style**, set fonts, colors and button corners. Add a heading, text, signature, divider or a PNG or JPEG image or logo up to 800 KB. Provide alternative text. Select a block in the preview to edit it. Reorder with the arrows or drag blocks in **Layout** on desktop. Keep the locked blocks required for the selected message.

<span id="variables" />

## Insert a variable into the text

Place the cursor in the subject, preview or a text block. Open Insert a variable and select a supported field. For a subscription, try `Payment of {{montant}} for {{offre}}`. The preview uses fictional data.

In the website contact notification, use {{offre_demandee}} for the selected offer and {{langue_site}} for the form language (he, fr, en). Check the callback number even if there is no email address. When the template omits these details, available values are added to the message.

<span id="missing-data" />

## Handle missing information

You can provide a fallback such as `{{renouvellement|no renewal scheduled}}`. The invoice number and filename are available on emails with an attached invoice. Foody generates files, codes and secure links.

<span id="test-publish" />

## Test and publish

Review sample data on desktop, mobile and in plain text. Select **Send me a test** and check the sender, recipient and subject. **Send test** delivers sample content only to your sign-in address. Check your inbox. Save draft leaves the active version in use. Publish replaces the active template for the selected type and language. To restore an earlier version, open the template, select it under Published versions and publish the restored draft. Newsletter and custom templates do not trigger campaigns.
