---
title: Use Foody Assistant on iPhone
description: >-
  This guide accompanies the iPhone chat pilot for restaurant owners and managers. The restaurant name appears at the
  top of the conversation.
apps: both
tags:
  - analytics
  - owner-assistant
updatedAt: '2026-12-12'
featureId: owner-assistant
audience: internal
releaseStatus: local-release-unverified
---
The iPhone chat shows reports for the selected restaurant according to the signed-in account’s Foody Admin permissions. Its name appears at the top of the conversation.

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

<span id="rank-sales-series" />

## Rank series by sales

In the restaurant chat, ask “Which series had the most sales?” The first result has the highest revenue over the available history. The report shows its period, currency, ties for first place and order counts. Orders assigned to a series keep their lot identity after rescheduling. Older orders with only a service date are grouped by that date. Open Sales report to see the ranking and export it as a PDF. An older single-series answer can offer Recalculate ranking.

<span id="ask-sales-reports" />

## Ask for sales reports

Ask for sales on one date or over a range, a comparison with another period or series, sales by item or customer, or a breakdown by day, week, month, order type or payment method. Specify the dates and the item or customer name when needed. Reports use Foody Admin’s revenue rules, the restaurant timezone and the displayed date basis. Customer reports also enforce courier restrictions. The chat rechecks permission to view reports in history when staff access changes.

<span id="active-orders" />

## Count orders in progress

Ask “How many orders are in progress?” The count uses the selected restaurant’s In progress queue in Foody Admin across all dates. It includes orders ready for pickup or delivery. Tap Refresh for a new count. Your account needs permission to view or manage orders.

<span id="browse-owner-orders" />

## Browse orders and find an order

Ask “Which orders are in progress for this series?” for the current series’ active queue. “Show me the orders” displays the order number, customer name, recorded city, status and total. Tap a row or ask “Show order #120”. You can also search by customer name. If several orders match, choose a number. Details include items, recorded contact details and payment status. Use Next orders to continue or “Only deliveries” to narrow the previous list. Searches use your order viewing permissions at the selected restaurant.

<span id="mark-owner-order-ready" />

## Mark the open order ready

In chat, ask “Open order number 120”, then “Mark it as ready”. You can also give the number in the same request. The selected restaurant’s order management permission and Foody Admin preparation rules apply. A delivery becomes Ready for delivery. The reply shows the order number and saved status. If its status changed in the meantime, read the updated details. When several orders are listed, open one or give its number.

<span id="read-live-replies" />

## Read or stop a live answer

Type a request and tap the send arrow. Order results appear as they arrive. When the restaurant’s AI account responds, summaries of free-form searches appear as text is generated. Tap the square to stop the response. After scrolling up, use the down arrow to return to the latest message. History keeps the answer recorded by Foody. A confirmed order keeps its number.

<span id="create-internal-order" />

## Place an internal order

Write “I want to place an order for a customer”. Give the name, phone, service date or “now”, and pickup or delivery. You can give several details together. Add items such as “2 Tiramisu, 1 Lunch combo”. The chat asks for missing quantities, sizes, options and each combo choice from your catalog. For delivery, give the address, city and fee. Specify cash or card at handover and whether to add it to the production plan. Check the summary and reply “Confirm”. Foody returns the order number. Creating an order requires order management permission.

<span id="choose-languages" />

## Choose the app and assistant languages

Open Settings in the restaurant dashboard. App language can follow the device or use Français, English or עברית. Assistant language controls chat replies, reports and amounts. It can follow the app or use another language. Choices are saved on this device. Your original messages keep their wording.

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

<span id="kitchen-shift" />

## Run the kitchen from chat

Select a restaurant and choose “Kitchen service” to see its briefing and browse the areas available to your account. Try “Low stock”, “Recipe for Tiramisu”, “Purchase orders”, “Service reports” or “Food cost”. Reads and changes use the account’s permissions and the restaurant’s modules. Open the workspace from a reply to use the detailed Foody Admin forms.

<span id="kitchen-receiving-production" />

## Receive ingredients, produce batches and follow lots

With kitchen management permission, provide the quantity, unit and exact ingredient name, for example “Receive 5 kg of Flour”. “Produce 2 kg of Dough” records the batch and deducts its recipe ingredients. To trace a delivery supply the actual observations, supplier lot, label expiry and receiving decision. Review the proposal before confirming. “HACCP checks” shows the restaurant’s recorded receiving controls. On iPhone, select dictation in the delivery voucher or recipe import form. Allow microphone access when prompted and review the extracted lines or transcribed text before saving.

<span id="kitchen-chat-documents" />

## Receive part of a purchase order, enter a delivery and edit a recipe in chat

In Kitchen service, ask “Partial receipt for purchase order #42”. The chat shows the balance of each line. Reply with the delivered amounts, for example “2 kg of Flour; 3 l of Milk”, review the preview and select Confirm. The batch credits these quantities and the order remains open until fully received. When finishing the order in Foody Admin, enter the cumulative amounts received. For a separate delivery, enter “Delivery note from North Mill: 2 kg of Flour; 3 l of Milk”. You can add a unit price before tax to each line. For a recipe, open “Recipe for Tiramisu”, then enter “Set Flour to 250 g; prep time 18 min”. You can also edit a step or the recipe notes. Use the restaurant’s item names. All three actions are confirmed in chat and require management permission and the corresponding capability. If someone else changed the order or recipe, review the updated preview before confirming.

<span id="cost-and-series-carte" />

## Check recipe costs and prepare the next menu

Ask “What are the food costs of my products: Salads?”. Each recipe or size shows theoretical ingredient cost per serving, its share of the ex-VAT selling price and the ingredient margin. Missing recipes or prices are identified. The service report separately gives actual cost for the period. “Show me the current series menu” displays its sections and items. With menu editing permission, ask “Prepare the next series menu”. Choose the rotating menu if prompted, then say “Add Tiramisu to Desserts” or “Remove Tiramisu from Desserts”. Changes are saved in the private draft for the next series. The menu on sale keeps its published version.

<span id="answers-guides-and-web" />

## Ask questions, read guides and check the web

Ask a general question such as “What is the difference between food cost and gross margin?”. Ask “How do I invite a team member in Foody?” to find the relevant Foody guides. Ask normally about recent public information. The assistant searches the web when it needs to verify an answer. Tap a citation in the answer or a title under Sources to open the page. You can return to the order draft in the same conversation.
