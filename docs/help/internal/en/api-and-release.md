---
title: API contracts and release operations
description: 'Engineering operators: use the closest service AGENTS.md, README, API contract and deployment workflow.'
apps: both
tags:
  - internal
  - platform-api
updatedAt: '2026-12-15'
featureId: platform-api
audience: internal
releaseStatus: available
---
Engineering operators: use the closest service AGENTS.md, README, API contract and deployment workflow.

<span id="development-snapshot-restore" />

## Verify the development snapshot restore

Deploy the development API and worker before the Backoffice control. Use a synthetic archive built on the current development schema. GET /api/v1/admin/env-clone/refresh shows the staged counts and recent job. POST on that route requires a development superadmin with MFA, the staged snapshot ID and explicit confirmation. Verify that a stale snapshot and a concurrent request are rejected. Check the retained database and verify automatic recovery if the API fails to start after the switch.

<span id="loyalty-wallet-customer-issuance" />

## Verify personalized loyalty pass issuance

Apply migrations 322 and 334 with the API release. Publish a saved Wallet design for the test restaurant and enable its loyalty program. Enable the Wallet API and the intended provider for the environment. Test issuance with an authenticated member and repeat it to verify stable card identity. With Google enabled, verify that the API serves only published, versioned artwork. Hide the restaurant name, save the banner, then publish. On the member pass verify the banner, the Foody attribution by the QR code and the link in the details. Check Apple iPhone and Google device acceptance with their respective provider credentials. Apply migration 335 before releasing the Studio banner editor. Save a new photo in a private draft, reopen it and adjust each Wallet. Verify the Apple test card uses the selected counter position and check each published Wallet image against its own preview.

<span id="verifone-admin-money-operations" />

## Refund or void a Verifone online payment

The Admin order payment section supports total or partial matched refunds and total VOID for an eligible single Verifone online payment, for owners/managers with payments.manage. Provider state, captured amount and verified history govern eligibility, not a fixed 24-hour rule. This does not cancel preparation or fulfillment and does not add a POS terminal refund button. Unknown results stay reserved and must be checked, never resubmitted. Invoice4U credit/cancellation documents require a separate check. See [the online payment procedure](/en/help/payments/how-payments-work#verifone-admin-refund-void).

A captured ABS sale still AUTHORISED/AUTHORIZED or SETTLEMENT_REQUESTED is not settled: Admin shows Available to void and only Void entire payment, with no prior refund. Refund payment and Available to refund require an explicit settled state or verified partially-refunded history. Generic APPROVED/COMPLETED, contradictory states or missing evidence offer neither action. A state change before confirmation rejects the stale action; it never switches VOID to REFUND automatically. Request rejected by Verifone means no return of funds is confirmed, not necessarily an issuer decline.

After a full return verified against matched Verifone history, the summary keeps the original amount, shows the full amount returned and zero remaining, and offers no further refund or VOID. A cleared capture balance after that return is not an uncaptured hold to release. Missing or inconsistent evidence still requires verification without resubmission.

<span id="verifone-readable-hosted-theme" />

## Keep the hosted payment form readable

A superadmin opens Restaurant > Payment > Verifone in Backoffice and saves payment settings before choosing Synchronize published logo and colors. Synchronization uses only the published logo and selected button/brand accent. The synchronized HPP theme uses a light page, white panels and dark text; pale accents are darkened for at least 4.5:1 contrast on the page and panels. After the contrast-policy API release is installed, resynchronize previously enabled restaurants in the approved environment; the old snapshot is marked outdated. Verify logo, entered digits, labels, errors and payment icons, including mobile and French/Hebrew/English, without submitting an unapproved transaction. Website colors and native wallet sheets are unchanged. The new restaurant-specific theme is not the organization default and applies only to newly issued Checkout links. Existing links and financial state are unchanged; verify payment status before any retry. Never bulk-update production without approval.

<span id="link-verifone-central-theme" />

## Link a Checkout theme from Verifone Central

In Verifone Central, open Administration > Checkout Themes and save a theme for the restaurant’s Verifone organization and environment (CST or production). As a superadmin, open Restaurant > Payment > Verifone in Backoffice and save the payment configuration. Under Hosted payment page appearance, enter the exact name or UUID in Verifone theme name or ID, then choose Link Verifone theme. If several themes have the same name, enter the UUID. Foody verifies the organization and environment and applies the selected theme to new Checkout links. To edit the theme, save your changes in Verifone Central and check the appearance on a new test link in the approved environment. To use the Verifone account default, clear Use the selected Checkout theme and save the payment configuration. If an assigned theme was deleted in CST, link an available theme or use the account default. For a theme created from the restaurant website, Synchronize published logo and colors checks the remote theme and recreates it when missing.

<span id="weight-hold-margin" />

## Review the by-weight authorization ceiling

Public expected_hold_amount_minor is checked against server-priced lines and the scoped margin inside order creation; mismatch rolls back before stock/provider effects. The server writes weight_hold_amount_minor and weight_hold_buffer_percent metadata, never trusts guest external_metadata, and the resolver retains that ceiling or existing HoldAmount. Settings accept finite 0–100 values; omission preserves them and defaults remain 20. Public restaurant and protected settings expose the safe policy. TypeScript never invents an unknown margin. FR/HE/EN checkout notices inherit restaurant styles. No schema change, provider credential or POS client mutation.

<span id="pos-ledger-cash-drawer-contract" />

## Review POS transaction and cash-drawer contracts

Deploy and validate the restaurant-scoped API migrations and routes before enabling POS Transactions and cash-drawer reports. The transaction ledger identifies each original payment separately from its order: an order may have multiple payments, and a payment may cover multiple orders. Refund eligibility uses the selected original payment ID, its tender rail, amount and verified provider state; never infer it from order status alone. Cash refunds affect only original cash payments and are recorded against an open drawer session with an idempotency key. Unknown provider outcomes stay pending for reconciliation; do not silently convert them into success or retry as a new refund.

<span id="verifone-cst-card-form-contract" />

## Verify one-time Verifone.js sales in CST

Apply migration 317 before using the Backoffice card form settings. The public capability and capture key are restaurant-scoped. A payment attempt requires ownership of the order and the keyed CST configuration. Foody records the amount and a unique idempotency key before calling card SALE. Verify the operation, amount, currency and merchant reference through transaction readback before checking fulfillment. If the response is lost, reconcile by transaction ID or by confirmed technical reversal. Check the ABS identity and CVV rules with a Verifone CST card, and verify Invoice4U issuance where configured. Live use needs a production key and contract, approval of the 3DS requirements with Verifone, and an assessment of the SAQ A-EP obligations described in the Verifone.js documentation. In versions offering Card payment flow, test a second order after selecting Verifone Checkout. Verify that Foody opens the hosted link and that the selection for another restaurant stays the same. For a signed-in customer who selects card saving, verify one full-amount card sale with token_preference and the restaurant’s token scope. The reuse token is bound to the customer and restaurant after authoritative sale verification. Check that retrying the same notification preserves a single payment and saved card.

<span id="verifone-direct-wallet-contract" />

## Validate the Verifone direct wallet checkout

Apply migration 318 with the API before enabling the wallet settings. Apple merchant validation uses the configured merchant’s exact checkout hostname and Verifone’s environment-specific Apple endpoint. The checkout domain serves the public association file under /.well-known/. Foody sends Google’s Verifone gateway token or Apple paymentData to the Verifone wallet API. Confirm the fixed ILS amount, order ownership, SCA wallet policy and authoritative sale readback. Test cancellation, declines and delayed confirmation without resubmitting an uncertain charge. The wallets apply to immediate payment for website pickup and delivery. Verify genuine CST wallet authorization and receipt issuance for each provisioned contract before enabling the corresponding production option.

<span id="contracts" />

## Maintain scoped API contracts

The inventory records each route registration, handler and source location. Group-relative fragments are not standalone URLs. Validate inputs, JWT roles and restaurant ownership at boundaries; public restaurant endpoints still need explicit scope. Update Go, TypeScript and Dart consumers when contracts change. Fulfillment customer information requires both the settings capability `pos_fulfillment_customer_information_supported` and grouped-send `customer_information`. Preserve an omitted method flag by stable ID; explicit false disables it. Validate and fingerprint customer_name/customer_phone/delivery_notes/delivery_apt/custom_fields atomically. Follow-up batches inherit only coherent snapshots; mixed guests and allocated bills cannot adopt replacement details. Grouped creation suppresses per-course customer confirmations without suppressing kitchen/staff events or independent status notifications. Tests must not send real notifications. The staff-only pos_guest_details input contains first_name, last_name, identifier and note, advertised by checks/capabilities. Bounded normalized values inherit coherently on subsequent unsplit batches. Public creation clears this input and public disclosure strips the metadata. Deploy the API before enabling the matching client fields; older APIs leave them disabled. Preparation is local until the matching release is approved and published.

Before enabling the new form, check POST /api/v1/public/contact. For a callback, supply first_name, business_name and phone. Existing clients can submit a name and valid email address. Both offer and language are optional. Supported languages are he, fr and en.

<span id="release" />

## Validate and promote the same artifact

Use one feature PR into develop per affected repository, complete validations, then verify the immutable development artifact. Production promotion requires human authorization and development verification; do not rebuild from main. Never modify applied migrations or real .env files. Record release/corpus revisions and rollback targets.

<span id="help" />

## Review documentation impact

For every changed behavior, map affected features, update French/Hebrew/English procedures and record exact source hashes. A no-user-impact exception needs a concrete reviewed reason. CI must reject stale hashes, missing translations, unmapped new surfaces and mismatched embedded AI corpus; passing metadata checks alone does not validate product behavior.

<span id="whatsapp-media-contract" />

## WhatsApp attachment contract

Migration 262 and AutoMigrate add immutable encrypted tenant files, source/asset_id selections in global and workflow template references, and attachment metadata in the ledger. Protected /restaurants/:id/whatsapp/meta/media and /orders/:orderID/receipt.pdf routes enforce restaurant scope, permissions and no-store. PDFs use the existing isolated Chrome via CHROME_REMOTE_URL, with no new environment variable or fiscal call. Preparation does not contact media/message endpoints; media upload and template HEADER dispatch occur after a durable claim. Revalidation covers ownership, type and the reviewed receipt digest; uncertain sends are not replayed and providers never fall back.

<span id="internal-combo-substitution-contract" />

## Make a one-order combo exception

Internal combo exceptions use is_substitution per selection. Only JWT staff handlers with restaurant-scoped orders.manage set the non-JSON AllowSubstitutions authority; public callers and service creation without authority are rejected. Migration 264 adds the false-by-default combo_substitution order-item snapshot. The API validates active tenant ownership, individual fixed-price items, option membership and activation, pinned portions, step counts and size/item caps, and applies stock guards. The replacement has zero price delta and no fixed-step modifier charge. Combo definitions are never mutated; saved recomposition keeps the base-price snapshot and rolls back on failure. Admin drafts, editing and FR/HE/EN copy retain the marker. Web and Dart response contracts accept the additive snapshot without exposing a guest or POS exception control. Deploy the API and migration before Admin; keep the public help and embedded support corpus on the same reviewed release.

<span id="counter-terminal-payment-before-kitchen" />

## Wait for counter card payment before kitchen preparation

Counter terminal checkout persists a restaurant-scoped order with payment_status=pending to obtain the canonical amount and stable invoice reference. Creation holds its kitchen lifecycle, blocks dispatch before payment, and excludes pending payments from the live POS overview. Only terminal approval permits the existing staff payment-recording endpoint; the client then sends the paid order to the kitchen. Declines and cancellations reuse the same order/invoice. Preserve approval reconciliation; never retry an uncertain charge. Deploy the matching API before the POS client. This change does not alter hosted provider initiation, tenant authorization, or deliberate send-before-pay table service.

<span id="mobile-help-corpus" />

## Synchronize the mobile ordering corpus

The native-keyboard follow-up must release the compact entry procedures and embed their matching FR/HE/EN corpus. Verify the same revision through support/status in development and production; API order and payment logic are unchanged.

<span id="google-street-refinement" />

## Resolve Google street refinements

A numbered Google suggestion resolving to a street can be confirmed as postal text when the street and municipality match. Keep the selected number and validate coverage at order time. A street segment supplies no entrance coordinates. When Places is unavailable or returns no results, numbered searches can suggest buildings from Google Geocoding with a matching country and number, a street and a city. A signed selection is bound to the restaurant and its address text.

[See the phone procedure](/en/help/guest/online-ordering#mobile-fulfillment).

<span id="customer-social-sign-in" />

## Enable customer Facebook and Apple sign-in

Deploy migration 266 and the API before Web. Configure CUSTOMER_FACEBOOK_APP_ID, CUSTOMER_FACEBOOK_APP_SECRET and CUSTOMER_FACEBOOK_API_VERSION together using a version still supported by this Meta app. Apple requires CUSTOMER_APPLE_CLIENT_ID (Services ID), TEAM_ID, KEY_ID, PRIVATE_KEY and REDIRECT_URI under the CUSTOMER_APPLE_ prefix. Register the domains and exact HTTPS return URL in Apple Developer; localhost/IP addresses are not accepted. Apple push and WhatsApp credentials are not automatically reused. GET /public/auth/providers exposes only public SDK settings for complete methods; partial settings stop startup, empty settings disable a method. Facebook SDK user tokens are verified for app_id, type, validity, expiry and Meta subject. Apple exchanges a single-use code and checks signature, issuer, audience, expiry and nonce. The BFF binds the request to a temporary HttpOnly browser cookie, consumes that state and stores the final session in HttpOnly. No provider token or secret enters logs or browser storage. The provider subject is the stable key; Facebook contact emails never link an account by email. Test cancellation, denial, replay, domains, Apple relay addresses and draft restoration with authorized test accounts before live activation. Simulated local checks do not prove external configuration.

<span id="carte-publication-stock-contract" />

## Carte publication and sale-stock transactions

API migration 267 adds private carte/series drafts, immutable publication snapshots and item-stock series/counters/events. Draft and stock history endpoints require scoped menu.view; changes require menu.edit. Publication checks draft/source and stock revisions in one transaction, preserves order commitments and rejects invalid tenant references. Deploy the API before Admin. Retain old global counters for older orders; the first series activation imports current remaining stock explicitly. Verify concurrent reservations, stock releases, future-series isolation and rollback in development before promoting the artifacts. The scoped staff menu read at GET /api/v1/menu/ accepts serie_date in YYYY-MM-DD format. Pass an available fulfillment day from the staff batch configuration, then verify the response echoes it. The API resolves that day to the first day of its series for publication and stock. Deploy this API before the Admin catalogue.

<span id="pos-display-group-hierarchy" />

## Verify nested POS grids

Roll out the API before the updated Admin and POS clients. Use a published synthetic menu with a parent, a subgroup and a direct item. Verify the group parent_id in the channel-scoped menu. An automatic POS layout is derived from that menu. Save a group tile inside group_tiles on the same menu and reload the grid. Cyclic tile links and references to another menu must be rejected. Verify the public ordering groups and the staff back action before promotion.

<span id="stock-history-only-corpus" />

## Synchronize the stock-history procedure

Synchronize internal/support/corpus.json with the exported public corpus for the read-only Stock history page. Existing paginated endpoints and menu.view authorization remain unchanged. Help explains combined filters, the product link and preparation from the carte draft; it no longer offers immediate corrections in menu/stock. Verify the same revision in public support status and FR/HE/EN guides after deployment, without paid AI calls.

<span id="library-restock" />

## Save stock outside series

POST /api/v1/menu/items/:id/sales-stock/restock also accepts remaining stock for restaurants without series, requiring menu.edit and the active restaurant. expected_revision uses item.stock_revision; all size counters, validation and journal writes are atomic under the order stock lock. Series restaurants retain their series counters. Foreign sizes, invalid quantities and stale revisions fail without partial changes. Deploy this API before the Items UI. No schema or environment change.

<span id="staff-activation-pos-code" />

## POS code at staff activation

validate-invite returns pos_pin_required from the current scoped membership permissions (orders.manage or payments.manage), never the global or legacy role label. setup-account independently rechecks scope, role and permission requirements. Non-POS staff ignore a stale client PIN without writing one. Password, optional PIN, one-time invite consumption and JWT generation are atomic; failures preserve the existing invitation and credentials. Used, expired, ambiguous legacy and revoked links remain blocked with allowlisted error codes; unexpected persistence errors expose no SQL or tokens. No migration or environment change is needed. Deploy API before Admin; already emailed unused links require no data repair or resend.

A valid invitation returns the current restaurant language as restaurant.default_locale. New links also carry a lang hint for the page before validation. The account setup page allows a per-invitation language choice. Staff, owner and branch-manager messages use the scoped restaurant setting and include HTML and plain-text versions.

<span id="modifier-position-contract" />

## Conditional modifier contract

Migration 274 adds selection_config to the item/group link and selection_index to modifier snapshots. Deploy API and schema before compatible clients. Existing links without configuration retain their behavior. Rules use IDs verified against the restaurant and item; modifier sources are independent single-choice groups. Repeated positions are numbered 1 to 12 and require exactly one selection. The server recalculates prices, rejects duplicates, unavailable positions and hidden choices, and prefixes saved names for kitchen output. TypeScript/Dart caches and payloads retain catalog ID and position. Cross-restaurant copying remaps references. Additive API, translation and model changes do not alter existing payment, Google or delivery integrations. Documentation stays local until a reviewed Landing commit has been authorized and pinned; do not publish procedures ahead of their clients.

<span id="descriptive-variant-contract" />

## Descriptive variant contract

Option groups carry an item-specific role: price retains the absolute priced variant, while identity retains descriptive dimensions without changing price. selection_config conditions their positions on an independent priced format. Orders send option_selections separately from selected_variant_id and modifiers; positions and labels are snapshotted and guest clarifications remain private. Deploy migration 275 and the API before compatible clients. The server validates price, restaurant ownership and every choice. Historical groups retain their behavior until explicitly reconfigured.

<span id="unified-whatsapp-order-composer" />

## Verify the unified WhatsApp composer

The shared Admin composer handles individual orders and current-page selections through existing preview/send endpoints, without a new dispatch route, migration, API free text or changed automation triggers. App drafts stay local and require confirmation before discarding. Uncertain results retain their original dispatch ID across message-type changes. GET /restaurants/:id/message-templates admits settings.view or orders.manage behind EnforceRestaurantAccess; PUT and DELETE still require settings.edit. No credentials become readable. FR/HE/EN copy and the order/WhatsApp procedures cover the controls. Verify lost responses, partially eligible queues, changed orders and mobile RTL with synthetic fixtures; interface verification must not send real messages. WORKSPACE is a local-review pin only: replace it with an authorized immutable Landing commit before CI/publication and deploy the API before its matching Admin.

<span id="meta-template-image-proxy" />

## Meta WhatsApp template image

GET /api/v1/restaurants/:id/whatsapp/meta/templates/:templateId/image reads an approved Utility template image belonging to the restaurant’s Meta account. JWT, restaurant access and settings-read or order permissions are required. Responses are private and uncached, with verified JPEG/PNG bytes and a 5 MB limit. Signed Meta URLs and credentials are never returned. Previews and sends automatically include the Meta image when no file was explicitly selected; changed image content invalidates the previous manual confirmation. Retrieval failure returns an error without sending text alone.

<span id="weekly-series-rollover" />

## Verify the current batch without orders

The Series filter loads the restaurant’s lots and sends their reference to orders and reports. Each lot keeps its original key, service days, and local windows. An exception updates the upcoming schedule. An existing order keeps its promised day until individually rescheduled. History with no proven assignment remains accessible by fulfillment date. A civil-date interval starts at the local beginning of the first day and ends immediately before the local beginning of the day following the last day.

<span id="manual-weekly-ordering" />

## Control weekly ordering manually

Migration 277 adds restaurant_settings.batch_ordering_mode (calendar default, or manual). Scoped settings GET/PUT expose batch_ordering_mode; invalid values fail before persistence. Batch preview accepts the mode. Public/staff batch configs expose ordering_mode; manual mode returns empty opening/cutoff timestamps and uses the operational current series for dates and rotating-menu references. Manual admission bypasses only automatic intake clocks (weekly and pickup/delivery opening hours). orders_paused, rush mode, enabled services, restaurant ownership, test access, preparation, stock, payment and fulfillment-date validation remain authoritative. Entering manual mode clears a scheduled reopening while retaining the effective pause. Existing orders are not updated. Deploy API migration 277 before Admin/Web/POS; stage and verify all artifacts before production promotion.

<span id="series-stock-mode-conversion" />

## Convert current-series reservations

Existing series-stock routes accept transitions among count, measure and per_variant with expected_revision. Restock receives remaining quantity; Configure adds recalculated commitments, while carte preparation continues to use an initial allowance including commitments. The menu.edit scoped operation locks item stock and relevant orders/lines, converts their reserved_stock and counters, then records the journal in the same transaction. Commercial snapshots, ingredients, statuses and other series remain unchanged. Released reservations are converted without being committed again; produced food stays consumed. Inconsistent accounting or an unresolved historic size returns 422 stock_conversion_unavailable and rolls back the entire transaction. A concurrent lock or stale revision returns 409; explicitly reload and retry. Deploy this API before Admin offers mode changes on committed series. No additional migration or environment variable.

<span id="immediate-product-rule-confirmation" />

## Confirm a rule with stock

Staff POST /api/v1/menu/items/:id/sales-stock/availability and POST /api/v1/menu/items/:id/sales-stock/restock accept optional availability_rule_id. A positive value must identify a non-deleted rule owned by the authenticated restaurant; zero restores inheritance, and omission retains the assignment. The first route accepts a rule without override: no counters, commitments, forced state or other product fields are rewritten. With an override or stock adjustment, the whole request commits in one transaction under the reservation lock. A stale revision, foreign or deleted rule, or persistence error rolls back the entire request. Existing menu.edit and restaurant scoping remain; no new permission, route or migration. Deploy API before the Admin that saves the rule on Apply. A confirmed write followed by a failed read recovers by reloading rather than replaying stock. Omitted fields preserve existing clients.

<span id="explicit-recipe-stock-source" />

## Explicit stock source and reservations

Migration 279 adds stock_from_recipe to menu_items and item_stock_series, default false: existing configurations retain their behavior. POST /api/v1/menu/items/:id/sales-stock/restock with stock_source=recipe, empty mode and unit, null quantity and expected_revision actually selects recipe calculation. Optional availability_rule_id can commit in the same transaction under the stock/order lock. A conflict, foreign/deleted rule or error rolls back everything. Dormant manual counters and order snapshots are retained; new calculations and reservations ignore their limit. Returning to manual stock reactivates counters and adopts new orders without losing ingredient/preparation draws. Existing series conversions remain revision-checked and atomic. A global-counter conversion that cannot be proven from historical draws fails with stock_conversion_unavailable rather than reinterpreting them. Ready-stock sale must be disabled before selecting recipe stock. Public responses normalize inactive manual fields; staff receive stored_mode/stored_unit and recipe_configured for the editor. Other clients ignore added fields and retain their contracts. No permission or environment change. Deploy API before Admin, then promote the same development-verified artifacts. GET /api/v1/availability/items/:id/preview accepts optional serie_date to explain the displayed series; an invalid date returns 400. Details and status use the same active source and counters without mutation.

<span id="order-lifecycle-scoped-contract" />

## Scoped lifecycle and recovery contract

Lifecycle schema_version 1 keeps four independent axes, explicit scope and matching identities. Public reads contain only the requested Order. Check/session views are actual aggregates, not a representative batch copied across the scope. An absent field on an old server allows explicit legacy behavior; invalid or unavailable advertised data requires unknown/retry without a financial fallback. pending means payment is expected, not proof of an active attempt, and retains existing eligibility. A card authorization, actual active claim or uncertain operation journal retains its existing guards and resolution flow. Paid preparation does not reopen payment or the table. Drafts use secure storage isolated by account, restaurant, backend and installation. Deploy additive migration 280_check_submission_recovery_scope.sql before clients; retain the reference and food for explicit idempotent resumption, never automatic replay after restart. A financial merge requires reviewing the entire canonical bill before firing its food.

Admission of a new occupation without a canonical session sends start_if_free:true only after the boolean table_service_start_if_free capability. Verification and opening are atomic: if another visit appears after covers are chosen, 409 details.code=table_service_changed preserves the existing covers and session. An unavailable verification returns 503 table_service_unavailable; an unknown table remains 404. POS retains the draft, restores its prior selection and returns to floor-plan review instead of forcing the old context. Without the capability on an older API, the new guarded admission remains unavailable. The legacy contract without this flag or with false retains its behavior; it does not retroactively protect old clients. Deploy the API before the compatible POS.

<span id="personal-shift-end-preflight" />

## Verify the personal period before sign-out

Deploy the API before POS. GET /restaurants/:id/shifts/end-preflight is a personal JWT/restaurant-scoped read: direct schema_version:1 DTO with state ready/report_required/no_active_shift. shift_id is a required positive integer for ready/report_required and must be absent for no_active_shift. No contact, cash amount or device authorization is exposed. A historical reference may be expired/revoked/unlinked if it exists in the restaurant; this restores no cash access. Missing/foreign numeric reference returns409 shift_pos_reference_invalid; errors or ambiguity return503 shift_end_preflight_unavailable. A non-POS period with a nil reference retains its legitimate end.

The new client confirms ready then POSTs end with expected_shift_id; omitting the field preserves the legacy contract. Mutation relocks and rechecks the period and drawer: replacement/disappearance gives409 shift_changed, an open drawer409 cash_drawer_open, and an unconfirmed storage result on the new path503 shift_end_unavailable. Legacy errors expose no SQL detail. no_active_shift requires separate confirmation, a fresh personal GET and the same sign-in before local locking, without POST end. The local restaurant/backend cash journal retains priority; uncertain shift end keeps its dedicated GET current verification before another intent. Verifone journals remain separate. A missing route, unknown version/shape/state or error blocks without a financial fallback. No migration, enrollment or cash-binding change; no preliminary result bypasses mutation guards.

<span id="prepared-sumit-checkout-integration" />

## Prepared Sumit checkout integration

Local Sumit internal-checkout preparation adds restaurant-scoped capability, basket GET/POST and delivery-quote endpoints under /api/v1/public. The private receipt token is required for basket access. Staff creation requires orders.manage; hosted Admin card entry also requires payments.manage. The active provider and configured Sumit credentials are checked again before initiation. Recipient delivery quotes use server-resolved zones, fee, minimum and the retained service date; payment compares expected_total_minor to a fresh server total. One durable claim binds contacts and the provider URL. Uncertain creation stays blocked; expiry cancels through existing stock release. Deploy compatible API before Admin/Web and publish the coordinated guides. See the Sumit procedure.

<span id="prepared-order-existing-cart" />

## Prepared basket and restaurant presentation

A private Sumit prepared-order link enters the restaurant’s existing cart, then its checkout with the published colors, fonts and fields. The personal browser basket is retained; prepared items, prices and date stay fixed. Contact details and requested answers belong to this order, without loading an account or saved card. Custom answers bind when payment first opens. Delivery fees are recalculated and reviewed before payment. See the [Sumit procedure](/en/help/orders/internal-sumit-checkout).

<span id="delivery-weekday-contract" />

## Delivery weekday calendars

 Zone calendars accept days (one or more distinct weekdays 0–6) or legacy windows, without mixing both. New slots use restaurant hours and settings filtered by zone weekdays. Legacy windows supply only their weekdays for new bookings. Order creation rechecks the calendar, items and restaurant ownership; existing assignments use the order’s frozen availability. Prepared-basket quotes recheck weekdays and slots without a new production delay; fees, minimums and authorization remain separate checks. No schema change or data migration is required. Deploy the API before compatible clients and publish help with the product after development verification. This local preparation confirms no deployment.

<span id="option-choice-requirement" />

## Optional descriptive option contract

selection_config.required is an optional boolean on the descriptive item/group link. Absent or null preserves one required choice per position; false allows empty positions without fabricating a selection. Submitted choices still enforce restaurant/item/group ownership, activity, visible positions, uniqueness and required notes. Priced groups and modifiers cannot use this field to bypass their rules. Existing JSON storage needs no migration. Validate API, web, POS and Admin together; deploy the API and compatible consumers before exposing the Admin setting. Preserve existing catalogs and publish all three translations with the release.

<span id="order-lifecycle-v2-contract" />

## Additive order confirmation contract

The lifecycle v1 field is retained. Capability order_lifecycle_v2 advertises lifecycle_v2: explicit scoped reads, nullable amounts with currency/exponent and frozen policies. Handoff and closure operations recheck actor, restaurant, assignment, revision and units under locks and atomically journal the same request_id. GET operation confirms the original journal; absence remains unconfirmed and does not justify a new ID. Public responses contain only the own order, without parent scopes, private units or staff actions. Existing payment journals remain the sole monetary authority.

<span id="end-of-day-protocol" />

## Release the EOD contract before the POS

The end-of-day v1 contract and additive migration 285 add begin, current, ID read, terminal-result and finalize under /orders/end-of-day. Writes retain UUIDs and check restaurant, actor, physical authorization and installation. The end_of_day capability declares support without granting payment permission. The server transaction reserves the count and terminal identities; it contacts no provider. Dispatched precedes the native call, and an unknown outcome never becomes permission to transmit again. A durable confirmation may be recorded again with the same identity. Finalize atomically creates the immutable operational report and closes its reserved drawer without attendance or commercial closure. Release the API before the POS, validate development and promote the same artifacts. Current Ashrait callbacks justify no invented totals, batch number or fiscal certificate. Preserve old journals and permission/provenance checks. See docs/contracts/end-of-day-v1.json and public payments/end-of-day guidance.

<span id="cash-counter-inventory-assignment" />

## Main register assignment from Hardware

The device inventory returns cash_counter_role for the main iPad and eligible enrolled FoodyPOS iPads. The scoped restaurant owner can use PUT /api/v1/restaurants/:id/devices/:deviceId/cash-counter. Repeating an assignment to the same iPad returns 204. The switch takes the shared lifecycle lock and rejects an active close or an open drawer on the previous register. An existing closing handoff preserves the original drawer and its evidence. Verify restaurant and role boundaries.

<span id="end-of-day-shva-counts" />

## Verify SHVA counts in the Z report

Deploy the API that advertises end_of_day_ashrait_counts, then restart the compatible POS. After a confirmed CST Ashrait deposit, compare the debit and credit counts with the terminal report. Finalize and reopen the Z report in Drawer history. It retains both counts, including an explicit zero. An earlier Z report retains the data recorded at closing. To verify the paper copy, use Reprint SHVA report on the original POS and compare the reference and totals.

<span id="ordering-simulation-clock" />

## Evaluate a basket with a private simulated clock

The authenticated GET/POST /api/v1/delivery/ordering-simulation endpoints share existing coverage and calendar resolvers. GET returns the effective restaurant timezone and current server instant without caching; POST accepts a restaurant-local ordered_at minute and current basket. Settings access, menu view and order management are required under restaurant scope; item ownership, payload/quantity bounds and service activation are validated. Nonexistent or repeated daylight-saving minutes are rejected. Public delivery/scheduling queries and real checkout never accept this clock override. Current rules and ready stock are hypothetical inputs, not historical reconstruction; no order, stock reservation, payment or notification is created.

<span id="scheduled-acceptance-capability" />

## Scheduled acceptance compatibility

The lifecycle_v2.actions descriptor permits accept for scheduled as well as pending_review, with orders.manage and without held settlement. Prepared-checkout holds still apply afterward. No new writer is introduced: POST /orders/:id/accept still calls AcceptOrderWithWorkflow and setStatus, retaining restaurant-specific guards, notifications and shortcuts. No automatic early dispatch is added; only explicit staff action can advance the order. Date, slot and payment stay unchanged. Deploy the corrected API to development and verify separate and guided workflows before an approved promotion. No schema or client change is needed for clients already following capabilities. Publish the correction guides with that API release. For scheduled only, payment_status=pending keeps accept denied; pending_review retains its existing behavior.

<span id="pos-terminal-collection-contract" />

## Reserve physical card collection before native dispatch

On iPad, choose Card on the existing order or financial bill, review the payment-terminal dialog, and explicitly confirm Mini or Portable. The configured default is initially selected; there is no automatic fallback to another connected device. Cancelling sends no payment. On a Victa Portable running FoodyPOS, open that same saved order/check and use its integrated reader. Do not recreate the sale. A server reservation protects the physical terminal and the selected orders while collection is in progress. Another device or tender must wait. QR orders keep their separate IDs and payments.

If the result is unknown, preserve the original POS and terminal and recover the existing operation. Neither elapsed time nor restarting the app authorizes another debit. A definitive refusal or cancellation permits a new reviewed attempt. A confirmed approval must be recorded with its original reservation before it is released. This changes the destination review, not the existing receipt-printing settings; validate hardware, remote Portable operation and integrated printing with Verifone.

When terminal_refund_evidence is enabled, the enrolled register can include terminal references when it confirms a card payment. The API checks the sale, amount, terminal and installation, then encrypts the matching references. Retrying retains the first archive. Refunds follow the restaurant’s CST procedure.

After an internal iPad registry merge, the sealed installation must match the sole live enrolled iPad and the archived source device must carry the merge marker. The original terminal declaration and archived sale receipt must still match. Transaction history reports the remaining amount from confirmed credits on the original collection, independently of connection or pending attempts.

<span id="scoped-end-of-day-report-history" />

## Read finalized POS report identities

GET /orders/end-of-day/history requires payments.manage and a current enrolled POS installation. It returns at most twenty finalized report IDs and frozen periods for that POS, newest first. GET /orders/end-of-day/:id reads the exact scoped report. Both are read only and never release an active close or dispatch a terminal operation. The capability end_of_day_history gates older clients. New recorded card snapshots carry currency only with original matching sale evidence; archived reports are not rewritten using current restaurant currency.

GET /orders/end-of-day/preview reads the current POS period and attributable card collections without reserving anything. end_of_day_preview advertises the capability. Common history returns kind=cash or end_of_day, excludes duplicate drawers already included in a Z report and remains scoped to the authenticated POS.

<span id="manual-production-plan-choice" />

## Staff production-plan intent

POST /api/v1/orders accepts the optional staff-only boolean production_plan. Omission retains legacy behavior. False excludes the order from the production sheet and its date counts, including after payment, scheduling or automatic force_production changes. True pins a manual non-hosted order; an ordinary prepared link still waits for collected payment and events retain their confirmation gates. The server owns the persisted external_metadata.production_plan value and rejects direct metadata injection. Guest creation strips the input, and service-level guest calls cannot supply it. Explicit staff pin/unpin actions supersede the creation choice and restore the existing manual-override/automatic rules. No shared response model or schema migration changes; older POS and guest clients can omit the optional input.

<span id="device-receipt-contract" />

## Release device-scoped receipt requests

Local preparation: apply migration 289 and deploy the compatible API before POS. Receipt capabilities advertise device_receipts_version=1; updated clients send receipt_on_request=true for ordinary single/batch settlements. Payment uses its existing journals without an additional automatic receipt. Staff POST /restaurants/:id/printing/spooler/receipts requires orders.manage and identical restaurant context. It binds request_id, spooler_id, paid order_ids, assigned printer_ids and locale to one immutable request; an exact replay returns the original jobs and a changed intent returns 409. Integrated-terminal ownership proof remains required. The status GET is read-only and sends no document. Older clients and financial shares retain their contracts; kitchen dispatch remains separate. Synthetic tests do not certify physical installation or production delivery. Validate development before approved promotion of the same artifact.

The transaction_receipts capability advertises receipts from transaction history. The API checks restaurant access and payment permissions before returning a PNG. For paper, the register submits the selected transaction and one stable request ID for its destinations. Retrying the request returns the existing jobs.

<span id="terminal-fleet-declarations" />

## Global terminal declarations

In **Payments & devices → Terminal fleet**, find the terminal by restaurant, name or physical serial. Open **Terminal settings**, enter the ten-digit **SHVA terminal number** supplied by Verifone with its leading zeros, and select **Save**. FoodyPOS uses this number on its next connection. If the old value is still displayed, reopen FoodyPOS on the paired iPad. Enter an Ashrait login only when Verifone has supplied a separate one. The audit records the saved settings. To add a Mini to the list, choose **Register a Mini** and enter the restaurant, name and physical serial. Enable **Show forgotten terminals** to find an archived entry.

The staff-scoped device inventory can include a payment_terminal component with a physical_key derived from the fleet serial. Compatible POS builds use it to link a verified LAN profile to the same device. Inventory returns only the derived key for this purpose.

FoodyPOS displays the fleet identifiers and installment rules in read-only mode. In **Terminal fleet → Terminal settings → Installment payments**, select **Offer installments on this terminal**, enter the minimum and maximum sale in ILS and optionally the maximum number of payments allowed at checkout (2–999). Leave the count blank for terminal selection. Choose **Save**. To disable installments, clear the checkbox and save. The change takes effect when the POS reads the rules for the next sale. An active payment or closing can require reconciliation before saving a fleet change.

After **Forget device**, use **Register a Mini** with the same serial. Numeric Verifone serials work with or without the printed hyphens. Registering the Mini again at its last restaurant restores its record and settings. To move it, forget it at the old restaurant, then register it at the destination and enter the banking identifiers assigned to that restaurant. Prior batches stay with the original restaurant.

<span id="terminal-fleet-change-requests" />

## Prepare a terminal change

Open Verifone maintenance on the original device. Choose a bank configuration change, a replacement in the same restaurant, or a transfer to another restaurant for a device declared Returned. Select the destination when required, enter the requested identifiers and choose Prepare change. Review the saved target declaration and requested values in the history. The record includes the serials, actor, time and revisions. If the declaration changes before saving, refresh the inventory and review the request again. Open the original terminal’s history to cancel an unused request. Prepared status records the proposed change in Foody. Applying it and verifying the bank configuration require the regional Verifone procedure and CST validation.

<span id="terminal-fleet-cst-maintenance" />

## Test Ashrait maintenance on one CST terminal

Internal CST procedure. Allowlist the verified physical terminals on the API with migrations 309–312 and use a compatible diagnostic POS build. To demonstrate a refund or recover a sale on a CST-enrolled Victa Mini, use its saved profile and the iPad that started the sale. You can start the sale directly. If a refresh of those same settings is already underway, the Mini’s acknowledgement automatically closes the request.

To change bank identifiers, resolve pending payments and close the previous batch. In Backoffice → Terminal fleet → Verifone maintenance, prepare a change for the same device and restaurant with values assigned by Verifone. Keep the existing login as the starting configuration. Authorize DID assignment only if it changes; FoodyPOS sends SetVhqDeviceId with the requested DID. After acknowledgement, or directly for a SHVA-only change, authorize the parameter download. The POS uses the new SHVA number for DownloadAshraitParameters when it changes. No direct VHQ API account is needed. Read the applied values on the intended terminal and record the verification in Backoffice. Only then does the new configuration become active for normal POS synchronization. If an outcome is unknown, record a saved result or verify the state on the original terminal before authorizing another command. Replacement and transfer remain separate procedures.

Test the Mini with its iPad and the Portable one at a time. On each device, verify an approval interrupted before recording, a restart during authorization and an approval followed by transmission before recovery. Use a fresh check for each case. Resolve a matching approval on the original check once. Keep refund and Void tests separate.

Verify one transmission and one SHVA reference per physical reader, even when numbers match. Compare sales and refunds separately by count and amount with that device’s X. Reuse the original report for any review. For CST parameter maintenance, check the acknowledgement on each selected device.

<span id="configurable-fulfillment-compatibility" />

## Prepare configurable fulfillment contracts

Local preparation: nullable dated/revisioned shelf stock and optional zone deadlines configure no restaurant automatically. Private APIs verify restaurant ownership and existing permissions. Public calendars and submission remain authoritative; private quantities are not added to the public item contract. Historical series leftovers use the operational service series for display and reservation, independently of the next preorder series. Verify defaults, reservation races, pre-production releases, older editors and translations; retain payment providers and existing orders. Migration 288/API precede Admin/Web. Export the identical corpus after runtime validation and pin the reviewed immutable Landing commit before CI. Verify the develop artifacts, then promote those exact artifacts under the approved release workflow; source review alone does not attest production availability.

<span id="current-pos-financial-context" />

## Authenticate the current POS financial context

Compatible clients send X-Foody-POS-Token only to the trusted authenticated orders API and their own shift-end/preflight endpoints, never public or redirected destinations. The API retains only a hash in a request-scoped service copy, validates restaurant ownership, expiry, revocation and installation, then locks the employee interval and original/current credentials in stable order. Attendance never moves. Missing proof keeps the legacy original-device rule; explicit invalid proof fails closed. Cash, EOD, card reservations and financial portions share this identity. Logout retains original and current cash duties. Deploy API before clients; no migration or environment change.

<span id="courier-stop-results" />

## Courier navigation and result contract

Deploy migration 313 before the matching API and Admin. The restaurant-scoped courier navigate and issue routes require an active route and its assigned courier context. Navigation records the stop awaiting a result. Only one pending stop may reserve navigation per route. An issue preserves an audited unsuccessful attempt without completing the order. It removes the order from automatic courier selection and guest GPS tracking until a new route starts. Order managers can send a push reminder to the assigned courier’s registered devices.

Courier responses omit the route line and hide customer data outside the open stop. Courier accounts receive refresh events without order details on the live connection. This correction uses the existing migration 313.

<span id="reset-order-and-cash-test-data" />

## Reset order and cash test data for a restaurant

From the API repository, use scripts/cleanup_orders.sh with --yes and --restaurant-id for the intended test restaurant. Confirm the database address and restaurant before running the script. It deletes orders, open tickets, POS payments and closing history and frees the tables. The transaction aborts if a payment, return or transmission still requires a result. Verify the procedure with synthetic data.

<span id="backoffice-module-access-contract" />

## Verify the Backoffice software and access responses

As a Foody superadmin, load the feature catalogue and verify that the software catalogue matches Foody Landing and that the legacy plan definitions are still present in the API. On development, request the restaurant detail for a modular pilot restaurant and check that its feature flags match the current trial or verified agreement. For an existing restaurant, check that the response continues to use its stored plan and manual flags.

<span id="forget-device-inventory" />

## Forget a device or delete it from inventory

Open **Terminal fleet → All devices**, find the device and check its restaurant. Select **Forget device** and confirm to disconnect it and remove its assignments. Forgotten devices disappear from the active list. For a payment terminal you can also use **Payment terminals**. Finish any pending terminal operations or print jobs and resolve the dependencies shown before forgetting the device.

To remove its entry as well, select **Show forgotten devices** (or **Show forgotten terminals**), then **Delete from inventory** on the device’s row and confirm. This removes it from both inventory views. Past transactions, closings and their device references are preserved.

To use a forgotten Mini again, choose **Register a Mini** and enter its printed serial number. Deleting it from the inventory first is optional. After deletion a new registration starts with a fresh terminal declaration.

<span id="authentication-security-rollout" />

## Deploy development access protection

Deploy the compatible API with protection disabled, then Admin, Backoffice and POS clients. Verify authenticator enrollment, recovery codes, invitations and manager sign-in before activation. Ordinary staff retain PIN access; a manager cannot start initial enrollment with a PIN alone. Authentication tables and security journals are excluded from environment copies. Configure private keys, independent backups and alerts, confirm subscriptions, then test restoration and notification delivery. After activation, use a compatible version: rollback to an older version without this protection is blocked. These checks are not tax certification or production release approval.

<span id="native-fiscal-test-scope" />

## Keep native fiscal documents within the test scope

Native receipts, invoices, credits and exports remain limited to nonproduction tests, an authorized administrator and explicitly configured demonstration restaurants. They are disabled by default. Documents are marked TEST and use their own numbering series. Verify archives, integrity, restoration and the export simulator before changing the scope. Simulator acceptance is not software registration; Invoice4U remains the operational issuer until fiscal commissioning is approved.

<span id="confirm-account-pos-sign-in" />

## Complete POS account sign-in

Deploy the API before the compatible POS client. After account verification, POST /restaurants/:id/pos-devices/current/confirm-pin checks the current staff session, the enrolled device for that restaurant and the PIN of that same user. Success returns 204 and starts or resumes the user’s shift using the existing session. Validate with a synthetic user by completing MFA once, confirming their PIN, retrying the request, and checking that a different user’s PIN is refused. The shared PIN screen continues to use /auth/pos/pin-login and the account’s second-factor policy.

<span id="development-print-push" />

## Enable the development print push

Use the development deploy workflow with the APNs Sandbox key for FoodyPOS and an explicit development restaurant list. Compose mounts the key as a read-only secret. Verify the silent wake and Double ding banner on an enrolled development iPad before requesting production promotion.

<span id="courier-preview-and-manual-sequence" />

## Shared courier route visibility and manual order

Apply migration 371 with the compatible API before Admin. New plans from Admin explicitly send courier_full_preview. Existing routes become full preview only after the scoped preview update. A valid share returns only the assigned route. Stop by stop omits closed destinations and route geometry. Full preview returns names, addresses, coordinates and geometry, with contact and handover details limited to the opened stop. Reorder validates the previously displayed sequence and the current route inside the write transaction. The existing optimize endpoint accepts preserve_order for a measurement in place.
