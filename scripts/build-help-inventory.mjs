import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const landing = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arguments_ = process.argv.slice(2);
const at = arguments_.indexOf('--workspace');
if (at < 0) throw new Error('Pass --workspace <service-root-map.json>');
const roots = JSON.parse(fs.readFileSync(path.resolve(arguments_[at + 1]), 'utf8'));
const workspace = path.dirname(landing);
const features = JSON.parse(fs.readFileSync(path.join(landing, 'docs/help/catalog/features.json'), 'utf8'));
const languages = ['en', 'fr', 'he'];
const digest = value => crypto.createHash('sha256').update(value).digest('hex');
const sourceExtension = /\.(?:tsx?|jsx?|mjs|css|go|dart|swift|kt|m|h|json|arb)$/;
const sourceRoots = /^(?:src|app|components|lib|services|store|internal|config|cmd|ios\/Runner|ios\/AppIntents|android\/app\/src)\//;
const excluded = /(?:^|\/)(?:__tests__|test|tests|node_modules|build|Pods|\.dart_tool|generated|l10n\/app_localizations[^/]*)(?:\/|$)|(?:\.test|\.spec|_test|\.g|\.freezed)\./;
const glob = value => new RegExp('^' + value.split('**').map(part => part.split('*').map(x => x.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('[^/]*')).join('.*') + '$');
const selectors = features.map(f => ({ id: f.id, service: f.selectors, compiled: Object.fromEntries(Object.entries(f.selectors).map(([service, paths]) => [service, paths.map(glob)])) }));
const git = (root, ...args) => { try { return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
function walk(root, dir = '') {
  const entries = [];
  for (const item of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    if (item.name.startsWith('.') || ['node_modules', 'Pods', 'build', 'vendor'].includes(item.name)) continue;
    const file = path.posix.join(dir, item.name);
    if (item.isDirectory()) entries.push(...walk(root, file));
    else if (item.isFile()) entries.push(file);
  }
  return entries;
}
function routePath(file) {
  return '/' + file.replace(/^(?:src\/)?app\//, '').replace(/\/(?:page|route)\.[jt]sx?$/, '')
    .split('/').filter(x => !/^\([^)]*\)$/.test(x) && !x.startsWith('@')).join('/');
}
function flutterRoutes(source, classes) {
  const paths = [...source.matchAll(/path:\s*['"]([^'"]+)['"]/g)];
  return paths.map((match, index) => {
    const block = source.slice(match.index, paths[index + 1]?.index || source.length);
    const componentSources = [...new Set([...block.matchAll(/\b([A-Z]\w*)\s*\(/g)].flatMap(m => classes.get(m[1]) || []))];
    return { kind: 'flutter-route', route: match[1], line: source.slice(0, match.index).split('\n').length, resolution: match[1].startsWith('/') ? 'absolute' : 'relative-to-parent', componentSources };
  });
}

const services = {};
const surfaces = [];
for (const [service, configuredRoot] of Object.entries(roots)) {
  const root = path.resolve(workspace, configuredRoot);
  const hasGit = !!git(root, 'rev-parse', '--show-toplevel') && git(root, 'rev-parse', '--show-toplevel') === root;
  const listed = hasGit ? [...new Set((git(root, 'ls-files') + '\n' + git(root, 'ls-files', '--others', '--exclude-standard')).split('\n').filter(Boolean))] : walk(root);
  // Only authored migration selectors opt SQL into evidence. Do not expand the
  // review to every historical migration or to compressed/database data files.
  const explicitMigration = file => service === 'foodyserver'
    && /^migrations\/[^/]+\.sql$/.test(file)
    && selectors.some(feature => feature.compiled[service]?.some(pattern => pattern.test(file)));
  const files = listed.filter(file => ((sourceRoots.test(file) && sourceExtension.test(file)) || explicitMigration(file)) && !excluded.test(file) && fs.existsSync(path.join(root, file))).sort();
  const classes = new Map();
  for (const file of files.filter(f => f.endsWith('.dart'))) for (const match of fs.readFileSync(path.join(root, file), 'utf8').matchAll(/\bclass\s+(\w+)/g)) classes.set(match[1], [...(classes.get(match[1]) || []), file]);
  const sources = {};
  for (const file of files) {
    const bytes = fs.readFileSync(path.join(root, file));
    const text = bytes.toString('utf8');
    const matched = selectors.filter(f => f.compiled[service]?.some(pattern => pattern.test(file))).map(f => f.id);
    // The unified payment-history reader lives in orders for existing data
    // access, but it does not change order creation, types or fulfillment.
    // This extracted resolver classifies cash POS access failures only; it does
    // not introduce order creation, fulfillment or order-type procedures.
    const cashGuaranteeModule = (service === 'foodyserver' && ['internal/common/cash_guarantee.go','internal/orders/cash_guarantee.go','internal/payment/cash_guarantee.go'].includes(file)) || (service === 'foodyadmin' && file === 'src/components/orders/CashGuaranteePanel.tsx');
    // Dedicated EOD and guarded cash presentation do not change ordinary
    // order handling or offering/void procedures.
    const endOfDayModule = service === 'foodyserver' && /^internal\/(?:orders|common)\/end_of_day[^/]*\.go$/.test(file);
    const guardedCash = service === 'foodypos' && file === 'lib/features/orders/presentation/cash_collection_guard.dart';
    const eventModule = (service === 'foodyserver' && ['internal/common/order_event.go','internal/orders/event_orders.go','internal/orders/event_edit.go','internal/payment/event_hold.go','internal/payment/event_checkout.go','internal/menu/event_settings.go','migrations/286_internal_event_orders.sql'].includes(file)) || (service === 'foodyadmin' && (/src\/components\/orders\/EventOrder[^/]*\.tsx$/.test(file) || file === 'src/lib/orders/event-order-copy.ts')) || (service === 'foodyweb' && ['components/EventCheckoutFields.tsx','lib/event-order-copy.ts'].includes(file)) || (service === 'foodypos' && file === 'lib/core/ui/event_order_badge.dart');
    // These dedicated item-to-carte modules do not configure variants, recipes,
    // modifiers or other features covered by the broad menu-item selectors.
    const itemMenuAssignmentModule = service === 'foodyadmin' && [
      'src/components/MenuGroupPicker.tsx', 'src/components/menu-item/ItemMenuSaveNotice.tsx',
      'src/lib/item-menu-assignments.ts', 'src/lib/itemDraft.ts',
    ].includes(file);
    const sandboxBillingModule = matched.includes('foody-billing-sandbox');
    // Private Foody sales documents have their own internal procedure; broad
    // API/runtime/component selectors do not make them customer API workflows.
    const commercialDocumentModule = matched.includes('backoffice-commercial-documents');
    // These helpers belong only to the internal second-factor workflow. They
    // do not change the generic runtime merely because src/lib/* also matches.
    const backofficeMFA = service === 'foodybackoffice' && [
      'src/lib/mfa.ts', 'src/lib/mfa-strings.ts', 'src/lib/use-mfa-copy.ts',
    ].includes(file);
    const walletStudioModule = service === 'foodyserver' && matched.includes('customers-wallet-studio') &&
      /^(?:cmd\/server\/wallet_studio\.go|internal\/common\/loyalty_wallet_design\.go|internal\/loyalty\/wallet_studio(?:_artwork|_handler)?\.go|internal\/loyaltywallet\/apple_studio\.go|migrations\/315_loyalty_wallet_designs\.sql)$/.test(file);
    // Standalone sandbox subscription files do not implement operational or
    // production payments even when shared selectors cover the same directories.
    // These screens and projections implement only the dedicated kitchen display on iPad and Android.
    const kitchenDisplay = (service === 'foodyserver' && ['internal/orders/device_kitchen.go','internal/orders/kitchen_source.go','internal/orders/kitchen_prep.go','internal/orders/kitchen_draft.go','internal/common/kitchen_draft.go','migrations/356_kitchen_draft_previews.sql'].includes(file))
      || (service === 'foodypos' && ['lib/features/kitchen/data/kitchen_tablet_platform.dart','lib/features/kitchen/data/kitchen_tablet_repository.dart','lib/features/kitchen/presentation/kitchen_tablet_page.dart','lib/features/kitchen/presentation/kitchen_ticket_layout.dart','lib/features/kitchen/presentation/kitchen_display_board.dart','lib/features/kitchen/presentation/kitchen_completion.dart','lib/features/kitchen/presentation/kitchen_ticket_style.dart','lib/features/kitchen/data/kitchen_draft_publisher.dart'].includes(file));
    let ids = kitchenDisplay ? ['device-kds', ...matched.filter(id => id === 'kitchen-display-settings')] : backofficeMFA ? ['backoffice-access'] : commercialDocumentModule ? ['backoffice-commercial-documents'] : sandboxBillingModule ? ['foody-billing-sandbox'] : itemMenuAssignmentModule ? ['menu-categories-and-items', 'menu-creating-a-menu-item', 'menu-menus-and-groups'] : eventModule ? ['orders-events'] : endOfDayModule ? ['pos-end-of-day'] : guardedCash ? ['pos-payments', 'pos-end-of-day'] : cashGuaranteeModule ? ['stancer-cash-guarantee'] : service === 'foodyserver' && file === 'internal/orders/cash_drawer_context.go'
      ? ['pos-payments', 'pos-cash-access-diagnostics']
      : service === 'foodyserver' && /^internal\/orders\/transactions(?:_handler|_adjustments)?\.go$/.test(file)
        ? ['pos-payments'] : service === 'foodyserver' && file === 'internal/menu/item_photos.go'
          ? ['menu-product-photos'] : matched.length ? matched : ['shared-runtime'];
    // A recovery comparison is part of card checkout. It does not create, edit or fulfill orders.
    if (service === 'foodyserver' && file === 'internal/orders/purchase_recovery.go') {
      ids = ['pos-payments', 'pos-ashrait-terminal-inspection'];
    }
    // The job catalogue is implemented in the restaurants package and belongs to the employee workflow.
    if (service === 'foodyserver' && file === 'internal/restaurants/staff_jobs.go') ids = ['staff-invitations'];
    // The iPhone order-entry adapters use shared menu and order modules.
    const iphoneOrderEntry = service === 'foodyowner' && /^lib\/features\/orders\/(?:data\/(?:order_entry(?:_repository)?|order_detail_policy)|presentation\/(?:new_order_page|order_entry_options|order_detail_sheets))\.dart$/.test(file)
      || service === 'foodyserver' && ['internal/menu/order_entry.go', 'internal/orders/staff_order_request.go'].includes(file);
    if (iphoneOrderEntry) ids = ['orders-create-on-iphone'];
    // The handoff calculator is used only by the signed-in dispatch flow.
    if (service === 'foodyserver' && file === 'internal/delivery/courier_handoff.go') ids = ['delivery-dispatch'];
    if (service === 'foodyserver' && file === 'internal/payment/verifone_iframe.go') {
      ids = ['guest-ordering', 'payments-how-payments-work', 'backoffice-entitlements'];
    }
    // Dedicated shelf-stock modules do not implement modifier, combo, variant
    // or payment procedures merely because those guides share broad domain globs.
    const focusedStockOwnership = {
      'foodyserver:internal/menu/prepared_stock.go': ['kitchen-availability', 'menu-creating-a-menu-item'],
      'foodyserver:internal/orders/prepared_stock.go': ['kitchen-availability', 'preorders', 'guest-ordering'],
      'foodyserver:internal/restaurants/fulfillment_stock.go': ['kitchen-availability', 'preorders', 'guest-ordering'],
      'foodyserver:internal/salesstock/prepared_stock.go': ['kitchen-availability', 'menu-creating-a-menu-item', 'preorders'],
      'foodyadmin:src/components/menu-item/PreparedStockEditor.tsx': ['kitchen-availability', 'menu-creating-a-menu-item'],
    };
    const currentPOSProofOwnership = {
      'foodyserver:internal/devices/pos_device_proof.go': ['staff-devices-shifts', 'pos-payments', 'pos-end-of-day'],
      'foodyserver:internal/orders/pos_device_context.go': ['pos-payments', 'pos-end-of-day'],
      'foodyserver:internal/shifts/pos_device_context.go': ['staff-devices-shifts', 'platform-api'],
    };
    // Dedicated fleet requests and registrations do not change onboarding or access.
    const terminalFleetModule = (service === 'foodyserver' && (
      /^internal\/admin\/terminal_fleet_(?:changes|mini|vhq)\.go$/.test(file) || file === 'internal/admin/vhq_client.go' ||
      file === 'internal/orders/terminal_fleet_saved_mini.go' ||
      /^internal\/(?:admin|orders|common)\/terminal_fleet_maintenance\.go$/.test(file)
    )) || (service === 'foodypos' && /\/ashrait_maintenance(?:_repository|_tile|_worker)?\.dart$/.test(file));
    const terminalIdentifiersModule = (service === 'foodyserver' &&
      /^internal\/devices\/payment_terminal(?:s|_handler)\.go$/.test(file)) ||
      (service === 'foodypos' && file === 'lib/services/devices/payment_terminal_identifiers.dart');
    const ashraitCSTModule = (service === 'foodyserver' && (
      /^internal\/(?:orders|common)\/ashrait_adjustment\.go$/.test(file) ||
      file === 'internal/orders/transactions_ashrait.go' || file === 'internal/orders/pos_card_refund_evidence.go'
    )) || (service === 'foodypos' && file === 'lib/services/payments/ashrait_adjustment_repository.dart');
    // Receipt archives use the order database and shared printer transport.
    // Their contracts cover the payment details and receipt copies only.
    const ashraitReceiptOwnership = {
      'foodyserver:internal/common/ashrait_receipt.go': ['payments-transactions'],
      'foodyserver:internal/orders/ashrait_receipt.go': ['payments-transactions'],
      'foodyserver:internal/orders/ashrait_receipt_handler.go': ['payments-transactions'],
      'foodypos:lib/services/printing/ashrait_receipt_fields.dart': ['payments-transactions', 'pos-ashrait-terminal-inspection'],
    };
    // This helper moves one assigned delivery when a staff order is rescheduled.
    const rescheduledDelivery = service === 'foodyserver' && file === 'internal/orders/delivery_route_date.go'
      ? ['delivery-dispatch', 'order-detail', 'orders-managing-orders', 'fulfillment-policy', 'order-types'] : undefined;
    const mobileHomeOwnership = service === 'foodyserver' && file === 'internal/restaurants/website_mobile_home.go'
      ? ['website-navigation', 'website-qr-customize-your-site'] : undefined;
    const saleReceiptLayoutModule = service === 'foodyserver' &&
      /^internal\/printing\/(?:sale_receipt_\w+|epson_receipt)\.go$/.test(file);
    ids = terminalIdentifiersModule ? ['pos-victa-mini']
      : terminalFleetModule || ashraitCSTModule ? ['platform-api']
      : saleReceiptLayoutModule ? ['printer-profiles']
      : ashraitReceiptOwnership[`${service}:${file}`] ?? currentPOSProofOwnership[`${service}:${file}`]
        ?? focusedStockOwnership[`${service}:${file}`] ?? rescheduledDelivery ?? mobileHomeOwnership ?? ids;
    // The dedicated editor has its own operator guide. The general Backoffice
    // components selector covers dashboard access and would also match it.
    if (service === 'foodybackoffice' && file.startsWith('src/components/email-editor/')) ids = ['platform-email-templates'];
    if (service === 'foodyserver' && file === 'internal/subscription/foody_billing_document_mail.go') ids = ['foody-billing-sandbox', 'platform-email-templates'];
    if (walletStudioModule) ids = ['customers-wallet-studio'];
    if (service === 'foodyserver' && (file.startsWith('internal/ai/owner_') || file === 'internal/common/owner_assistant.go' || ['internal/analytics/fulfillment_series_summary.go','internal/analytics/sales_history.go','internal/orders/staff_item_prices.go','internal/recipe/editor.go','internal/recipe/editor_handler.go'].includes(file))) ids = ['owner-assistant'];
    // Personal dashboards use the same saved definitions on Admin and iPhone.
    if (service === 'foodyserver' && (file.startsWith('internal/ai/owner_board') ||
      ['internal/ai/owner_dashboards.go', 'internal/common/owner_dashboard.go', 'migrations/391_owner_dashboards.sql', 'internal/analytics/previous_series.go'].includes(file))) {
      ids = ['analytics-dashboard', 'owner-assistant'];
    }
    if (service === 'foodyowner' && file === 'lib/features/settings/presentation/language_settings.dart') ids = ['owner-assistant'];
    if (service === 'foodyserver' && file === 'internal/printing/transaction_receipt.go') ids = ['payments-transactions', 'printer-profiles', 'pos-payments', 'platform-api'];
    // This confirmation only removes hardware from the device inventory.
    if (service === 'foodypos' && file === 'lib/features/settings/presentation/device_forget_confirmation.dart') ids = ['device-kds'];
    if (service === 'foodyadmin' && file === 'src/lib/combo-size.ts') ids = ['combos'];
    if (service === 'foodyserver' && ['internal/common/catalog_size.go', 'internal/combo/catalog_size_backfill.go', 'internal/menu/catalog_sizes.go'].includes(file)) ids = ['combos'];
    if (service === 'foodyadmin' && file.startsWith('src/app/[restaurantId]/kitchen/traceability/')) ids = ['kitchen-lot-traceability'];
    // Terminal service reports are distinct from the order entry and fulfillment screens.
    if (service === 'foodyserver' && /^internal\/(?:common\/terminal_session|orders\/(?:terminal_sessions(?:_handler)?|terminal_reports))\.go$/.test(file)) ids = ['pos-end-of-day'];
    if (service === 'foodyserver' && file === 'internal/orders/register_admin.go') ids = ['pos-end-of-day', 'pos-cash-access-diagnostics'];
    if (service === 'foodypos' && /^lib\/features\/more\/(?:domain\/terminal_sessions|presentation\/terminal_sessions_page)\.dart$/.test(file)) ids = ['pos-end-of-day'];
    sources[file] = { sha256: digest(bytes), features: ids };
    const found = [];
    if (/(?:^|\/)app\/.*\/(?:page|route)\.[jt]sx?$/.test(file)) found.push({ kind: file.includes('/route.') ? 'next-api-route' : 'next-page', route: routePath(file), line: 1 });
    if (file.endsWith('.dart') && /routing\/.*router/.test(file)) found.push(...flutterRoutes(text, classes));
    if (file.endsWith('.go') && !file.endsWith('_test.go')) {
      for (const match of text.matchAll(/\b([A-Za-z]\w*)\.(GET|POST|PUT|PATCH|DELETE|OPTIONS|HEAD)\(\s*"([^"]*)"\s*,([^\n]+)/g)) {
        found.push({ kind: 'api-registration', method: match[2], receiver: match[1], routeFragment: match[3], handler: (match[4].match(/(\w+\.\w+)\)?\s*\)\s*$/)||[])[1] || '', line: text.slice(0, match.index).split('\n').length, resolution: 'router-group-relative' });
      }
    }
    if (file.endsWith('website-v3/field-contracts.ts')) {
      const registered = [...text.matchAll(/\b(?:site|page|pageMetadata|section|orderSection|footer|action|siteAction)\(\s*"([^"]+)"/g), ...text.matchAll(/\bid:\s*"((?:site|page|section)\.[^"]+)"/g)];
      for (const match of registered.filter((m,i,all)=>all.findIndex(other=>other[1]===m[1])===i)) found.push({ kind: 'configuration-field', field: match[1], line: text.slice(0, match.index).split('\n').length });
    }
    if (/\.(?:tsx?|jsx?|dart)$/.test(file)) {
      const labels = [...new Set([...text.matchAll(/\bt\(\s*['"]([\w.-]+)['"]|\bl10n\.([A-Za-z]\w*)/g)].map(m => m[1] || m[2]))].sort();
      const actions = [...new Set([...text.matchAll(/(?:function\s+|(?:const|void|Future<[^>]*>)\s+)((?:handle|on|save|submit|create|update|delete|remove|publish|discard|confirm|send|cancel|accept|reject|merge|split|transfer|fire|repeat|print|close|open|load|refresh)\w*)\s*(?:\(|=)/g)].map(m => m[1]))].sort();
      if (labels.length || actions.length) found.push({ kind: 'ui-controls', labels, actions, line: 1 });
    }
    for (const surface of found) {
      let featureIds = surface.kind === 'flutter-route' && surface.componentSources.length
        ? [...new Set(surface.componentSources.flatMap(component => selectors.filter(f => f.compiled[service]?.some(pattern => pattern.test(component))).map(f => f.id)))] : ids;
      if (service === 'foodyserver' && surface.kind === 'api-registration'
          && ['shiftHandler.CurrentDeviceAccess', 'shiftHandler.ConfirmOwnPOSSignIn', 'shiftHandler.FourDigitPINLogin'].includes(surface.handler)) {
        featureIds = ['account-access', 'staff-devices-shifts'];
      }
      if (service === 'foodyserver' && surface.kind === 'api-registration'
          && ['authHandler.ResendEmailMFA', 'authHandler.EnrollEmailMFA', 'authHandler.AdminSessionActivity'].includes(surface.handler)) {
        featureIds = ['account-access', 'account-security'];
      }
      if (service === 'foodypos' && surface.kind === 'flutter-route' && surface.route === 'kitchen-companion') featureIds = ['kitchen-companion'];
      if (service === 'foodypos' && surface.kind === 'flutter-route' && surface.route === 'pos-settings') featureIds = ['pos-workspace'];
      surfaces.push({ id: `${service}:${file}:${surface.kind}:${surface.line}`, service, source: file, features: featureIds, ...surface });
    }
  }
  const remote = git(root, 'remote', 'get-url', 'origin');
  services[service] = { repository: remote.replace(/\.git$/, ''), sourceCommit: git(root, 'rev-parse', 'HEAD') || null,
    releaseStatus: remote ? 'versioned' : 'local-release-unverified', sourceSnapshot: digest(JSON.stringify(sources)), workingTreeHasChanges: !!git(root, 'status', '--porcelain'), sourceFiles: sources };
}
const errors = [];
for (const feature of features) {
  for (const lang of languages) if (!feature.title[lang] || !feature.entry[lang]) errors.push(`${feature.id}: missing ${lang} title/entry`);
  if (!feature.operations.length) errors.push(`${feature.id}: no operations`);
  for (const operation of feature.operations) for (const lang of languages) if (!operation.title[lang] || !operation.instructions[lang]) errors.push(`${feature.id}/${operation.id}: missing ${lang} procedure`);
  const evidence = Object.entries(services).flatMap(([service, value]) => Object.entries(value.sourceFiles).filter(([,source]) => source.features.includes(feature.id)).map(([file]) => ({ service, file })));
  if (!evidence.length) errors.push(`${feature.id}: no matching source evidence`);
  feature.evidence = evidence;
}
const unmatched = surfaces.filter(s => (s.kind === 'next-page' || s.kind === 'flutter-route') && !s.features.length);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
const inventory = { schemaVersion: 1, reviewedAt: '2026-10-18', services, features, surfaces,
  coverage: { sharedRuntimeFiles: Object.values(services).reduce((n,s) => n + Object.values(s.sourceFiles).filter(f=>f.features.length===1 && f.features[0]==='shared-runtime').length,0), features: features.length, operations: features.reduce((n, f) => n + f.operations.length, 0), sourceFiles: Object.values(services).reduce((n,s) => n + Object.keys(s.sourceFiles).length,0), surfaces: surfaces.length, unclassifiedRoutes: unmatched.map(({ service, source, route }) => ({ service, source, route })) } };
fs.writeFileSync(path.join(landing, 'docs/help/coverage.json'), JSON.stringify({ schemaVersion: 2, canonicalInventory: 'inventory.json', features: features.map(({id,article,audience,selectors})=>({id,article,audience,selectors})) }, null, 2) + '\n');
fs.writeFileSync(path.join(landing, 'docs/help/inventory.json'), JSON.stringify(inventory, null, 2) + '\n');
console.log(JSON.stringify(inventory.coverage, null, 2));
