---
title: Use Foody on iPhone
description: >-
  This guide accompanies the iPhone chat pilot for restaurant owners and managers. The restaurant name appears at the
  top of the conversation.
apps: both
tags:
  - analytics
  - owner-assistant
updatedAt: '2026-12-20'
featureId: owner-assistant
audience: internal
releaseStatus: local-release-unverified
---
Foody opens the dashboard for the selected restaurant. Home, Orders, Foody AI and More use your account permissions for that restaurant. Use Foody POS for checkout and payments.

> **Release availability must be confirmed**
> This application exists in the source workspace. This guide does not confirm public distribution or availability in your installed release.

## Availability and access

Sign in with your Foody account and choose the restaurant. The Foody AI tab works at restaurants where the feature is enabled. Reports require analytics access. Marking an item sold out requires menu editing access.

<span id="navigate-foody-mobile" />

## Use the four mobile tabs

In **Home**, use the date filter for Today, the last 7 or 30 days, or the current series when available. Pinned reports appear below the dashboard. In **Orders**, filter by status and search by name or order number. Tap a row to open its details. **Ask Foody AI** drafts a message with its number. **New order** opens the catalog and cart for manual entry. **More** lists the tools available at the selected restaurant. Tap the name to switch restaurants or the gear to open **Settings**.

<span id="iphone-item-editor" />

## Edit an item on iPhone

In **More → Items**, tap an item to view its photo, description, price and availability. With menu editing permission, change the photo, details, category, base price or visibility, then tap **Save**. If Foody AI is available, **Draft with Foody AI** suggests a description. Review it, tap **Use description** to insert it, then tap **Save**. **Menus and channels** opens menus in Foody. Inspect variations, modifiers and combo steps on the item. Under **Manage item stock**, select **Sold out** or **Automatic** and check the date. **Apply now** changes availability immediately for the current series or the catalog if series are disabled. Advanced settings for variations, modifiers and stock are available in Foody Admin.

<span id="iphone-recipe-cards" />

## View, create and edit recipe cards

In **More → Recipe cards**, choose **Products** or **Preparations** according to your access. Search by name and open the recipe. **Recipe and food cost** on the item page opens the same screen. If ingredient quantities vary by size, select the variant first. Tap a preparation to see batch quantities, yield, steps and notes when available. Return to the product to resume the same variant.

In **Foody AI**, ask for “Recipe for the product Pizza Napoli” or “Recipe for the preparation Pizza dough” using your recipe name. Tap **Open recipe card** or choose a name in the results.

With kitchen management permission, tap **+** to select an existing product or create a preparation. Tap the pencil to edit a card. Add quantities and units per serving or per batch. Leave a variant blank to inherit the default, or enter zero to exclude the ingredient. Check the batch yield and shelf life of preparations used across products. Enter steps in order, add durations and photos, then tap **Save**. Reopen the card if someone else has changed it.

In chat, try “Create preparation House dough with 500 g Flour” then “Yield 750 g”, or “Create recipe for product Pizza with 150 g House dough ; 250 g House dough for variant Large”. Add a step, attach a step photo, review and confirm. Use your restaurant’s names. Saving a card does not start production.

<span id="service-prep" />

## Prepare for service

In **Foody Admin**, open **AI** in the sidebar. On mobile, tap **Foody AI**. With order and kitchen access, ask “Prep for Sunday service”. Check the restaurant and the date in its time zone. Without scheduled orders, the forecast uses matching weekdays with sales in the past six weeks. When there is no history, specify dishes and quantities.

1. When a service has multiple dishes, **All dishes** combines their requirements. Select the name or photo to choose one dish. On mobile, you can also swipe across the dish or search a long list by name. Prep, recipe and purchases now cover that dish alone. Return to **All dishes** to check shared stock before ordering. Use **−** and **+** to simulate another quantity. Recalculating clears checkmarks for that dish and the full service.
2. Under **Prep list**, select a preparation or **Where do I start?**. Foody suggests the longest outstanding preparation with a known duration. If no times are recorded, it follows list order. Ingredients cover the amount left to make after deducting prepared stock. A portion has a weight only when the recipe specifies it.
3. Follow the recipe with **Next step**. **Done, next** checks off the preparation and opens the next one. Use **Undo check** to correct a mistake. After visiting **Purchases**, choose **Resume prep** to return to your step. **Still to do** hides checked tasks.
4. When the plan is the latest chat reply, select a suggestion or type “What about 20?”. If several dishes are displayed, choose the one to recalculate. You can also name it, for example “What about 20 Signature?”. Check the dish and quantity before continuing.
5. Under **By dish**, compare per-serving amounts with totals. Under **Purchases**, review shortages, packs and deliveries. **Purchase budget?** estimates the cost of missing supplies for the selection. Missing prices or incomplete recipes may prevent a total.

The checklist and simulation leave inventory unchanged. With permission and complete supplier and price details, review the items before saving a draft. No order is sent.

<span id="iphone-chef-shopping" />

## Plan purchases and prep

Ask **Foody AI** “What should I order for tomorrow’s service?” for scheduled demand still to deduct. Without scheduled orders, the estimate uses comparable sales days from the past six weeks. Without history, specify dishes and portions.

For an event use your menu names, for example “What should I order for 100 White Ceviche and 100 Mini Tuna tomorrow evening?” Select variants and adjust with “Set Mini Tuna to 120”. Only the event is included unless you add tomorrow’s service. Avoid adding it twice if already scheduled.

You can also say “I need to make 100 mini brioches tonight”. An exact menu name takes priority. If “Brioche Mini” is the only match, Foody AI can recognise it too.

Try “How many brioches should I expect on Sunday?” followed by “And mini?”. Foody AI averages Sundays with sales over the last six weeks, including days when none of that dish sold. It rounds up and covers at least the quantity already ordered. Without a comparable service it reports only known orders.

“How much flour is left?” followed by “And tartar sauce?” shows recorded quantities for the ingredients and preparations you can access. For a preparation this is stock on hand, separate from recipe yield. These questions work without a configured AI account. For other questions the owner can check **Settings → Account → AI account and billing** in Foody Admin.

Check flagged recipes and units. The calculation accounts for prepared inventory, yields, stock and outstanding sent purchases due on time. With no time given, the cutoff is the start of the day. Tonight and tomorrow evening mean 18:00 local restaurant time. Check net quantities, whole packages, estimated cost before tax, supplier windows and prep tasks by duration where available. No orders are sent and inventory stays unchanged.

<span id="iphone-chef-review" />

## Improve food cost and review service

Ask “Optimize food cost of Tiramisu” then “Target 30%”. Check the main cost drivers, variants and required savings. The restaurant target applies when available unless you specify one. The 5% reduction is a simulation. Recipes and prices remain unchanged.

Ask “Last service review” or “Review yesterday’s shift”. The latest closed report takes priority. Open reports are provisional. Compare expected use with counted consumption net of waste and review declared waste separately. Complete counts and sales records before drawing conclusions. Test one action next service.

<span id="iphone-menus" />

## Prepare and publish a menu

In **More → Menus**, select a menu or tap **+** to create one. New menus start with sales channels off. If you have editing permission, tap the pencil to select **Point of sale** or **Online**. For a rotating menu, check the series date before editing groups. In **Series stock**, select an item and enter its initial quantity or the quantity for each variant, including existing orders. These limits apply to all menus in this series when you publish. Tap **Choose items** in a group, make your selection and tap **Done**. Use **…** to move an item or remove it from that group. **Save** keeps a draft shared with Foody Admin. Tap the eye for a private preview, then tap **Publish** and confirm the menu and series. Read-only access lets you view and preview the menu.

<span id="iphone-more" />

## Check customers, team, purchases and service

In **More → Customers**, search for a customer and tap the name. Depending on permissions, open previous orders or tap **New order** to use the name and phone number. **Team** lists staff contact details. **Suppliers and purchases** shows suppliers and purchase lines. **Kitchen operations** includes service reports and scheduled production. For advanced tools, tap **…** then **Advanced tools in Foody Admin**. In **Stock**, search for an ingredient or filter by **Low stock**. Tap the row to enlarge the photo. With stock management permission, tap **Add photo** or **Edit photo** to select an image. To clear the photo, tap **Remove photo**. Tap **Save** to finish. Quantities stay the same. Series stock uses the catalog item photo.

<span id="sales-report" />

## View and export today’s sales

Tap the sales suggestion and open Sales report for revenue, order count and average ticket. The report shows the date, time zone and date basis. The chart compares the two displayed days. Export PDF opens the iOS share sheet with the saved figures.

<span id="pin-and-refresh-reports" />

## View, export and pin a report

Ask for “Daily sales for the last 7 days”, then say “as a table” to change the view. Open the report and choose **Table**, **Bars**, or **Line** for time series. Use **Export CSV** to share the data. **Pin report** adds it to **Business overview** and **Pinned reports** on **Home**, where figures are recalculated for the selected restaurant on opening and refresh. Use **Unpin report** to remove it. Account permissions apply to every read.

<span id="owner-ai-tools" />

## Open Foody AI tools

Tap **Chat tools** next to the message box. View collections and recorded returns if you have transaction access. **View team activity** shows orders entered by team member. For local events or weather, complete the city in the prompt. Add details to a description, campaign or team announcement prompt, then copy the draft for review. **Import a menu** opens the Foody Admin tool under your account permissions. **Create an item image** opens the Foody Admin catalogue. Choose an item and open its image tool. **Contact Foody** gives the contact form link. Use the buttons below an answer to mark whether it helped.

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

Enter your request and tap Send. An indicator under your message shows what Foody is doing while it looks up restaurant data, guides or information on the web. Lists and text appear as the response arrives. Tap the square Stop button when available. With reduced motion enabled, the progress label stays visible. After scrolling up, tap the latest message arrow to return to the bottom.

<span id="create-internal-order" />

## Place an internal order

In **Foody AI**, describe the order with the details you know. Chat asks for missing details, including the customer, phone, pickup or delivery, service date, quantities and variations or combo choices. For delivery, specify the address, city, access details and fee. Tap a suggested choice or type your answer. In the summary, **Edit cart** helps you correct the items. **Confirm order** records the order and opens its details. For an immediate order, **Send to kitchen** starts preparation. Scheduled orders keep their service window. This workflow requires order management permission.

<span id="choose-languages" />

## Choose the app and assistant languages

In **More**, tap the gear to open **Settings**. App language can follow the device or use Français, English or עברית. Assistant language controls chat replies, reports and amounts. It can follow the app or use another language. Choices are saved on this device. Your original messages keep their wording.

<span id="current-series-stock" />

## Mark an item sold out

For a restaurant using fulfillment series, choose Mark an item sold out, enter its name and send the prepared message. An exact, unique name applies the change immediately. When a name or a free-form request needs clarification, choose the item using its category and series. The result identifies the item and series changed.

<span id="resume" />

## Resume a conversation

Reopen the app or tap Conversations to find your dated results for this restaurant. New conversation starts a separate thread. After a network interruption, Retry reuses the same request. The three-line menu at the top right opens the restaurant dashboard. You can still open this menu if the server reports that chat is unavailable.

<span id="appearance" />

## Choose the app appearance

In **More**, tap the gear to open **Settings**. Under Appearance, choose Dark or Light to keep that appearance when you reopen the app. System follows the iPhone setting. The chat and onscreen reports use your choice. Exported PDFs have a white background.

<span id="restaurant-model-account" />

## Choose the provider for free-form requests

The owner manages the account under Foody Admin → Settings → Account → AI account and billing. In the iPhone pilot, ask about today’s sales in your own words. OpenAI or Claude interprets the request using the restaurant’s key or its authorized Foody demo account. The report uses the signed-in restaurant’s sales. Built-in shortcuts remain available without a model call.

<span id="kitchen-shift" />

## Run the kitchen from chat

Select a restaurant and choose “Kitchen service” to see its briefing and browse the areas available to your account. Try “Low stock”, “Recipe for Tiramisu”, “Purchase orders”, “Service reports” or “Food cost”. Reads and changes use the account’s permissions and the restaurant’s modules.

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

<span id="iphone-personal-dashboards" />

## Use the same reports on iPhone and in Foody Admin

In **Home**, tap the dashboard name. Choose a saved view, a new dashboard or the **Friday series** template. In **Foody AI**, ask “Create a Friday series dashboard with sales and remaining stock”, then “Add the average ticket and a warning at 80% capacity”. Tap **Customize**, check the preview and save. On supported reports, **Add to dashboard** keeps the original reporting period.

In **Customize**, choose **Current series** to follow the restaurant schedule, or pick a date to keep it fixed. With **Friday** and **4** previous series, the chart shows the selected series and up to four earlier Fridays with sales. The weekday comes from the original series date, even when someone ordered on a different day.

Use **Compare with** to choose the last Friday with sales or the average of the previous Fridays. Select the change to see the dates and calculation. A zero reference has no percentage change. The information icons explain each setting.

At an 80% threshold, **Low stock** appears once reservations reach 80% of an item’s or variation’s starting stock. Reserving 20 of 23 units shows 87%. **Sold out** includes items manually marked unavailable. The threshold alone does not block sales or send notifications. In stock and capacity rows, each variant uses the item photo when available.

Sign in to Foody Admin with the same account and restaurant to see your views. Pull down on Home to refresh. Thresholds appear on the dashboard for configured series stock. Use the three-dot menu for CSV or PDF. Deleting a dashboard removes it on all your devices.
