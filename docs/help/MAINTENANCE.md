## Sessions indépendantes des terminaux et caisse principale (22 décembre 2026)

Ces procédures accompagnent la version locale qui expose `terminal_sessions`.
Avant publication, valider ensemble l’API, FoodyPOS, Foody Admin et les
guides en français, hébreu et anglais. Utiliser la même révision immuable
pour les trois contrats et vérifier la copie du corpus dans le serveur.

Vérifier l’accès direct depuis Plus sur le Portable, la vue de tous les
terminaux sur l’iPad principal et les comptages du tiroir dans Admin.
Vérifier que la fermeture d’une session carte garde le tiroir ouvert.
Une session fermée conserve son rapport. Une ancienne clôture bancaire
confirmée reste dans l’historique. Pour tester les écrans de consultation,
garder les terminaux au repos et utiliser des données synthétiques.

## Publication des groupes de produits prêts par jour (18 décembre 2026)

Les versions API `24b2550f`, Admin `29f4e40b` et commande en ligne
`7a923d0d` prennent en charge les groupes programmés. Publier les cinq
procédures en français, anglais et hébreu de la révision `84ec0302`.
Le catalogue exporté doit correspondre au corpus embarqué par cette API.
Conserver les guides et les renvois de la version publique `def4501b`.

Vérifier le compteur indépendant, les jours de réception et les deux services
dans la fiche d’un article enregistré. Tester le retrait après la clôture de
fabrication avec un panier vide et le passage à la livraison dans une ville
desservie un autre jour. Le groupe dépend des dates proposées et du stock.
Un changement de jour incompatible doit bloquer le panier et expliquer comment
corriger la sélection.

Sur les pages Articles, Cartes et groupes et Victa Mini, un lien interne
remplace le second exemplaire d’un paragraphe identique. Chaque procédure
reste complète pour les clients de l’assistance. Contrôler le lien et les
deux ancres dans les trois langues lors des prochaines mises à jour.

## Panier et changement du jour des produits prêts (17 décembre 2026)

La vérification du passage du retrait à la livraison confirme la procédure
`ready-products-and-cutoffs` dans les trois langues. Quand le premier jour
n’est plus proposé, le panier présente aussi l’avertissement déjà traduit
du paiement. Le client peut rétablir sa sélection ou retirer le produit.
Les instructions, les traductions et le corpus d’assistance restent valides.
Contrôler que la reprise est expliquée près du bouton bloqué.

## Retrait des produits prêts après la clôture de fabrication (17 décembre 2026)

La revue des guides Commande en ligne, Disponibilité et Précommandes en français,
anglais et hébreu confirme que le correctif du calendrier ne demande aucune
nouvelle action. Il rétablit le parcours décrit dans la rubrique
`ready-products-and-cutoffs` pour un panier vide. La date du groupe et le
créneau de retrait se choisissent dans les contrôles existants. L’alerte de
changement de disponibilité attend la résolution du calendrier. Les règles
de livraison, les réglages du stock et le paiement restent identiques.
Conserver les traductions et le corpus de cette version des guides.

Pour la vérification, proposer un article prêt aujourd’hui après l’heure
limite de fabrication. Contrôler sa date de retrait avant tout ajout au panier,
puis vérifier qu’une ville desservie un autre jour conserve sa tournée.

## Reprise automatique de FoodyAdmin (4 décembre 2026)

Appliquer la migration 373 avant la version FoodyAdmin correspondante.
Après une nouvelle connexion par mot de passe ou clé d’accès, un compte
restaurant sans MFA retrouve son espace sur le même profil de navigateur
pendant 30 jours à compter de la connexion. Pour la recette, rouvrir FoodyAdmin
après plusieurs jours simulés avec un jeton d’accès expiré. Vérifier la reprise,
la déconnexion volontaire et la révocation des anciennes sessions.
Contrôler les délais des comptes qui utilisent un second facteur avec des
comptes synthétiques. Publier les guides de connexion et de sécurité FR, EN et
HE avec cette version et leur corpus d’assistance.

## Vue d’ensemble des tournées du jour (2 décembre 2026)

Publier le guide Comparer les tournées de livraison dans les trois langues avec
la vue Répartition de Foody Admin et le corpus d’assistance correspondant.
Sur des données synthétiques, vérifier deux tournées du même livreur, le cadrage
de la carte et la liste de la tournée sélectionnée, puis le compteur d’adresses
à préciser et l’accès aux réglages depuis le menu de la tournée.

## Filtres de date dans Foody Admin (6 décembre 2026)

Publier la procédure dans les trois langues avec la version d’Admin qui place la
série actuelle en tête du filtre et donne accès aux lots terminés enregistrés sous
**Séries précédentes**. Sur **Commandes** et **Accueil**, **Personnaliser** enregistre
les raccourcis communs et le filtre par défaut de la page en une seule action. Les
tests utilisent des séries fictives et vérifient le retour au réglage du restaurant,
la reprise après un échec d’enregistrement et l’accès aux boutons sur écran court.
Synchroniser le corpus de l’assistance avec ce guide et épingler la révision Landing
revue avant la validation distante.

## Invitation d’un employé (1 décembre 2026)

Publier les guides français, anglais et hébreu avec la version de Foody Admin qui
permet de modifier un ensemble d’autorisations depuis Accès et de choisir
Se connecter après l’activation. Vérifier sur des données de test que la
modification revient à l’invitation avec les postes et le profil encore saisis.
Synchroniser le corpus de l’assistance avec cette publication.

## Accès fiscal et récupération par e-mail (1 décembre 2026)

Publier les guides de connexion, de sécurité et d’équipe dans les trois
langues avec les versions compatibles de l’API et de FoodyAdmin. Dans
l’environnement de développement, faites la vérification avec des comptes
synthétiques et une boîte de test. Connectez un gérant déjà enrôlé avec son
mot de passe. Affectez ensuite « Gérer l’accès à Shaam » à un compte personnel
et vérifiez la réception du code par e-mail, son expiration et son usage unique.
Vérifiez aussi l’envoi du lien de récupération, son usage unique et la
révocation des anciennes sessions. Le raccordement et le test de transmission
Shaam se vérifient dans le parcours fiscal.

## Vérification de connexion et sessions FoodyAdmin (29 novembre 2026)

Publier les guides de première connexion et de sécurité avec les versions compatibles de l’API, de FoodyAdmin et de FoodyPOS. Vérifier sur un compte restaurant personnel le choix du facteur, la réception du code à l’adresse du compte et le maintien de l’application d’authentification pour les accès fiscaux. Dans FoodyAdmin, vérifier qu’une interaction ordinaire pendant la dernière minute prolonge l’activité, et que l’écran de connexion s’affiche après 30 minutes d’inactivité ou 24 heures depuis la connexion. Vérifier aussi l’expiration à la sortie de veille. Publier cette procédure dans les trois langues et dans le corpus d’assistance avec la version de FoodyAdmin qui retire le popup.

## Tableau cuisine FoodyPOS du 27 novembre 2026

Publier les procédures du tableau et du routage avec les versions compatibles de FoodyPOS, de FoodyAdmin et de l’API. Les choix explicites de routage, le rappel au Passe et les préférences visuelles concernent les sessions de caisse et les tablettes dédiées Android et iPad. Appliquer la migration 355 avec la version de l’API qui conserve la couleur de chaque supplément dans la commande. Vérifier avec une commande synthétique que la couleur et l’ordre des groupes apparaissent sur les tickets de la caisse et de la tablette dédiée. La migration 356 active la prise en charge de l’aperçu drive-thru. Activer l’aperçu sur une caisse de test et sur un seul de deux postes. Vérifier la modification d’une quantité, l’abandon du panier et le remplacement de l’aperçu par un seul ticket après l’envoi en cuisine. Les captures de vérification utilisent des commandes synthétiques. La procédure publique et le corpus d’assistance reprennent le même catalogue français, anglais et hébreu.

## Pilote KDS sur iPad et Android (26 novembre 2026)

Publier le guide Appareils et écrans cuisine dans les trois langues avec les versions compatibles de foodyserver (migration 354), FoodyAdmin et FoodyPOS pour Android et iPad. Les postes dédiés s'activent par restaurant et tablette. Vérifier sur données synthétiques Chaud et Passe, le toucher d'un article et d'un en-tête, la réconciliation, le changement de poste et la révocation. La recette physique du fournisseur comprend le maintien de l'identité, la relance sur coupure secteur et un service complet. Le guide technique et la matrice de recette se trouvent dans `foodypos/docs/android-kds.md`.

Les contrats API, Admin et POS épinglent le commit Landing de cette recette. Publier les guides FR, HE et EN avec les versions compatibles des trois services.

## Sous-groupes de carte (22 novembre 2026)

Publier ensemble les guides en français, hébreu et anglais avec l’API, les clients Admin et Web et la version POS compatibles. Vérifier une carte synthétique avec un parent vide, deux sous-groupes et un groupe simple. Contrôler la deuxième ligne sur Commander, le brouillon et son aperçu dans Admin, ainsi que l’ouverture des tuiles et le retour d’un niveau en caisse. Vérifier aussi une disposition de caisse personnalisée. Épingler la révision Landing immuable revue dans les contrats consommateurs avant la validation distante.

## Première échéance d’un abonnement Foody (22 novembre 2026)

Pour les nouveaux checkouts de développement, contrôler le montant TTC du mois ou de l’année dans Verifone CST et la même référence dans la demande de facture. Vérifier le renouvellement à l’échéance convenue, puis son arrêt après résiliation. Les liens de vérification de carte émis avant la migration 344 conservent leur parcours de règlement. La récupération du PDF Invoice4U et la réception en boîte de test font chacune l’objet d’une vérification distincte.

## Mandats récurrents ABS Web (3 décembre 2026)

Appliquer la migration 372 et vérifier le nouveau parcours en développement avec la version correspondante de Foody Admin. Contrôler le `SIGNUP` de 0,01 ₪, la date affichée, le prélèvement `CHARGE` au montant TTC à l’échéance prévue et l’annulation d’un mandat avant son premier prélèvement. L’année renouvelable reste prépayée après validation du mandat. Contrôler séparément l’original Invoice4U associé à la référence `-P1`, son PDF et sa réception en boîte de test. Le parcours est disponible dans le périmètre du pilote CST.

Publier les procédures FR, HE et EN avec les versions compatibles de l’API et d’Admin. Épingler le commit Landing immuable dans leurs contrats et intégrer le même corpus public dans l’API.

### Première échéance le jour de la souscription (5 décembre 2026)

Appliquer la migration 376 et vérifier que le récapitulatif de Foody Admin affiche la première échéance le jour de la validation du mandat mensuel. Accepter la date dans le formulaire et vérifier en CST le `SIGNUP` de 0,01 ₪ puis un seul `CHARGE` au montant TTC ce jour-là. Contrôler la date du renouvellement suivant, y compris pour un mandat validé le dernier jour du mois. Pour un mandat déjà accepté, contrôler la date affichée dans Abonnement. Vérifier séparément la réception de la facture Invoice4U et le téléchargement de son PDF après confirmation de l’encaissement.

## Factures d’abonnement via Verifone CST (20 novembre 2026)

Les guides Facturation et Foody billing (sandbox) accompagnent la migration 339 et le suivi des originaux dans Foody Admin. En développement, sélectionner le restaurant pilote et sa boîte de test. Vérifier séparément l’enregistrement de la carte, le premier débit, le renouvellement et le paiement annuel sans renouvellement. Un seul émetteur traite chaque vente. Contrôler le numéro de la facture-reçu, la TVA, le montant, le PDF et sa réception avant de déclarer l’émission validée chez le prestataire.

## Reprise des encaissements pendant une clôture Ashrait (19 novembre 2026)

Publier les trois traductions du guide de clôture avec l’API portant les migrations 337 et 338 et les clients FoodyPOS compatibles. Vérifier en CST les commandes de lecture, la reprise après perte de réponse et la fermeture de session sur chaque modèle. Les états et totaux bancaires proviennent du terminal. Épingler la révision Landing revue lors de la publication. Le remboursement et le Void de démonstration sur l’API prod utilisent une autorisation dédiée au terminal physique et au restaurant CST. Vérifier la reprise sur un iPad de remplacement et le remboursement avec réimpression dans le build pilote signé, puis publier le guide Transactions avec le client et l’API compatibles.

Pour la recette Verifone, filmer le remboursement d’une vente CST et son propre reçu. Pour la reprise, conserver l’addition ouverte sur la caisse d’origine. Utiliser une carte CST à puce avec saisie du code hors champ et couper l’alimentation du Mini après l’envoi à SHVA, avant la réponse à l’iPad. Après redémarrage, vérifier la tentative d’origine et son résultat comptabilisé, ou la confirmation du Void si l’annulation a été choisie. Rapprocher la référence et le montant du journal avec le justificatif. Une réponse indéterminée reste à vérifier. Effectuer la clôture de preuve après cette reprise. Filmer l’impression, puis photographier le même rapport SHVA à l’écran avec sa référence de transmission.

## Quotation-based subscription offers (19 November 2026)

Publish the subscription, private sandbox billing and commercial document guides with API migration 332 and the Backoffice and Admin releases. Verify quoted recurring amounts, VAT rounding, owner consent and the CST checkout URL. Equipment and metered usage keep their own billing schedules. The production test uses the selected restaurant and the Foody CST merchant.

## Delivery planning and departure recovery (19 November 2026)

Publish the dispatch, courier and delivery-zone guides with the API and Admin versions
that accept a confirmed map point, insert a stop into a saved draft, and enforce the
restaurant service day. Migration 331 preserves earlier handoff events and permits
a second departure after a manager reverses the first. Apply the API migration and
verify a start, reversal and restart in development before publishing the guides.
The embedded support corpus uses this same three-language release. Pin the immutable
Landing documentation revision in the service contracts before submitting the PRs.

The four delivery guides cover the day board, the courier's itinerary, the zone
directory and the provider usage table. The separate sales-tour prototype and
its dedicated checkout links are retired. Publish these guide revisions with
the matching API, Admin, guest web and POS releases.

## Monthly and annual commercial terms (18 November 2026)

Review API, Backoffice and Landing as one release. Standard monthly software has
no minimum term. Twelve months prepaid cost eleven; complete subsequent years
follow the same rule. Additional licences and services keep their full price.
The API policy is snapshotted with new quotes and invitations, and drives new
sandbox offers. Existing agreements and negotiated prices are preserved.
Production superadmins can manage private quotations and sales orders without
enabling live checkouts, recurring payments, fiscal invoices or customer access.
FR/HE/EN public billing and offers guides and internal document/billing guides
cover the new terms, savings, production access and explicit Included gift lines.
Annual software savings stack with the 12/24-month setup benefits. The brochure
uses the same prices and commissions calculated on collected software revenue.
Refresh only API, Backoffice and Landing evidence; preserve Admin, guest Web and
POS service inventories and surfaces from develop. Pin the immutable Landing
commit in consumer contracts and export the identical public support corpus.

## Split-save payment recovery (local preparation, 16 November 2026)

The FR/HE/EN split-bill guide explains the retained-payment guard and the existing
original-check Pay recovery path. The new POS copy is qualified by compatible
release availability. The API acknowledges the installation on successful claims
and distinguishes a confirmed refusal with no reservation from uncertain storage
or an existing claim. Allocation rules and bank dispatch are unchanged. Publish
the guide only with the API-first compatible rollout; no production mutation or
device recovery is performed by this local preparation.

Refresh only API/POS source evidence and synchronize the exact public corpus in
the API. Preserve Admin, Web, Backoffice and Landing application-source evidence
from Landing develop aab1e0f9. Scoped reviews in the affected services cover
unchanged features selected by broad source patterns; the split procedure itself
is updated in all three languages. The user authorized commits and development
then production on 16 November. Pin the final immutable documentation commit
before PR readiness and promote only the verified development artifact.
Synthetic tests cover retained journals, explicit no-reservation rejection,
matching installation acknowledgements and an unchanged existing claim.

The local POS run passes 113 tests plus analyzer/formatting. Landing passes
48 help tests, help contracts, lint, type checking and its complete build. The
validation follow-up compares loyalty column definitions independently of physical
order, with a regression for real definition drift. The disposable local checkout
fixture and grouped-closing indexes were brought into line with existing migrations
303 and 311. Both formerly failing scenarios pass. These test/fixture repairs add
no user-facing procedure, runtime schema or migration change; the published guide
content remains the reviewed FR/HE/EN split recovery guidance.
The full API follow-up passes with the existing CI settings (`-p 1 -race -timeout 20m`)
on a fresh isolated synthetic database: 80 packages and 5,248 tests/subtests,
with no failures. Formatting, build and vet checks pass. The French guide summary
now uses the same Fractionner label as the procedure; the 48 help tests and
embedded API support tests pass after regeneration. Publication requires the
immutable documentation pin and the coordinated API-first release.

## Editable commercial catalogue and separate licence quotas

Migration 320 and matching API must precede these clients. Backoffice publishes
immutable versions for new public/custom offers. Accepted contracts, invitations,
trials and pending payments remain frozen. The FR/HE/EN procedures distinguish
employee accounts from physical POS devices and explain named POS/chef access,
pending invitations, rejected growth and paid additions. Owner-approved additions
retain the paid period end and require server-confirmed payment before new rights.
Catalogue editing and publication are available to superadmins in production
and development. Publication updates that environment’s public prices after the
website cache refresh, without charges or modifications to accepted contracts.
Modular onboarding, merchant settings, subscription checkouts, additions and
commercial PDFs remain sandbox-only. No automatic legacy migration, fiscal
invoice or provider overage charge is claimed. Quotation-only employee/device rates remain
unpriced until explicitly set. Null account/device limits mean unlimited.

Verify publication conflicts, full tariff rendering in all locales, configured
quota rejection, physical identity reuse, direct API denials, role edits and
unconfirmed/confirmed upgrade payments using synthetic data. Publish guides with
the matching development release, refresh only the four changed service inventories,
retain unaffected Web/POS evidence and pin immutable documentation before PR readiness.

# Help ownership, evidence and releases

## Modular onboarding in sandbox

Apply API migrations 292 and 319 in the development environment before opening
the modular wizard. Compare Landing's `src/lib/marketing/offer-grid.json` with
the API's `internal/entitlements/offer-grid.json` before accepting a new catalogue
revision. The sandbox enrolment applies to new Backoffice records. Existing
restaurant contracts keep their legacy provisioning and billing data.

The internal FR, HE and EN billing procedures cover public and custom offers
with and without an explicit trial. For a hosted test payment, the Foody sandbox
merchant must have the matching checkout contract. Monthly billing also requires
the recurring contract. Test invitation setup, the trial boundary, and an
unconfirmed and confirmed payment using synthetic data. Unversioned pilot offers retain their descriptive licence quantities. New versioned
offers enforce explicit quotas through role permissions and physical identities,
as described above. The pilot does not issue fiscal documents. The regenerated public support corpus
must be copied into the API with the same release revision.

## Verifone Central Checkout themes (12 November 2026)

Deploy API migration 316 before enabling the Backoffice action. The FR/HE/EN
operator procedure covers linking by exact name or UUID in the restaurant's
Verifone organization and environment. The public payment guides describe the
appearance of a synchronized Foody theme and of a theme managed in the portal.
The public search corpus and the API's embedded corpus must match. Verify a new
Checkout page in CST before publishing the matching guides.

## Verifone iframe dans le checkout (26 novembre 2026)

Le bouton Afficher le formulaire de paiement prépare la session de la commande.
Le formulaire Verifone s’affiche dans la section Paiement avec le récapitulatif
de la commande. Après un rechargement, Foody relit cette commande et sa session.
Les tests navigateur utilisent des données synthétiques pour vérifier le parcours
et la confirmation après validation par l’API. Les guides FR, HE et EN et le
corpus de l’assistant accompagnent la version Web qui intègre ce formulaire.

## Wallet Studio

The Admin stores a private Wallet design draft for each restaurant and renders
Apple and Google previews. A publication saves a version for the customer pass.
New members add their personal card from the restaurant’s loyalty page after
joining an active program. Issuance requires the Wallet API and the relevant
provider. Keep publication, rollout and device procedures in FR, HE and EN
internal help. Verify installation and progress updates on physical devices.
Release the API with migration 322 before the matching Admin and guest Web.
For the restaurant name setting, apply migration 334 with the API before
releasing the matching Studio. Check a banner, the name setting and the Foody
attribution on a test pass before publishing the restaurant's design.
Release migration 335 and the API before the banner framing controls. Verify
the private original, independent Wallet images and Apple counter position
on an isolated draft and its test pass before promoting the Studio.

## CST terminal fleet and payment operations (9 November 2026)

The restricted internal guide covers the API, Backoffice and opt-in POS
diagnostic build in FR/HE/EN. Release builds and production API cannot execute
the CST procedures. The guide covers first DID enrollment, confirmation of the
applied VHQ values, one Deposit per verified SHVA number, parameter refresh
on each device, interrupted-payment Void, and Refund 53. The public guides
cover the released behavior. The CST trace confirms the refund's MTI during
hardware acceptance. Refresh the affected source inventory and public corpus
and pin the reviewed Landing commit before remote CI.

## Restaurant loyalty program configuration

Publish the FR, HE and EN loyalty program guide with compatible API, Admin and
Web releases. The settings permissions govern Admin access. A restaurant
explicitly enables its program, and existing members can still view a paused
program. The separate Apple and Google Wallet controls and financial pilots are
not part of this guide. Use synthetic data for acceptance.

## Compact order header and mobile item list (8 November 2026)

Review the order page, site editor and guest ordering guides in French, English
and Hebrew. The order page can use a compact header when customers choose their
order method before the menu. The mobile layout selector and carousel apply to
the product list independently. The guest flow uses the existing order method,
location and time panels. The API embeds the matching public help corpus.
Verify the editor and the storefront at phone widths before publishing. Keep the
consolidated counter closing guides in the shared corpus.

## Current POS financial identity and compact actions (4 November 2026)

The API validates the current enrolled device independently from the original
employee attendance interval. Invalid explicit proofs fail closed; missing proofs
keep the strict legacy rule. Cash/EOD/reservations and split-payment handlers
share the scoped service. Shift-end guards retain original cash duty and add the
proven current device. Updated POS sends no proof to public, external or redirected
destinations. Compact footer actions dismiss their sheet before navigation.
FR/HE/EN procedures distinguish these scopes and preserve uncertain operations.
No schema migration, environment edit or Admin/Web UI change is required.
Synthetic regression tests precede API-first development verification, immutable
production promotion and compatible client installation. Physical CST payment,
SHVA report paper and certification remain separate acceptance steps.

## Combined transactions, receipts and terminal inventory (4 November 2026)

This coordinated release retains current develop stock/fulfillment procedures,
adds the scoped transaction history correction, and combines Ashrait inspection
with explicit ordinary POS receipt destinations. Receipt migration 289 and fleet
declaration migration 290 follow the already integrated prepared-stock migration
288. Deploy API before Backoffice, Admin and POS. The independent web checkout
and provider resolver are unchanged. Update all affected FR/HE/EN procedures,
refresh exact source evidence and embed the identical public corpus in the API.
Pin an immutable Landing commit before PR readiness; verify development and
promote its exact successful artifacts under the user's release authorization.

On the Mini CST connected to the production Foody API, one normal coordinated
Deposit completed and finalized successfully. Its first payment contained a
non-JSON string; no documented totals or batch reference were inferred and no
PrintEvent arrived. Later reads after transmission and SDK restarts returned
zero payments; both the profile build and the operator confirmed the empty UI.
The Objective-C Boolean boxing defect and duplicate Xcode object ID are fixed.
No repeat Deposit, card charge, refund, reset or remote reprovisioning was run.
Temporary probe code is removed from the product source. These observations do
not establish the cause of an empty cache, receipt/report paper acceptance,
Portable acceptance or certification. The regional report format, safe reprint,
advanced enum mappings and live remote provisioning still need Verifone's
contract. The fleet editor records audited declarations only and clearly says
they are not applied. No public guide claims these outstanding capabilities.

Native iOS PrintEvent now acknowledges actual configured Epson delivery instead
of success without printing. Bank data remains native; a missing/uncertain print
is not acknowledged as confirmed. Printer discovery is deferred until payment
or report preflight, preserving independent terminal reconnection. The internal
structured receipt-copy primitive has no public UI yet. Existing Android
integrated printing remains unchanged. No screenshots occur in these revised
procedures; synthetic UI/native fixtures contain no real bank/customer data.

## Ashrait read-only terminal inspection (4 November 2026)

The compatible POS adds explicit latest-transaction inspection to Hardware for
paired iPad terminals and inventory-recognized Portable devices. Opening the
dialog sends nothing. The existing connection must already be ready; the read
does not initialize/download parameters, collect, settle, clear recovery, print
or replay a bank operation. Native query IDs and physical/tenant/actor scope
reject foreign or late results. Only allowlisted reference, effect, authorization
and exact known money reach Flutter; receipt/card JSON stays native. Empty after
restart does not mean no debit. Corrupt native recovery remains a lock. The iOS
ordinary-charge guard is corrected at dispatch entry.

Review pos-checkout, victa-mini, pos-workspace and pos-behavior in FR/HE/EN. The
new display has synthetic iPad/French and compact/Hebrew fixtures; no real bank
data, hardware payment or transmission is used. The other advanced PDF methods
remain unactivated pending regional mapping, maintenance/accounting and receipt
contracts; the public guides must not claim full implementation or certification.
API runtime, Admin, Web and Backoffice remain unchanged; API receives the exact
updated public corpus. Preserve all unrelated inventory/source evidence and pin
an immutable documentation commit. Publish procedures only with the matching POS.

## Ashrait Israel protocol checkpoint (4 November 2026)

The compatible POS replaces generic last-transaction lookup with the regional
getLastTransaction query and parses first-payment paymentBrand JSON natively.
Unknown/empty/mismatched recovery retains the original debit lock; restart is
not evidence of no charge. Purchase capture, server reservation and guided
Deposit/Z remain separate from advanced financial effects. Generic totals,
close-only and reconcile-only controls and dead global reconciliation parsing
are removed. Legacy deposit journal UUIDs remain readable without retransmission.

FR/HE/EN pos-checkout removes the obsolete procedures and adds recovery guidance.
The supplied document does not specify bank totals/Deposit response fields or
all PSDK mappings. New typed contracts are preparation, not activated advanced
payment/maintenance features; public help must not claim them available. See POS
docs/ashrait-israel-integration.md for the full matrix and remaining vendor/device
acceptance. Raw card/receipt JSON stays native. No hardware debit, Deposit, erase
or VHQ reassignment was performed. This checkpoint is not a production release.

API runtime/accounting, Admin and Guest Web are unchanged. Embed the identical
public help corpus in API, refresh only API/POS source inventory and preserve
other services’ reviewed evidence. Pin immutable Landing documentation before
release; do not advertise a certification or deploy unconfirmed advanced flows.
No screenshots occur in the revised procedures.

## Unified current-drawer workspace (4 November 2026)

Compatible POS/API versions group cash, recorded card collections by physical
terminal, closing review, explicit transmissions, recovery and final Z in Current
drawer. Drawer history combines up to twenty finalized Z and standalone closed
cash sessions; a drawer included in a Z is represented once. Archive dialogs stay
read only and never replace the active close. Older APIs/restricted roles retain
existing authorized screens. No native dispatch or bank attestation changes.

The read-only preview uses the same original-currency and period rules as the
closing snapshot, batches policy reads and creates no reservation. Opening the
close review and cancelling do nothing; only the existing Begin action freezes
the count. Transmit remains explicit per included terminal; successful native
receipts and uncertain journals retain their exact recovery behavior. Counts and
Foody recorded gross card subtotals are distinct from unavailable bank totals.
No actual hardware payment or Deposit was run for this change. FR/HE/EN and
compact/tablet regressions cover navigation, cancellation, history and existing
cash/terminal safeguards. No screenshots occur in the changed procedures.


## Manual order steps (4 November 2026, coordinated release)

The compatible Admin finalization uses two steps for ordinary orders and inserts
Event for catering. Visited-step navigation and Back to items preserve in-memory
contact, scheduling and financial choices. Per-field validation opens the correct
step/optional section and focuses the first issue; a summary links every error.
Private links still defer recipient answers. Equal window boundaries receive a
specific error; an event at handover end is valid and a later window produces a
nonblocking scheduling warning. Production date/conditions remain visible and its
authorized inclusion control appears on the final step. Existing server production,
payment and confirmation gates remain authoritative.

FR/HE/EN order-details, event-orders, internal-sumit-checkout and managing-orders
are updated and the identical public corpus is embedded in API. Their existing
procedures have no screenshots to replace. Synthetic local screenshots use fixture
data only. Other customer-profile callers receive no new behavior from optional
accessibility props; that exact source exemption is recorded in Admin. API runtime
code, Web, POS and Backoffice behavior is unchanged. Their evidence is preserved
from Landing base f2e371ae; only the API corpus digest is refreshed against its
6b5cb5b develop integration base. The owner authorized commits, pushes, PRs into
develop and production promotion on 4 November 2026. Freeze reviewed source
checkpoints and pin the immutable Landing documentation commit before CI. Verify
development and promote the same successful artifacts to production.
Publish these qualified procedures with the compatible Admin version.

## Ordinary internal delivery fee regression (4 November 2026)

Ordinary deliveries default to a quote for the current customer address. The
fixed-fee editor requires an explicit action; catering retains its visible fee
field. Free zones and absent fees are valid zeroes, while pending/failed or stale
address lookups cannot silently create a free delivery. Retry and return to
automatic pricing preserve the staff draft. Explicit fixed quotes, including
zero on private links, keep their existing semantics. Review order-details and
internal-sumit-checkout in FR/HE/EN. No procedure screenshots need updating.
No API, Web, POS or Backoffice runtime behavior changes; the API receives only
the identical published support corpus. Preserve their existing source evidence
from Landing develop `fed70e9791cc92071ed37b35b184c409b912fe89` except for that corpus digest.
The API evidence also retains the already reviewed public-carte visibility fix
from develop `3d0a2cab946dd25a7c68ebf0e76ae99ec1934fd7`; this release changes
only its support corpus relative to that integration baseline.
Pin immutable reviewed documentation and verify dev before promoting the same
artifacts. Synthetic browser tests submit no customer order or real payment.
## End-of-day consultation and next steps (4 November 2026)

The API adds a payments.manage-protected, enrolled-POS-scoped list of the twenty
latest finalized report identities. Reads leave active operations, leases,
attendance, payments, cash and immutable reports untouched. New card snapshots
retain currency only from every original order policy or a matching financial
payment currency snapshot. Missing, mixed or unproven currency remains unknown;
archived reports are never backfilled with current restaurant settings.

The POS now parses archived ordinary card collections instead of silently showing
only financial payment rows. It keeps those overlapping lists separate and shows
a recorded gross card subtotal only with complete matching currency evidence.
This is never a terminal total, refund/net ledger or bank settlement attestation.
The existing Ashrait Deposit callback still provides no numerical totals or batch
reference. No native dispatch, payment guard or finalization rule changes.

The report displays its frozen period, appropriate next step and cash inclusion.
Archived report dialogs are read only and hide data on personal-context changes;
reading never replaces or finalizes an active close. FR/HE/EN and 320/1210 layouts
are tested. No screenshots occur in the updated guide. The matching API must be
published before the POS, and hardware acceptance remains separate. Preserve
unrelated source inventory, synchronize the support corpus and pin immutable
reviewed documentation before publication.


## Paid table closure after an earlier expired occupation (4 November 2026)

Compatible API table close/release guards exclude only positively identified
expired sessions of the same restaurant and table. Earlier ordinary/QR tickets
and separate financial bills retain their balances and kitchen states. Unknown
legacy links and current unpaid balances still block release. No schema, payment
initiation, bank result, terminal journal or EOD behavior changes.

The compatible POS propagates a failed status write to the initiating action,
retaining its confirmed table list and selection; Menu and the floor action show
the existing localized close error. Read failures still expose unavailable data.
FR/HE/EN table, floor, workspace and payment procedures explain recorded
payment versus closure and warn against another charge. No screenshots occur
in these updated procedures. Synthetic regressions do not attest a bank debit.
Preserve unrelated service evidence from Landing d416d716defde81960ec95379975e88feb39781a,
export the identical support corpus and pin immutable reviewed documentation.
Validate development before promoting the exact artifact and shipping the POS.

## Explicit physical terminal selection (3 November 2026)

This reviewed slice adds an iPad secure terminal catalogue, an explicit card
payment destination, and model/serial verification before Login or payment.
The Portable keeps its own integrated reader and existing order/check identity.
There is no automatic fallback. Local durable evidence and API reservations
protect the terminal and overlapping ordinary check batches; financial bills
retain their existing allocation claim. Reserved attempts have no timeout.
Definitive no-charge outcomes release the claim; recorded approvals release it
atomically. Unknown native results never authorize another debit.

EOD reviews all verified iPad profiles and requires terminals used by the current
POS's recorded card collections. Each Deposit needs its own explicit action.
A server-confirmed terminal checkpoint permits switching to the next idle target;
the server day reservation remains until final Z. Unknown results keep locks.
The additional card collection list overlaps financial references and is not an
extra sales total. Legacy and other-device attribution remains partial.

FR/HE/EN procedures cover setup, selection, order recovery and closing. There are
no screenshots in these procedures to update. The API must precede the POS;
all devices sharing hardware need compatible versions. Synthetic tests do not
certify actual Mini/Portable payments, simultaneous remote/local Portable use,
printer acceptance, or bank settlement; those remain Verifone hardware checks.
Preserve unrelated source inventory and surfaces from Landing baseline
415dd7009aa3d4a5f017eab95bd24d064dec9d38. Export the identical support corpus and
pin immutable reviewed documentation. The saved-connection notes below describe
the preceding release; its restart requirement is superseded by idle verified
selection in this slice. Native Objective-C is now included in source evidence.

## Saved Victa Mini connections (3 November 2026)

The compatible iPad client uses the existing neutral hardware setup theme for
Connect a Victa Mini, the saved terminal row, connection state and diagnostics.
It retains the secure API/restaurant-scoped address and masked Ashrait ID.
Startup waits for configuration and payments.manage instead of trying once
before authentication finishes. Foreground return attempts the same idle
connection. Connection restoration checks local financial journals and the
native recovery lock, sends no charge, lookup or Deposit, and discards obsolete
context results. Targeted tests cover delayed restaurant/permission restore, a
new provider container using saved secure settings, foreground return, native
locks, corrupt approval evidence, tenant changes during preflight, request
coalescing and the unchanged Android path. UI tests cover FR/HE/EN at 320 and
1210 logical pixels. Hardware acceptance still requires the configured Mini. Changing an already connected terminal still requires the
existing explicit application restart; no native banking sequence is changed.

The dedicated payments/victa-mini procedure has complete French, Hebrew and
English versions, with links from POS checkout, behavior and workspace guides.
They require a compatible installed client and do not claim hardware/banking
acceptance. The support corpus is copied byte-for-byte to the API. This local
preparation does not itself publish, install or operate a terminal.

## Saved catering management (2 November 2026)

Compatible API/Admin/Web add atomic saved-event edits before bank processing,
explicit unpaid production inclusion and live plan invalidation. Source carte
snapshots remain frozen per item. Sumit event terms expose deposit, authorization
or both; the combined flow has two reviewed bank steps and exact amount consent.
Reservations never attest received money. Capture/release and bank validity are
managed in Sumit; Foody shows a historical verified reference and read-only
recovery. No bank duration, live terminal acceptance or capture API is promised.
See orders/event-orders and the related production, order and private-link guides
in FR/HE/EN. No screenshots occur in these procedures. The POS dynamic JSON
contract accepts the optional fields; no native build or POS workflow changes.
Preserve POS and Backoffice inventory blocks/surfaces from Landing develop
`8c6bcd57e74b1293fc08d81ad7924a40ea7197f2`. Export identical API support corpus,
freeze immutable documentation and verify dev before exact artifact promotion.
Synthetic tests do not submit real cards, orders or customer details.

## Full Admin calendar week (2 November 2026)

Admin This week now includes all seven calendar days using the restaurant’s
configured first weekday, including upcoming days. The shared picker, dashboard
and reports persistence use the same boundaries. Last 7 days remains rolling.
The Friday series default and native POS reports keep their existing behavior.
Review dashboard/reports, order-list filters and navigation instructions in
FR/HE/EN. These operations have no screenshots. Preserve all unrelated service
inventory blocks and surfaces from Landing develop
`305007e72ec2275e025328418181e4a21dda0c78`.
Export identical public/support corpora and pin the reviewed Landing commit in
Admin/API. Verify development before promoting the same artifacts.

## Internal event handover and delivery fees (2 November 2026)

The event calendar retains its independent handover date instead of reconciling
it against weekly carte targets. Delivery fees are editable in Fulfillment before
payment selection. Explicit staff quotes, including zero, survive private-link
address validation; an omitted quote retains existing zone pricing. Coverage,
minimum, calendar, discount and exact payment-total checks remain authoritative.
The ordinary series selector is unchanged. Local return to articles retains the
fee; persisted drafts deliberately require reviewing financial inputs again.

Review event-orders, order-details and internal-sumit-checkout in FR/HE/EN with
the compatible API and Admin. No screenshots exist in these procedures. Preserve
all other service inventory blocks and source surfaces from Landing develop
`6533c9f703a1801b3d1dbeca0a6acdbdcce24ffa`. Export the identical API support corpus
and pin the immutable reviewed documentation before release. Verify development
before promoting its artifacts. Synthetic tests create no real payment or order.

## Item-to-carte groups (2 November 2026)

The item editor can select existing publication-managed groups and stage a new
root group under an existing carte without leaving the article. Save applies
only this item's memberships to freshly read private drafts. Explicit series
keys, existing editorial work and stock preparation are retained. Publication
remains a separate action. Cancellation before Save creates no group; uncertain
or partial saves retain editable group choices, including corrective removals.
Synthetic browser regressions cover desktop French and mobile Hebrew without
restaurant-data access. The reviewed procedures are in creating-a-menu-item,
categories-and-items, menus-and-groups and using-support, in FR/HE/EN.

This release refreshes Admin and Landing source evidence and the API's embedded
public corpus. Web, POS and Backoffice retain the reviewed inventory blocks and
surfaces from Landing develop `923ae7ae012ed7d2f2d90f32ac9ca50631380a9a`. Independently integrated internal-event sources and procedures are
preserved. Freeze this documentation and pin its immutable commit in Admin/API
before PR readiness. Coordinate help and support-corpus publication with the
matching Admin artifact. The owner explicitly authorized pushes and development
and production deployment; normal development verification and immutable artifact
promotion still apply.

## Internal event orders preparation (2 November 2026)

API migration 286 precedes Admin, guest Web and POS. Orders retain their handover
date as the production reference. The private prepared Sumit link collects event
answers and optionally a fixed/percentage deposit; the remaining amount stays due.
This initial version did not yet expose Sumit event reservations; the management release below supersedes that limitation. Lost browser callbacks require exact
transaction verification from the saved order, never invoice-total inference.
New FR/HE/EN event procedures and the four related order/production guides ship
with the product. Synthetic tests do not certify a real provider account, payment
or physical printer. Consuming services pin the immutable reviewed Landing commit
before remote CI or release. Backoffice
source evidence is retained from this branch baseline and is not revalidated.


## iPad open-check workspace preparation (2 November 2026)

The compatible iPad places open manual table, named and financial checks in
Orders → Checks. Landscape uses the existing view sidebar; portrait uses the
view picker. Menu → Actions → Open tickets and the existing named-check home
return reach this same workspace. The compact handheld keeps its existing
Open tickets route. Viewing, changing views and reopening a check do not merge
QR orders, collect payment, send food or close a check.

Save check during a Menu send remains a destination dialog. Its new tablet empty
panel distinguishes the absence of eligible onsite checks from loading failure;
new-check creation and cancellation keep their existing authority. A separately
created ticket preselects the service type from the current valid method or
effective enabled default instead of forcing pickup. Staff still review that
choice. Missing settings, eligibility or group reads do not authorize creation.

The five affected procedures are reviewed in French, Hebrew and English under
orders/managing-orders, orders/order-types, orders/taking-an-order-pos,
settings/service-mode and settings/pos-workspace. None of these guides contains
an embedded screenshot to update. Preserve the source inventories of services
outside the reviewed POS and API documentation-corpus footprints from Landing
develop 1b469b8097e7fc34bf16d92058f6bca4e9f9f29b; do not rescan unrelated worktrees.
The API executable behavior, schema, payments and environment contract do not
change. Export the reviewed public corpus, copy it to internal/support/corpus.json
in the isolated API branch, then freeze its documentation source before final
inventory and immutable pins. Do not publish these procedures before the
compatible installed POS and matching support corpus are coordinated. Local
documentation preparation does not certify an installation or physical test.

## Customer profile save feedback preparation (1 November 2026)

The Admin customer form identifies missing, invalid and duplicate phone numbers
inline and in a persistent blocked-save summary. Its correction link focuses and
scrolls to the affected contact. Add and Remove keep contact edits local until
Save; delivery edits remain in the draft throughout recovery. The
customers-profiles/save-validation procedure covers this recovery in FR/HE/EN.
Synthetic browser regressions exercise saved invalid contacts and normalized
duplicates from the delivery section, then verify one atomic successful save.

This preparation refreshes Admin, Landing and the API's embedded public corpus.
Web, POS and Backoffice inventory blocks and source surfaces retain the evidence
from Landing develop `bf2140f109b7a3d8cfe88fe7ca54fe8685e37f3e`.
Admin and API pin the reviewed immutable Landing commit before remote CI. Publish these guides
and the synchronized support corpus with the matching Admin release.

The public help center lives on `foody-pos.co.il/{fr,he,en}/help`. Admin provides
contextual access and an assistant drawer. It does not host the public knowledge
base. `docs/help/catalog/features.json` is the authored feature/procedure source;
`npm run render:help` renders its French, Hebrew and English guides to
`src/content/help`. Imported detailed chapters and stable URLs are retained. References to absent historical screenshots are removed; missing local illustration assets fail publication validation.
Internal operator procedures render separately to `docs/help/internal` and never
enter public browsing, search or the AI corpus.

## End of day and terminal transmission (30 October 2026)

The compatible POS/API add one explicit current-POS closing workflow. Cash and
terminal evidence remain separate ledgers, but the operational report is frozen
only after the counted drawer and every declared terminal transmission are
confirmed. A day may contain only cash or only a configured terminal. The API
reserves the drawer and terminal operations; payment and physical-cash changes
cannot silently reuse a reserved scope. The UI retains the measured report rail
on tablets and a single-column compact route, with French, Hebrew and English.
This workflow neither ends attendance nor closes orders or tables.

Existing cash journals must be resolved before reserving an EOD, including after
an asynchronous native readiness check. The reserved drawer remains readable;
its separate mutation controls and every cash-tender entry point are guarded.
A positive, typed definitive rejection releases only its rejected cash intent;
network uncertainty retains the original identity. The cash dialog keeps its existing rendering and reusable default behavior, with
an optional current-context guard before confirmation and drawer opening.

The native Ashrait Deposit TransactionQuery remains the existing vendor command
on Mini and Portable. The available typed callback does not expose trustworthy
numerical totals or a batch ID; missing values stay unknown. A durable successful
local receipt permits recording recovery without retransmission. A crash before
that receipt is durable remains unknown and requires provider review; no manual
acknowledgement fabricates automatic provider proof. No live payment or deposit
is part of local validation. GBX automation is described as vendor-supplied
behavior, not a new integration or transmission command implemented here.

The immutable digital Foody Z is an operational report, not a certified fiscal
artifact or bank-settlement guarantee. Cash coverage is the current reserved
drawer. Financial-payment rows require durable installation/credential provenance;
unattributed card records, other POS and hosted web tenders are not silently
included. Recorded references distinguish Foody traces from received payment
references; neither is promoted to an acquirer transaction number by inference.
No new print job or physical-paper success is promised.

Review and release payments/end-of-day and the related checkout/cash-access
links in all three languages with the API first and then the POS. Preserve
unaffected service runtime inventories. Refresh affected source contracts and
embed the same public corpus in API, then pin the reviewed Landing commit.
Local validation does not assert deployment, installed-device acceptance,
terminal compatibility or legal certification.

## Zone delivery rules and shared restaurant settings (30 October 2026)

The [coordinated review](reviews/zone-delivery-rules.md) moves explicit same-day
rules into each zone, keeps restaurant service/preparation rules common and adds
a read-only saved-basket/address calendar simulation. Publish the four affected
guides in FR/HE/EN with compatible API/Admin artifacts and the API corpus. Refresh
API/Admin source evidence only; preserve unchanged Web/POS/Backoffice/Landing
application inventories exactly. The owner authorized the joint implementation
and dev/prod promotion. Lovely's separately approved behavior is converted by a
scoped guarded maintenance transaction after API verification, with all 560
calendar/geography/price comparisons equal. No production test orders or messages.

## Same-day delivery and settings audit (29 October 2026)

The optional delivery policy and stale-save protections are reviewed in
[scope and release requirements](reviews/same-day-delivery.md). Update the
three-language delivery-zones, preorders, order-detail and guest-ordering guides
with compatible API, guest and Admin artifacts. The API audit records legacy
calendar precedence and missing zone calendars without changing live settings.
Preserve the existing POS, Backoffice and Landing application-source inventory
blocks; freeze current API/Admin/Web sources and pin this documentation commit
before release. The owner has requested dev and production deployment; no live
restaurant policy is automatically enabled and no real message is sent in tests.

## Pink Coffee coordinated release

The reviewed Website/Admin change adds the Pink Coffee template, campaign hero
carousel, campaign product cards and display headings. The website editor, design
and sections guides describe the controls in French, Hebrew and English and
require compatible versions. The owner authorized commits, pushes, PRs,
development deployment and production promotion on 29 October 2026. Exact Admin,
Web and API corpus source checkpoints are recorded before this documentation
freeze. POS and Backoffice retain their baseline evidence. Consumers resolve
Landing's self reference to this immutable documentation commit before CI.
Verify Web before Admin and publish the guides with the compatible release;
promote only the exact successful development artifacts. See
[scope, compatibility and pin workflow](reviews/pink-coffee-template-local-preparation.md).

### Pink Coffee field-contract evidence follow-up

Admin checkpoint `312fe721588d56495ca665368ec2a0751cdf4e2b` completes eight
static test-registry descriptors for the already documented campaign and display
controls. The registry has no product runtime importer. Editor controls, saved
payloads and publication behavior are unchanged. Preserve the article bytes,
dates and public corpus from Landing `1f97f2f0e1e9e3fd3773f8ee98e6b35fe4f70ca6`.
Refresh only the Admin registry digest, source checkpoint and configuration-field
surfaces; retain all five other service blocks and surfaces exactly from Landing
develop `035923bdbca6958560550fdab57f1401a97c069d`.

Pin this follow-up's immutable Landing commit in Admin only. API and guest Web
keep their independently reviewed `1f97f2f0e1e9e3fd3773f8ee98e6b35fe4f70ca6` pins
and the identical corpus revision. This evidence change requires no public guide
publication or API/Web rebuild. The root coordinates PRs, required checks and
Admin artifact verification before production promotion. See the
[exact scoped review](reviews/pink-coffee-field-contracts.md).

### Pink Coffee layout-controls coordinated release

This follow-up reviews editable hero geometry and navigation controls, menu-icon
style/size/stroke, and a multirow featured-product grid with per-item backgrounds.
French, Hebrew and English procedures are reviewed together in the existing
customize, design, sections and navigation guides. The additive optional Website
capability `campaign_layout_controls: 1` gates the new settings independently of
the existing campaign presentations. Autoplay must retain an accessible pause
control even when its display preference is off. The manual Pink Coffee preset
hides the counter/playback control and header cart icon without changing checkout.

The API validates the optional header presentation fields before draft saving
and publication. No migration, operational ordering rule, payment behavior or
tenant catalogue mutation is introduced. Run full Go validation after API code
freeze, then export and synchronize the final public corpus before its final
artifact build/support tests and source inventory. Roll out the compatible API,
then Website, before Admin exposes the new controls; publish the matching help
release with its support corpus. Verify development before promoting those exact
artifacts under the owner's existing authorization.

API, Admin and Website source checkpoints are frozen and recorded in the
[release evidence](reviews/pink-coffee-layout-controls-release.json); their 1,708
source hashes match the actual committed Git objects. POS, Backoffice and unchanged
Landing application-source blocks/surfaces retain the exact Landing develop
`2cd01f46f75b8a4f6d7bac7cddadead728abb23b` baseline; those checkouts are not rescanned.
All three consumer contracts resolve this documentation commit's self-reference
to its immutable SHA before remote CI. Local validation is not production
acceptance: the root owns PRs, required checks and artifact promotion. See the
[review scope](reviews/pink-coffee-layout-controls-preparation.md).

## Internal order finalization (29 October 2026)

New order now finalizes inside the ticket after Continue. Explicit payment intents
replace the ambiguous default-paid switch. Received cash/external card requires a
fresh acknowledgement of the displayed amount; pay later stays unpaid. Sumit links
allow optional contact details and recipient delivery calculation; hosted card entry
opens after creation and trusts only existing API settlement. Provider capabilities,
tenant permissions, production gates and the guest storefront theme/cart are retained.
Back preserves customer/date, not stale discounts or delivery quotes. Ten-second Undo
restores a line with its draft-price warning and checkout block. Compact item tiles,
collapsed secondary controls, a fixed action footer and the existing navigation
collapse are covered by synthetic desktop/mobile, RTL and dark-theme browser checks.
No real payment, production order or customer message is used for UI acceptance.

Review and publish the managing-orders, order-details and internal-sumit-checkout
procedures in French, Hebrew and English together with Admin. API changes only its
embedded public corpus; no payment endpoint, schema or payment lifecycle changes.
The shared native radio styling now leaves an unselected group visibly empty; this
corrects presentation without changing checked values, keyboard use or form payloads.
Scoped source reviews cover only unchanged feature classifications on shared files,
not the changed order workflow documented in those three guides. Refresh Admin/API
source evidence and retain all other service inventories/surfaces exactly from Landing
develop `34d74115133fcb7c29eb1af68685d25178bffa0b`. Pin an immutable Landing commit in
both affected services. Verify development, then promote those exact artifacts.

## Restaurant PIN scope and provisional fulfillment (28 October 2026)

The personal code is unique among configured accounts within one restaurant;
the same complete code may be configured in another restaurant. PIN sign-in and
personal time tracking require exactly one configured matching code, then check
the account's current access. A collision remains a generic refusal even when a
matching historical row no longer has access. It consumes the existing shared
attempt budget and creates no new sales session or attendance. Do not expose the
matching accounts or infer that a particular restaurant has duplicate codes.

The first-login and devices/shifts guides clarify that scope, the expected
personal profile, and recovery without inventing an Admin repair control.
French, Hebrew and English retain the existing distinction between the account
which authorized the physical terminal and the employee selected by PIN.
Changing a code and completing an invitation use the same restaurant lock before
checking and saving salted codes. Setup takes restaurant locks in stable order
before user writes, including owner onboarding; rejected setup remains atomic
with its password and invitation. Publish API before a client which relies on
the corrected behavior, and retain the existing data and financial journals.

The separate Flutter correction invalidates only provisional fulfillment state
and the Menu entry gate when its restaurant, personal actor or sign-in session
changes, including a rapid return to the same IDs. A normal refresh or same-user
profile hydration keeps the provisional intent. A saved explicit method and
its customer details remain in their actor-bound draft. This restores the
existing three-language procedures in order-types, local draft recovery and
personal PIN guidance; do not add a new procedure, date or guide paragraph for
that correction alone. Exact scoped reviews acknowledge the visible bug fix and
retain the unchanged saved-order, discount, comp and void procedures.

Refresh API and POS source evidence for this correction. Retain the unchanged
Landing application-source block and surfaces, together with Admin, guest Web
and Backoffice, exactly from Landing develop
`f7f7259deb52dcd223426f8b2eef3fb5963c5934`; those source checkpoints are retained,
not recertified from a documentation worktree with pending changes. The reviewed
French, Hebrew and English article bytes are attested separately by the new
public corpus, release revision and Landing self contract. Do not copy the final
public corpus into API during its full validation. Final source references and
documentation pins require the validated clean checkpoints; local preparation is
not remote CI readiness, production publication or physical acceptance.

## Personal-session integrity review (28 October 2026)

This correction separates physical-terminal authorization from the personal staff
session selected by PIN. The account used to authorize a terminal is not evidence
that the same person is currently using it. The first-login and devices/shifts
guides clarify that distinction in French, Hebrew and English. PIN length,
explicit submission, enrollment, attendance and cash-report procedures are kept.

API refresh requires the signed token version to match the current user's
version before issuing a replacement. A revoked or unexpected version receives
the existing generic unauthorized response without internal details. A matching
version and the existing expiration grace remain supported; refreshing cannot
substitute the restaurant owner for the personal token's subject.

POS refresh belongs to its originating session and restaurant generation. A late
refresh, profile or response cannot restore a previous actor, clear the next
actor's session or replay their request. Personal-token writes and logout cache
cleanup are serialized before a newer login. Offline permission caches are
versioned and bound to backend, restaurant and user; unowned legacy entries are
not adopted. The guides explain that an online profile read can therefore be
needed after an update or an employee change. No new refresh button is promised.

Order mutations require a confirmed, non-loading personal context, including
during login and restaurant selection. A request already sent before a context
change may have an unknown result; its original journal and identity remain the
recovery authority. This correction adds no charge, automatic clock-out, cash
closing, provider retry or data-reset procedure. Synthetic tests and source
review are not a claim that all physical device or payment flows were exercised.

Refresh API, POS and Landing source evidence for this correction only. Preserve
the Admin, guest Web and Backoffice service inventories and surfaces exactly from
Landing develop `0c914570bd4f08e5dbb3d8262f976148fa749c4e`; those sources are
retained evidence, not recertified here. Export the final public corpus into API
after its full runtime validation and before inventory generation. Local source
references remain provisional until clean source checkpoints and an immutable
documentation commit are coordinated; never mark a WORKSPACE pin ready for CI.

## Explicit stock sources and immediate modal settings (28 October 2026)

Admin source `a063d4cdde1c9c8aef99d63a611c0ea0f97d152f` and API source
`487afe91bb0e2e2faf8fd1259ef3dec15824d192` distinguish a manual remaining quantity from
recipe calculation. All product-stock modal settings save through Apply for both
library and series stock; name, price and preparation drafts remain independent.
The shared four-choice modal collapses advanced stock profiles, shows their
resolved behavior, and explains non-tracking profiles without hiding the warning.
The explicit recipe source preserves dormant manual pools and frozen reservations;
manual reactivation keeps ingredient/preparation draws on recipe-era orders.
Migration 279 is additive and defaults existing configurations to old behavior.

The three stock/product/carte guides and internal API contract were reviewed in
French, Hebrew and English, including obsolete historical product-Save instructions.
API corpus must match the public export before the source inventory is regenerated.
Adjacent preparation tests continue to require product Save. Browser checks use
synthetic data and stub every API write/WebSocket; they never mutate live stock.
The complete Go race validation, Admin lint/types/build and relevant browser
regressions certify the code paths; deployed candidates are checked independently.

Retain Web, POS and Backoffice service inventories and surfaces byte-for-byte from
Landing develop `91ec9b2a1d2d60784781c8d90a6cc9ba1c9e8756`: their sources are not
changed or recertified. Exact scoped reviews cover only unrelated feature claims
on shared files, never the changed stock behavior. Pin the final immutable Landing
commit in API/Admin. Deploy and verify API development before Admin, verify the
three-language guides, then promote the exact same artifacts to production.

The calculation details request carries the displayed managed series; the API
uses the same effective stock source and pools for its explanation and sellable
state. Library items omit the series query. Preview adds no stock mutation.

The compatibility review retains quantity-only legacy products on manual stock.
It changes no source semantics or public article bytes. API keeps its independently
reviewed immutable documentation pin; Admin uses this new source-evidence pin.
Both contracts share the same article hashes and documentation revision.

## Table-status descriptions review (27 October 2026)

Admin source commit `c2ce0d63db2a50252959d642288288fca513a4e9` combines the
current availability editor with seven corrected
visible keys in French, Hebrew and English:
`tableStatusDesc`, `tableStatusInServiceColor`, `tableSettingsColorHint`,
`tableStatusColorIndicatorsDesc`, `tableSettingsFreeHint`,
`tableSettingsOccupiedHint` and `tableSettingsSettleHint`. An occupied table can
be in service before its first order; the optional time indicators do not define
occupancy. The checkout legend no longer suggests that food must be served before
an explicit checkout request can accompany an unpaid order. These 21 text changes
do not change service state, timer origin, palette, thresholds, saving, permissions
or financial behavior. The three previously corrected `tableSettingsClockHint`
values remain byte-identical.

All three published `tables-floors/floor-plans#service-time-and-state` procedures
were reviewed in full. They already describe the table-session clock, seating
without covers, QR scans alone not proving occupancy, and the distinction between
kitchen, payment and checkout-request states. They contain no contrary instruction
about the time toggle or a served-food prerequisite. The copy correction adds no
merchant action or changed procedure, so do not add optional implementation detail
merely to change a guide digest. All article bytes, dates and the public corpus
retain the availability-editor updates already integrated in Landing develop,
without any additional article or corpus change from this copy correction. That
upstream corpus revision is
`5778368187c5b3397c8b8b5e3ddb06e7827957350ac05cfe165081f58d61fb5b`.

The new UI-evidence entry asserts the exact 21 source values and rejects the old
values at their keys. It is source concordance, not authenticated browser acceptance
of every locale. The scoped Admin review covers only the eight other public
features classified on the shared translation file; it explicitly acknowledges
the visible table-status corrections rather than exempting the whole file.
Refresh only the Admin translation hash, source snapshot and immutable source
reference. Preserve all non-Admin inventory blocks and all source surfaces exactly
from Landing develop `cc8ab2fb69924d4914edf18797166fac696fcfa9`.

Pin the reviewed metadata-only Landing commit in Admin before remote CI. This
text-only follow-up adds no API or POS change, support-corpus change or native POS
build. The separate availability-editor release still requires its API corpus to
match the retained upstream revision before coordinated promotion.
Validate the Admin develop artifact before promoting that same artifact. Keep the
previous three-hint release proofs intact; they do not certify every description
on the table-status page.

## Table-session clock hint review (27 October 2026)

Admin source commit `9a62da59c1877cf083d763142bb1ac12430ccc87` corrects only
the French, Hebrew and English `tableSettingsClockHint` values. The visible hint
now describes time measured from the start of the table session. No timer,
threshold, save, permission, table state or recovery logic changes. The existing
`tables-floors/floor-plans#service-time-and-state` procedure already states this
rule in all three languages; its content and article dates remain unchanged.
The public corpus stays byte-identical at revision
`1d59a10a6f3e4ccbf456d993fc6e8300e41b223f469a759a97ff02e0144a4b62`.

The new `table-session-clock-hint-source-contract` UI-evidence entry is a
declarative source assertion, not a live browser observation of the corrected
copy. It checks the three values and their agreement with the existing guide.
The Admin source validation does not by itself prove deployed browser acceptance.
The scoped Admin review exempts only the eight other public features classified
on the shared translation file, whose strings and procedures are unchanged; it
does not claim that the visible hint was unchanged.

Refresh only the Admin translation hash, its source snapshot and immutable source
commit in the inventory. All non-Admin service blocks and all source surfaces
retain their exact evidence from Landing develop
`7cca8a9cf959c29210ad621f1a373bafd9b0f64a`; they are not revalidated here.
Pin the reviewed metadata-only Landing commit in Admin before remote CI. No API
or POS contract, support-corpus update, rebuild or redeployment is needed for this
copy correction. Verify the Admin develop artifact before promoting that same
artifact; confirm the corrected text in the authenticated browser separately.

## Required change workflow

1. Read the closest service instructions and locate the feature and source evidence
   in `docs/help/inventory.json`. Inspect actual controls, permissions, capabilities,
   activation, errors and recovery. Source presence does not prove installed release
   availability or physical hardware acceptance.
2. Update affected operations in all three languages. Include prerequisites, steps,
   result and recovery. Add a stable operation ID for a new sub-feature. Never merely
   refresh a date or copy a disabled integration into an available-feature guide.
3. Update/remove stale screenshots, using synthetic data. Never include credentials,
   customer records, payment details or private tracking/receipt links.
4. Render and validate the guides, export the release, then regenerate the inventory
   using the explicit service-root map. Review source surfaces including page/API
   routes, Flutter destinations, translated control keys and named actions.
   Synchronize the exported public corpus into the API before scanning its source
   inventory: `internal/support/corpus.json` is itself a reviewed source file.
   Pinning documentation before this copy leaves the API contract's corpus hash
   stale even when the public release revision already matches.
5. Pin the reviewed Landing commit in each affected service contract. Keep one PR
   into develop per repository. An initial `WORKSPACE` reference supports local
   preparation only; remote CI rejects it. Never replace it with a moving branch.
6. Run the service help contract and complete service validations. Deploy the API
   before the matching clients; verify development, then promote the exact artifact
   under the workspace production rules. Do not publish guides ahead of their UI.

```sh
npm run render:help
npm run check:help
npm run test:help
node scripts/build-help-inventory.mjs --workspace /absolute/path/service-roots.json
node scripts/build-help-contracts.mjs --workspace /absolute/path/service-roots.json --documentation-ref <landing-commit-sha>
# From an affected service, for local preparation:
node scripts/check-help-contract.mjs --documentation-root ../foodylanding --base origin/develop
```

The scanner explicitly records shared runtime files instead of inventing customer
features for framework code. Router-group-relative Go fragments and relative
Flutter child paths retain their resolution status; do not present them as resolved
standalone URLs. The inventory is evidence for review, not proof that every runtime
state, permission or physical device was exercised.

## CI enforcement in every versioned service

### Local scheduled-acceptance correction (2 November 2026)

This preparation reviews the API's restored scheduled-order acceptance descriptor,
the unchanged Admin consumer with an added contract regression, and the FR/HE/EN
order guides. API, Admin and Landing source footprints are checked; the Web, POS
and Backoffice inventory snapshots remain their previously recorded evidence.
The existing acceptance writer, restaurant workflow, scheduler, payment guards and
fulfillment dates are retained. The API's embedded corpus matches the same public
release. No payment-provider or shared-model change is introduced.

Local preparation used `WORKSPACE`; release contracts pin the reviewed immutable
Landing commit before remote CI or PR readiness. Then
verify the corrected API in development and publish the guides with its approved
promotion. This local review does not confirm production deployment.

### Cross-session release review (25 October 2026)

The coordinated release scans the current integration candidates of all six
versioned services: API, Admin, guest Web, POS, Backoffice and Landing. Their
source inventories and contracts are regenerated together from the explicit
release-root map; the four-service-only local review below is historical and is
not used as an exemption for this publication. Guest Web's current develop
implementation is retained where older local receipt and menu edits duplicate
features that were already integrated. Private POS guest context is reviewed
against the API capability, check snapshots and public-response redaction tests.
Native hardware behavior still requires the documented physical acceptance;
mocked/browser checks do not certify a real payment, printer or terminal.

The approved guest Web Zod 4.6.7 security upgrade has an exact-byte impact
review in Web's `docs/help/reviews/zod-4-security.json`. Its explicit string-key
records preserve valid V3 page content, settings, translations and appearance
tokens; regression tests also cover strict page variants and invalid envelopes.
There is no new merchant/guest procedure or translation change for this upgrade.

### Local fulfillment review scope (22 October 2026)

This review refreshes source evidence for foodyserver, foodyadmin, foodypos and
foodylanding only. The foodyweb and foodybackoffice inventory service entries,
their surfaces and feature evidence are retained from Landing commit
`f45ce240438e08be227cd7406c6bdb0525db3018` (the comparison develop baseline).
They are previously recorded evidence, **not revalidated by this change**. The
older primary guest-web checkout must not replace that released evidence or
silently remove its checkout, account and conditional-choice surfaces.

After a full local scan for the four-service review, retain those two baseline
service blocks and surfaces, rebuild every feature's evidence from the combined
source files and recalculate coverage counts. Regenerate the index and only the
four affected service contracts. A later Web/Backoffice change requires its own
current-source review and validation; do not reuse this scope as an exemption.
The local WORKSPACE documentation pins still require an immutable matching
Landing commit before remote CI or publication.

### Local order-flow audit (26 October 2026)

This local preparation refreshes API, Admin, POS and Landing source evidence for
the shared-mode synchronization and order-entry corrections. The Web and
Backoffice service blocks and surfaces are retained exactly from the inventory
present before this scan; they are historical recorded evidence, not a fresh
validation of those services. Feature evidence is rebuilt from that combined
inventory. The public FR/HE/EN guides and API support corpus share one revision.

Contracts use `WORKSPACE` for local validation only, and Landing uses `self`.
An immutable reviewed Landing commit remains required before remote CI or a
release. Roll out the API merge capability before Admin and then the updated POS
clients. An old client without the merge base retains the legacy replacement
write path and does not gain conflict-safe merging merely by updating the API.
Do not use it to edit shared settings during this rollout. No new migration is
needed for these settings corrections; other independently prepared features
retain their own migration and capability prerequisites. Automated evidence does
not certify a physical iPad, Victa, printer, cash movement or payment operation.

`Help coverage and translations` runs on PRs into develop and manual dispatch.
It checks the exact source footprint (including newly added/deleted source), feature
classification, immutable documentation revision, all FR/HE/EN file digests and the
API's embedded public corpus. The first installation establishes a baseline.
Subsequent source changes require corresponding three-language guide changes or
an explicit exact-byte `no-user-impact` review. Matching a folder does not validate
prose. Reviewers must verify the impact classification and procedures.

A behavior-neutral exception lives in that service's `docs/help/reviews/*.json`:

```json
{
  "files": [{
    "path": "src/example.ts",
    "sha256": "<reviewed-file-sha256-or-deleted>",
    "disposition": "no-user-impact",
    "reason": "Concrete reviewed explanation of why the rendered behavior, permissions and recovery are unchanged."
  }]
}
```

The reason must have at least 50 characters; later source edits invalidate it.
Do not use this exception for a behavior change. Contract regression tests verify
missing translations, new/deleted source, stale hashes, missing guide updates,
invalid references and exact exceptions. Branch protection should require this
job alongside the existing service CI; a workflow alone cannot set GitHub policy.

When a shared file changes one feature but leaves other classified features
unchanged, use a **scoped** review instead of exempting the entire file:

```json
{
  "files": [{
    "path": "src/lib/i18n.tsx",
    "sha256": "<current-reviewed-file-sha256>",
    "baseSha256": "<file-sha256-in-the-comparison-base-contract>",
    "features": ["google-account-setup", "delivery-dispatch"],
    "disposition": "no-user-impact",
    "reason": "The diff adds only POS fulfillment translations; the reviewed Google and delivery controls and their behavior are unchanged."
  }]
}
```

The nonempty, duplicate-free `features` list must contain only feature IDs
classified on this file and present in the release. Both file digests must match
the exact current and comparison-base contracts. A stale/missing base digest, an
unknown feature or an invalid scope provides no exemption. Every other affected
feature still requires all three guide updates. Omitting `features` retains the
legacy whole-file review format and is appropriate only when the entire diff has
no user impact. Do not omit the scope to bypass a rejected scoped review, and do
not use a scoped review for a newly introduced file without a reviewed base.


## Documentation assistant

`GET /api/v1/public/support/status` reports configuration and documentation revision.
`POST /api/v1/public/support/chat` is an explicitly platform-global API endpoint.
It accepts only locale, public topic, question and at most four completed exchanges.
Unknown fields, tenant context, injected roles and excessive requests are rejected.
It has no database handle, restaurant tools, customer access or staff authorization.

The API embeds `catalog/public-corpus.json`, using the same public guides and
multilingual lexical aliases as search. It selects up to five complete sources (24,000 Unicode characters maximum per guide; larger guides must be split before release), calls the
configured Anthropic Messages model and accepts only citation IDs from those
sources. Unsupported answers are explicit; provider/limiter failures are unavailable
states. Response text is rendered as text, not executable HTML/Markdown.

The existing API `ANTHROPIC_API_KEY`, private `REDIS_URL` and JWT secret supply
provider configuration, atomic quota storage and domain-separated HMAC identities.
`HELP_AI_MODEL` defaults to `claude-sonnet-4-6`. No second AI key or Redis REST
service is required on Vercel. Redis enforces 20 requests per connection origin/hour
and 500 globally/day, with expiring hashed identifiers. Quota failure blocks calls.
Gin's existing trusted-proxy policy determines the observed origin; configure that
policy for the hosting edge. The global limit also bounds aggregate usage.

Canonical public browsers and Admin call the API directly without credentials,
cookies or referrers. Public preview hosts use a same-origin, credential-free proxy
to development and intentionally share that proxy's egress quota. Production host
selection is performed at runtime so promotion does not rebuild the artifact.
Existing API CORS remains unchanged. Arbitrary Admin preview domains are not added
to its allowlist.

Questions and provider responses are not logged or persisted by this feature.
Conversation lives in tab memory. Questions, recent turns and selected public text
are processed by the AI provider under its agreement; the privacy page discloses
this. Do not use real customer/payment data for verification. Mock paid calls in
regression tests; verify configuration and revision without consuming quota.

Model contract references: [Messages API](https://platform.claude.com/docs/en/api/messages/create)
and [model lifecycle](https://platform.claude.com/docs/en/about-claude/model-deprecations).
Validate a compatible model and its response contract before changing it.

## Current UI evidence

The initial source-hash baseline and successful page responses did not prove
that imported procedures matched the rendered interface. Inspect the route and
its imported editor components, not merely a legacy component that remains on
disk. In particular, unused ArticlesKpiRow/StockKpiRow files do not prove that the
Articles or Stock page renders KPI cards.

`docs/help/ui-evidence.json` records focused current-screen claims and an immutable
Admin commit. Landing CI checks those sources at that commit. Admin CI checks the
same claims against the current PR sources. The checks also reject reviewed old
instructions and require current wording in all three languages. Run
`node scripts/check-help-ui.mjs --admin-root /absolute/path/to/foodyadmin`.
These focused checks supplement manual UI/procedure review; they do not certify
every screen or every runtime state. Update the evidence and all affected guides
when a reviewed control changes. Keep legacy guide anchors when restructuring.

Live AI verification requires explicit user authorization for paid calls and uses
only synthetic product questions. Check answer language, procedure correctness
against the rendered source, citation relevance, citation locale, public URL and
corpus revision. An HTTP 200 or an existing citation alone is not a semantic pass.


## Superadmin courier-selection release scope (25 October 2026)

This release refreshes API, Admin and Landing evidence from isolated develop-based
courier-selection branches. It includes only the courier selector, scoped courier
operations, their FR/HE/EN procedures and the synchronized public support corpus.
Uncommitted carte-picker and POS presentation changes in the shared workspace are
excluded. Web, POS and Backoffice service blocks and source surfaces are retained
from Landing commit `51508f43b99659d0b71e26a5c627a275b98e3bf6`; they are unchanged
baseline evidence, not a new validation of those services. Pin this documentation
commit in API and Admin before opening their PRs. Deploy API before Admin, and
publish the corresponding guides with the feature release.


## Weekly-series rollover release (25 October 2026)

This release reviews API, Admin and Landing only. Web, POS and Backoffice
source inventories and surfaces retain their exact evidence from Landing commit
`e34d1464f8092f3caf76d77ef6ee2b9a96e87c8c`; they are not revalidated by this change.
Operational batch dates are read-only calendar calculations, independent of menu
publication and guest ordering windows. Publish the FR/HE/EN procedures with the
API/Admin behavior. Pin this reviewed Landing commit in the API/Admin contracts
before remote CI. Deploy API before Admin and promote their validated develop
artifacts without rebuilding.


## Manual weekly order opening release (25 October 2026)

This release reviews API, Admin, Web, POS and Landing from isolated branches based
on their current develop histories. Backoffice source inventory and surfaces are
retained from Landing develop commit `530f19e2f3f82c47e62ea6e5bc050aff99eb9ad3` and are not revalidated here.
The inventory records each reviewed integration base and the exact feature source
hashes separately. Calendar intake remains the default. Manual batch intake keeps
service days, stock and existing commitments while using explicit pause/reopen
controls. Deploy API migration 277 before the matching clients. Publish the three
language guides with the product rollout. Service contracts must pin this reviewed
Landing commit before PR publication; production uses verified develop artifacts.

## Mobile menu layout release (26 October 2026)

This release reviews guest Web, Admin, Landing and the synchronized API help
corpus from isolated develop-based branches. The category style applies to
groups on desktop and mobile; carte tabs stay separate and underlined. Long
group headings wrap without enlarging the document. FR/HE/EN instructions cover
the shared setting and selected-category colors. POS and Backoffice service
blocks and source surfaces retain their exact evidence from Landing commit
`39ed85b66bd66adcbf340885d1dd251a08beefd9`; they are not revalidated by this change. The API change synchronizes
only the published support corpus. Publish the prepared guides with the matching
UI, after development verification, and promote the same immutable artifacts.

## Mode-editor deletion recovery (26 October 2026)

This follow-up reviews Admin, Landing and the API's synchronized public support
corpus. It documents the explicit pending-deletion state, complete draft undo and
return to the list only after a confirmed save. The working production profile
and restaurant defaults are never used as disposable test data. The Web, POS and
Backoffice service inventories and source surfaces retain their exact evidence
from Landing develop commit `705fcec6f5e0af4a6409dcf700befe8736f469b4` and are not
revalidated by this follow-up. Pin the new reviewed Landing commit in Admin and
API before publication. Publish these FR/HE/EN procedures with the matching Admin
UI, after development verification, without rebuilding the promoted artifacts.

The final source review also exercises a deliberately delayed list navigation
after successful deletion. The editor retains its mode name and a locked loading
state until navigation finishes, rather than briefly rendering a missing mode.
This only completes the documented confirmed-save handoff; the deletion, undo,
permissions and error-recovery procedure above is unchanged. Refresh the exact
Admin source evidence and immutable service pins without changing article dates
or inventing a new merchant operation.

## Startup integrity and production recovery (26 October 2026)

This release reviews API startup integrity and its FR/HE/EN recovery guidance.
The real PostgreSQL regression proves that the former startup normalization
resized authored v2 tables and changed rotations. The corrected helper normalizes
only legacy 0/1 rows; it preserves authored and unknown future versions exactly.
It does not reconstruct previously overwritten geometry or rearrange active
production tables. The entrypoint change only delegates that reviewed operation
to the separately classified helper; other startup behavior is unchanged.

Device-inventory regressions exercise an active, already terminal-capable Victa
reported by a legacy generic Android print agent. Backfill must preserve its
durable terminal capability and integrated-printer identity without relaxing
tenant, missing-device or forgotten-device checks. No manual production database
repair, payment, deposit, device reactivation or print replay is part of release
verification. Physical printing and payments remain unverified by these tests.

Admin, Web, POS and Backoffice inventories and surfaces retain their exact
evidence from Landing develop `0ccd3b7f2b0a3845e46087ff1a528d0671d0f8cb`;
their application sources do not change in this recovery. Copy the newly exported
support corpus into API before scanning, pin this reviewed Landing commit, run
the API validation and verify development before promoting its exact artifact.
Keep the pending Admin and public-documentation promotions coordinated with the
restored API; never publish a planned recovery as an installed capability.

## Previous-service orders and unconfirmed cash reads (26 October 2026)

This follow-up reviews POS session isolation, cash-read confirmation and their
FR/HE/EN procedures, plus the synchronized API support corpus. Previous or unknown
table sessions retain separate saved order IDs; the current service alone may
aggregate manual kitchen sends. Physical iPad observations verified navigation,
covers, timers and visible course controls, not a payment or kitchen dispatch.
Regression tests additionally cover canonical-session changes during asynchronous
loads and legitimate new-service responses arriving after their matching event.

Cash verification must fail closed without disabling recovery of an existing
journaled operation. A historical replay result is not a fresh current-drawer
read; older in-flight reads cannot reconfirm it. The API business 404 alone proves
an absent drawer. Provider, settlement and financial routes are unchanged, and no
real cash operation or Verifone deposit is part of acceptance.

Refresh POS, API and Landing evidence from their reviewed source commits. Admin,
Web and Backoffice inventory blocks and surfaces retain their exact baseline
evidence from Landing develop `54cd8aa5a57b56b22f645a04ff17d6230fb1a574` and are
not revalidated by this follow-up. Export the public corpus before scanning the
API, pin an immutable reviewed Landing commit in API and POS, and validate each
service before its PR is ready. Verify the compatible POS build before publishing
these guides; API publication alone does not update an installed app.

## Local shift-access integrity preparation (26 October 2026)

This preparation reviews API shift access validation and its FR/HE/EN guidance,
not a production data repair. A saved interval retains its original authorization
reference, start time, and cash attribution. An unresolved historical reference
must not silently become another credential or a replacement work interval.
Personal status reads remain separate from POS sales sign-in. Cash guards,
provider operations, and existing financial journals are unchanged.

Only API and Landing source evidence is refreshed. Admin, Web, POS, and
Backoffice service blocks and surfaces retain their exact baseline evidence from
Landing develop `c6f2cedc78b1fbefe568dff48f8b749912df0490`; they are not revalidated
by this preparation. The API support corpus is copied before source scanning.
Contracts use `WORKSPACE` for local checks only. A reviewed immutable Landing
commit and coordinated API/documentation publication remain required before
remote CI or release. No installed POS binary or physical financial operation is
certified by these source and synthetic tests.

The internal API recovery runbook requires proof of physical identity and cash
journal continuity, then explicit approval of an exact production repair. Do not
publish historical recovery as an available automatic action, apply a constraint
to inconsistent history, or infer the origin of an inconsistency from a missing
foreign key. Preparation and approval of preventive code do not authorize a
production mutation.

## Local cash-access diagnostic preparation (27 October 2026)

This continuation refreshes API, POS and Landing evidence only. Admin, guest Web
and Backoffice service blocks and surfaces retain their exact baseline from
Landing commit `c6f2cedc78b1fbefe568dff48f8b749912df0490`; they are not revalidated
by this preparation. The previous local shift-access protection remains included.
Refresh the API's embedded corpus before the source scan and final validation.
Contracts remain local `WORKSPACE`/`self` until an immutable reviewed documentation
commit and the coordinated product release are explicitly authorized.

The candidate classifies existing cash-access refusals without changing the
original staff interval, credential binding, cash journal or terminal settlement.
Missing identity and installation mismatches remain conflicts; storage failures
remain unavailable states, never confirmed absence. Only the existing business
404 confirms that no current drawer is open. POS maps a closed set of codes and
statuses to localized messages, preserves its generic fallback and pending
operation recovery, and keeps new financial actions disabled while unconfirmed.
No client-provided installation identifier becomes a credential or a selector
for another drawer. No new route, JWT claim, pairing or automatic repair is added.

Keep the cash-access recovery procedure separate from the large checkout guide
so that complete articles fit the unchanged AI grounding limit. All three
translations qualify compatible API and POS versions rather than claiming the
candidate is installed. Reading the physical cash report needs the Foody API,
not a connected Victa Mini; operations sent to a card terminal remain separate.
Source and synthetic tests do not certify a physical installation match, a
financial operation or recovery of historical production data.

## Local POS flow follow-up (27 October 2026)

This preparation reviews API, POS and Landing only. Preserve Admin, guest Web
and Backoffice service blocks and source surfaces exactly from Landing develop
`e64f385a51bb0adf87e62fbdcc0cbb485e4d6a91`, including the product-gallery and
stock-unit evidence integrated after the previous release. Those services are
not revalidated here.

The procedures cover restaurant-scoped screen selection, saved-item places under
the assigned POS mode, terminal-report confirmations bound to their original
context, and explicit verification after an uncertain staff clock-out response.
Clearing a screen selection does not delete or move persisted checks. A context
change does not cancel an already transmitted terminal command. Personal shift
verification changes no cash journal and never treats an unavailable response as
proof of absence. Keep all FR/HE/EN instructions qualified by compatible versions.

From Save check, New check followed by Custom check opens the name form directly;
the separate Open tickets flow retains its predefined groups. Back preserves the
source basket. Staff POS customer details remain optional; guest delivery has its
own validation contract. These changes add no financial operation or address rule.

Release the effective saved-seat policy in the API before the POS that supplies
its installation context. Refresh source evidence, export the public corpus and
copy it into API only after the product sources are frozen. Immutable service
pins, complete validation and coordinated publication remain required. Synthetic
regressions do not certify physical iPad, mobile terminal, payment or deposit flows.
## Product photo gallery preparation (27 October 2026)

This isolated preparation reviews API, Admin, Web and Landing from develop.
Migration 278 adds only ordered extra product photos; the legacy cover remains
compatible with POS. Public FR/HE/EN procedures describe save/cancel, upload
recovery, cover selection and the customer gallery. Publish them with the matching
product rollout after development verification, with API deployed first.
POS and Backoffice source evidence retains the exact Landing develop baseline
from Landing develop 6fda2691c93f8d1ec19dbbd6f06c12013d91b7f2; these clients are not revalidated.
API, Admin and Web contracts pin the immutable reviewed Landing commit before
remote CI. Verify the coordinated development deployments before promoting the
same artifacts to production. Verification uses synthetic data and read-only
public checks; it does not run a real order, payment or cash operation.


### Local stock-unit restoration (27 October 2026)

This preparation restores the series product's stock editor and measured entry
for shared or per-size allowances. API mode changes atomically rebase existing held and released reservations using
the ordered size snapshots, reconcile old commitments, and journal the conversion.
A stale revision, concurrent writer or unverifiable historical allocation aborts
the entire change. No schema migration is required; deploy the API before Admin. Publish the FR/HE/EN guides with the matching Admin
release; the public search export and API embedded support corpus must match.
Only Admin, the API and Landing sources are refreshed in this review.
Other service inventory entries retain the previous Landing evidence and are not
revalidated. API and Admin contracts pin the immutable documentation commit for
remote CI. Deploy and verify the API before Admin in development, then promote
the same verified artifacts to production. Publish the reviewed guides with this
rollout; release synchronization to main only records the promoted history.

## Stock editor viewport correction (27 October 2026)

This review changes only the Admin availability presentation: a centered,
viewport-bounded dialog replaces the small anchored panel. Its content scrolls
independently of the persistent heading and Apply/Cancel actions; per-size fields
use two columns where space permits. Stock conversion, reservations, permissions
and write timing retain their existing contracts. FR/HE/EN procedures describe
the new layout. Publish them with the compatible Admin after development checks.

Only Admin, API support-corpus and Landing evidence is refreshed. Web, POS and
Backoffice inventory blocks and surfaces retain their exact Landing develop
baseline from `37bba41c177ac677f79b6e175a520b655c45e5be` and are not revalidated here. The API change synchronizes
the documentation corpus only; no stock endpoint, schema or data is changed.
Pin the immutable documentation commit, validate each affected service and
promote the verified development artifacts under the shared release rules.

## Product stock-history shortcut cleanup (27 October 2026)

The product stock card retains its item-scoped Stock history dialog and removes
the Full stock history shortcut to the separate journal page. The retained dialog
passes the product ID on initial reads, movement filtering and pagination, across
all series. Availability-rule assignment, stock quantities and reservations are
unchanged. The general journal remains available through its existing navigation.

Review the two public procedures and internal routing description in FR/HE/EN.
Refresh Admin, API support-corpus and Landing evidence only. Preserve the Web,
POS and Backoffice blocks and surfaces exactly from Landing develop
`702e2124378e46a2f0e50b6d4f037c020cfcc7c9`. Those services are not revalidated.
Keep the exported corpus identical in the API, pin the immutable documentation
commit and publish with the compatible Admin after development verification.

## Product rule selection inside stock dialog (27 October 2026)

The saved product's rule selector moves into its stock dialog and is labelled
Availability rule in French, Hebrew and English. Apply stages a product rule
draft and product Save persists it through the existing item update route. It
remains a restaurant-owned product assignment across all series, with unchanged
category/default inheritance and manual availability precedence. A rule-only
confirmation sends no stock adjustment, including for exhausted or inactive
products. Existing stock edits still use their immediate routes; failed stock
requests retain the rule locally and do not stage it on the product.

Only API corpus, Admin and Landing source evidence is refreshed. Preserve Web,
POS and Backoffice inventory blocks and surfaces exactly from Landing develop
`7126e2b570c52134e9eeaf9402f4a809fb4675b4`. These services are not revalidated.
The shared translation review excludes unrelated features; the item-panel review
excludes unchanged creation, recipe/ingredient and variant workflows. Their
stock-related help links still point to the updated primary procedures.

Freeze and reference the reviewed Admin source, export and copy the matching
public corpus, then regenerate exact source inventory and service contracts. Pin
the immutable documentation commit before remote CI. Publish with the matching
Admin after development verification and promote the same artifacts, API first.
No schema, API payload, reservation, stock calculation or rule precedence changes
are introduced. Synthetic browser checks do not mutate production stock.


## Immediate product-rule confirmation (28 October 2026)

Apply now persists the product availability rule directly instead of staging it
for product Save. Existing availability/restock routes accept an optional scoped
availability_rule_id; zero restores inheritance. A rule-only write updates only
the assignment under the item/order lock. Mixed stock and rule edits commit in one
transaction; failed writes keep the modal draft. A confirmed save followed by a
failed refresh offers a read-only retry, never a replay of the stock adjustment.
Unrelated product drafts, stock reservations, rule precedence and product-wide
scope stay unchanged. The legacy non-series stock dialog saves its rule immediately
while retaining product Save for its other stock/preparation settings.

Refresh API, Admin and Landing source evidence only. Retain the exact Web, POS
and Backoffice inventory blocks and surfaces from Landing develop
`9d4679231a5745f23f52d781700b43b07d10f770`; they do not send the new optional field
and are not revalidated. The existing MenuEdit-protected routes remain in place;
no migration or environment change is needed. Publish the FR/HE/EN procedures and
matching embedded support corpus with the compatible UI. Pin immutable Admin and
Landing source references before remote CI. Validate and deploy API before Admin,
then promote the exact verified development artifacts under the authorized release
workflow. Synthetic regressions never mutate real restaurant stock or orders.

### Local order lifecycle alignment (27 October 2026)

This local preparation refreshes the API, Admin, guest Web, POS and Landing
source evidence for independent order lifecycle facts and durable unsent POS
drafts. Backoffice service metadata and surfaces are retained exactly from the
previous inventory: they are historical evidence, not a fresh Backoffice runtime
validation. Feature evidence is rebuilt from the combined source inventory.
The retained Backoffice source commit is `8b4929d31bc4aaa9b85e4effa74192476b9e2624`
with source snapshot `bfcc994d8c35d3e174520b4c2e225b6376561c51cd00770aaeada3067f02d441`.
The scan uses an isolated detached checkout of that baseline; it does not read
private or untracked files in the primary Backoffice checkout. Its original service
block and surfaces are restored byte-for-byte before rebuilding combined feature
evidence and coverage.

The six remaining audit priorities are retained in the internal API alignment
reference. Earlier physical passes do not accept this later source. Only an iPad
is currently available; physical phone/Portable and Verifone acceptance remain
separate. Cash access requires resolving the original owned shift/authorization
context; no automatic rebind, attendance rewrite or cash mutation is implied.

Local contracts may use WORKSPACE while preparing the coordinated changes.
Before CI or publication they must pin the reviewed immutable Landing commit.
Publish the FR/HE/EN corpus with the matching API and clients, after validating
the additive API and its migration before client rollout. Do not claim a unified
net-refund ledger, quantity-level partial handoff, universal commercial closure
or a different table-release policy: those are not provided by this projection.

Local contract comparisons use each candidate’s immutable starting commit, not
a moving remote branch updated by another session. They prove concordance of the
reviewed working sources and guides only. A later integration must refresh the
comparison against its actual PR base, and the WORKSPACE documentation references
remain unsuitable for remote CI or publication until an immutable reviewed Landing
commit is authorized. No source validation replaces native hardware acceptance.

Canonical payment `pending` is an expected payment state, not proof that a provider
attempt or claim is active. Existing eligible payment actions remain available;
actual provider claims, authorizations and unresolved journals retain their guards.
The lifecycle projection adds no cross-device payment lock or new authority to
collect. Preserve the former type, status, permission and provider conditions.

## Guarded free-table admission follow-up (28 October 2026)

A physical iPad pass found that a newly opened free table could reach Menu with
an obsolete restore context. The candidate now preloads the verified table/order
context before navigation and retains the previous draft on failure. The matching
API advertises boolean `table_service_start_if_free`; the new POS requests
`start_if_free:true` for a new occupation without a canonical session. A known
inactive QR session retains its existing ID and covers under the legacy resume
path; it is not silently replaced by a new occupation. Under the table lock, a concurrently occupied table returns
409 `table_service_changed` before covers or session writes. Verification storage
failure remains 503 `table_service_unavailable`; a missing table remains 404.
Legacy callers without the flag or with false retain their earlier contract.

The FR/HE/EN opening procedures explain returning to the floor, refreshing and
reviewing the current visit without attaching an old draft. Product flows do not
expose the protocol fields. Older APIs cannot provide the new protected admission;
deploy API before the compatible POS. This changes no cash report, attendance
identity, provider or table-layout geometry. Preserve all unrelated source evidence
and the exact retained Backoffice block/surfaces. Re-export the public corpus
before API final validation; refresh API/POS hashes after both sources are frozen.
The WORKSPACE/self pins still require an authorized immutable Landing commit
before remote CI or publication, and physical iPad acceptance must be repeated
on the final compatible build.


### Current POS profile identity follow-up (28 October 2026)

The POS profile read must follow the signed-in staff actor and authentication
context even when the restaurant and API repository stay the same. A late response
for the previous employee must not replace the next employee’s profile. This
corrects the read projection only: shift end, cash-report guards, device enrollment,
authentication mutations and the existing PIN sign-in flow remain unchanged.
The existing staff PIN and workspace procedures now clarify in French, Hebrew and
English that the displayed POS employee is independent of an Admin browser session,
and that the supported handover is normal shift end followed by a personal PIN.
No new account-switch control or credential recovery is advertised. Regenerate
source inventory and exact scoped reviews only after the final provider/test freeze;
retain WORKSPACE pins until an immutable documentation commit is authorized.


### Personal shift-end preflight follow-up (28 October 2026)

The compatible POS uses the version1 personal end-preflight before normal
sign-out. Historical access expiry/revocation or a removed hardware link is
independent of a legitimate period end when the original scoped reference still
exists and its cash duty is closed. Missing/foreign references and unknown reads
remain refusals. Cash access, enrollment and credential bindings are unchanged.
The guarded end names the reviewed expected_shift_id; a replacement/disappeared
period cannot inherit an old confirmation. An already-ended state has a separate
explicit lock confirmation and fresh read, without another clock-out. Pending
local cash and uncertain end journals keep their existing resolution authority;
Verifone journals stay separate. The public account, staff and cash-access guides
explain these distinctions in French, Hebrew and English; protocol/version/error
details stay in the internal API guide. Deploy and verify the API first.
Regenerate inventory and scoped shared-source reviews only after API/POS freeze.
WORKSPACE documentation references remain local preparation and are not CI-ready
or publication-ready until an immutable documentation commit is authorized.


### Integrated delivery bases and migration evidence (28 October 2026)

The unpublished lifecycle feature is rebased onto the reviewed stock-source
Admin develop c7cc558411f01fa9aefc066d32c907cab5f5986a and Landing develop
e534cd316d55f0c67db9d6fd5f7b9d2aa7be94a2. Preserve immediate Apply, explicit
recipe stock and all prior stock procedures alongside lifecycle, guarded table
admission, personal profile and shift-end guidance. Source-contract reviews must
compare with these actual PR bases, not the earlier local preparation baselines.
The additive submission recovery migration is now280_check_submission_recovery_scope.sql;
279 remains the upstream explicit recipe-stock migration. No applied migration is
modified. The inventory admits only SQL migrations explicitly selected by authored
features, and has a synthetic regression that excludes unselected/compressed files.
The new migration is evidence for POS order-entry recovery and the internal API
contract; it adds no guest handoff or payment authority. Derived conflict stages
were preserved outside repositories and temporary WORKSPACE placeholders are not
release-ready. Regenerate the combined inventory/contracts after all integrated
source checkpoints and the final API corpus commit, then coordinate the immutable
Landing pin before remote CI. No immutable pin is created by this local integration.


## Local exact-postal delivery coverage (28 October 2026)

This preparation reviews API, Admin and Landing only. Migration 281 adds optional
postal_codes metadata without converting existing city or department zones. Exact
postal rules precede other zone types; provider-verified French five-digit codes,
including leading zeros, determine eligibility, fee, minimum and calendar.
Client city strings and coordinates cannot supply this metadata. Tests exercise
75016 versus 75015, missing/provider-failure metadata, overlapping zones, updates,
restaurant isolation, tour guards and the three geocoding adapters. FR/HE/EN
browser fixtures verify create, readback, edits and invalid department input.

Retain Web, POS and Backoffice inventory blocks and surfaces exactly from the
Landing develop baseline e79a046cc2689308687896e9ed4a70d4f429f357; these consumers receive delivery decisions
through existing server contracts and have no zone-authoring model to update.
Copy the regenerated public corpus into API before scanning. WORKSPACE references
support local preparation only; immutable documentation pins require an explicitly
authorized commit before remote CI. Deploy API/migration before Admin and publish
the qualified guides with the compatible product release. No production mutation,
real delivery order, paid provider call or deployment is part of these tests.


The postal-list follow-up accepts spaces, commas, semicolons and real line breaks
in a multiline editor, preserves leading zeros and deduplicates within each list.
A shared postal code combines compatible zones' weekly windows without writing
any saved zone. Fee, nullable minimum, booking mode and pickup alternative must
all agree; existing priority remains for incompatible or overlapping promises.
No supplied business lists, restaurant configuration or default fees are seeded.
A changed order address compares both the zone anchor and effective calendar, so
losing one shared day group cannot retain the previous address's extra weekdays.
API tests exercise public calendar output, all three booking modes, Saturday
exclusion, isolated code/rate groups and existing-order address revalidation.
Admin fixtures verify three manually authored groups and multiline round trips.

## Owner courier-mode local preparation (28 October 2026)

This preparation extends the existing scoped courier selector to the active
restaurant owner. API ownership is authoritative; a global owner role in a
different restaurant grants no access. FR/HE/EN procedures retain their stable
anchors and qualify the owner flow by compatible API and Admin versions.
Deploy API before Admin and publish these guides with the behavior. No production
mutation or deployment is part of local validation.

Refresh API, Admin and Landing evidence only. Preserve the guest Web, POS and
Backoffice service blocks and source surfaces from the current Landing develop
baseline without claiming to revalidate them. Application source checkpoints are committed separately from generated help
contracts; every inventoried source digest is verified against its immutable
checkpoint. Service contracts pin the reviewed immutable Landing commit before
remote CI or release. Synchronize the exported support corpus before scanning API sources.

## Sumit internal checkout release (28 October 2026)

This preparation changes API, Admin, guest Web and the matching FR/HE/EN guides.
Only the active, configured Sumit provider enables staff-created private basket
links and hosted card entry. Recipient delivery addresses resolve through the
existing restaurant-scoped zone rules; the recipient reviews server-calculated
fees, the applicable minimum and the final total before payment. A changed total
must be reviewed again. Admin-entered card orders retain their staff delivery quote.
The prepared order remains pending and immutable until provider confirmation;
retries resume one durable hosted page, and uncertain creation remains blocked.
A 24-hour expiry uses the existing cancellation/stock-release path. No schema or
environment change is required. Cards are entered in Sumit's hosted form and are
not saved for later use by either new flow.

Retain POS, Backoffice and unchanged Landing application sources from the current
Landing develop inventory, rather than revalidating unrelated worktrees. Refresh
only API/Admin/Web source inventories, render all translations, export the public
corpus and copy it into API before its final source scan. Publish the new guide with the compatible API/Admin/Web release. Pin the final
reviewed Landing commit in each product contract before PR readiness. The owner
authorized development deployment followed by production promotion on 28 October.
Verify development first, then promote those exact successful artifacts without
rebuilding. Provider acceptance is verified separately from the browser regressions,
which use synthetic orders and stub Sumit; no production test charge is needed.

## Independent order lifecycle confirmations (29 October 2026)

This delivery retains the strict v1 field and adds lifecycle_v2 with its explicit
capability, exact commercial scopes, nullable recorded monetary amounts, physical
unit handoff operations and creation-time tracking policy. Paid, ready, handed
over and commercially closed remain separate facts. QR guest identities and
payments remain separate; financial shares never duplicate physical food.

Preparation and handoff policies are global fulfillment-method settings, frozen
on each new Order. They do not reinstate an iPad override or reinterpret old
history. KDS visibility, routing, role and completion scope retain the current
profile behavior. Required-station observations are recorded at an actual
new dispatch or explicit KDS completion/recall, never during a read or a profile
save. A single completed station does not imply all required work is ready.
Explicit handoff can precede Ready in an existing custom workflow; no intermediate
Ready fact is fabricated. Existing validated courier departures retain their
special route authority without manufacturing dispatch or customer receipt.

Handoff and exact-scope closure share an immutable request journal with explicit
UUID recovery. A missing response or absent lookup is not conclusive failure.
Confirmed historical results still require the current actor and table access;
clients refetch current facts before offering another action. A correction such
as Undo departure appends a causal event instead of deleting history. Commercial
closure does not collect money, complete food or release a table. Existing table
release rules and dedicated metadata/comp/void/payment writers retain their own
guards. Refunds and recorded net receipts do not silently create fresh debt.

The lifecycle, order, fulfillment, payment and guest tracking guides were reviewed
and updated in French, Hebrew and English, including removal of the obsolete
claim that method tracking cannot be disabled. Exact scoped reviews cover only
unrelated features on shared source files. The unchanged Backoffice inventory and
surfaces are retained from Landing develop, not recertified from a different
checkout. Preserve corpus equality and selected migration284 evidence. Export
the final public corpus into API after full runtime validation and before final
source inventory generation; pin an immutable documentation commit before PR
readiness. Local source snapshots or a WORKSPACE pin do not constitute publication.

Automated API, browser and widget checks are distinct from physical acceptance.
The manual recipe supplement remains entirely untested by a human. No installed
build, TestFlight availability, real payment, terminal deposit, personal PIN
repair or cash/attendance mutation is certified by these synthetic results.


## Courier execution-only itinerary (28 October 2026)

Courier mode no longer exposes Refine, route settings, address correction, stop
reordering or reoptimization. Owners and superadmins viewing a courier use the
same execution-only screen. Start, navigation, contacts, arrival and delivery
confirmation remain available. Read-only total-duration details remain visible.
Retry on a plan warning reloads saved information without optimizing the route.
An authorized dispatcher changes plans in Orders → Deliveries. Legacy courier
planning aliases return 403; delivery planning writes reject Courier memberships
even when a historical orders.manage grant remains, and reject explicit
courier_id selections. Current restaurant ownership and explicit superadmin
access remain valid for dispatcher planning. Restaurant boundaries are preserved.

Review courier, dispatch and Google verification procedures in FR/HE/EN. No
customer windows, route order, live estimates or order states are rewritten by
this release. Synthetic tests cover rejected writes and preserved delivery actions;
production verification reads controls without changing real orders. Refresh only
API, Admin and Landing evidence. Retain Web, POS and Backoffice service blocks
and surfaces exactly from Landing develop 7c60f5a31a7e4cf58b84ad4d4adcf73907f320a9;
those services are not revalidated. Export and copy the identical public corpus
before scanning API evidence, pin immutable source and documentation commits,
validate API before clients, then promote the exact development-tested artifacts
under the authorized courier correction release workflow.

## Stancer cash guarantee release (29 October 2026)

The user authorized commits, pushes, development deployment and production
promotion on 29 October 2026. API, Admin, guest Web and Landing are integrated
with their current develop bases. POS and Backoffice retain the exact source
blocks and surfaces from Landing develop cf656d64; they are not revalidated.
Existing POS cash drawer rules remain authoritative.

The separate Stancer sandbox hosted-card/3DS flow authorized 0.50 EUR with
capture=false. DELETE then an independent GET confirmed cancellation of that
same intent, amount and currency. No capture, Foody order, customer or tenant
setting was created. This proves the provider sandbox path; real bank release
timing and merchant fees remain account-specific. Guarantees remain off by
default, and deployment does not change Lovely's saved cash settings.

Source checkpoints and the final reviewed Landing documentation commit are
immutable before remote CI. Roll out migration 282/API before Admin/Web, verify
development, then promote the exact same artifacts without rebuilding. Publish
the three-language procedures with the compatible product release. No production
test payment is required or authorized merely by this deployment.


## Compact item sheet local preparation (29 October 2026)

This preparation reviews Web, Admin, Landing and the API's synchronized public
help corpus on isolated develop-based branches. Product-sheet layout changes and
Admin's Compact presentation action are documented in FR/HE/EN under
website-order-design/item-surface and guest-ordering/basket. Authored theme roles,
fonts, ratios, fit and framing remain the source of truth; only a missing photo
ratio defaults to 16:9. The isolated editor test publishes only to an in-memory
fixture. Existing public websites and production settings are never mutated.

POS and Backoffice inventory blocks/surfaces retain their exact evidence from
Landing develop 359e59e0 and are not revalidated here. Copy the exported public
corpus to API before scanning. The user authorized commits, development and production deployment on 29 October
2026. Contracts pin the reviewed immutable Landing commit before remote CI;
Landing retains its self-reference. Publish the guides with the verified Web/Admin rollout
and matching support corpus. Source and synthetic browser checks do not certify
a live order or production deployment.

## Local delivery weekday scheduling preparation (29 October 2026)

This preparation reviews API, Admin, guest Web and Landing from develop. Zone
weekdays restrict the restaurant delivery calendar; legacy zone windows supply
only weekdays for new bookings. Existing orders retain their frozen availability.
The prepared-checkout quote shares the restaurant calendar without reapplying a
production delay. Fees, minimums, tenant checks and payment authorization keep
their separate server checks. No schema or production-data migration is required.

POS and Backoffice inventory entries and surfaces retain their exact baseline
from Landing develop `359e59e030e4a686224a3ff520f1799534fb3d67`; those clients are
not revalidated here. POS retains delivery policy snapshots as an opaque map.
Export FR/HE/EN procedures and synchronize the API corpus before the source scan.
Service contracts pin the reviewed immutable Landing documentation commit for
remote CI and release. Deploy the API before compatible Admin/Web, verify development, and
publish the guides with the product. This local preparation deploys nothing.


## Capability-based cash controls correction (29 October 2026)

For a provider whose full cash-guarantee flow is supported, the Admin cash
selector offers Yes for all customers or No for everyone. Card guarantee remains
a separate opt-in as clarified by the owner. Existing trusted-only policies are
shown as a retained prior value until an explicit global choice; unrelated VAT
or tips saves do not widen cash eligibility. Unsupported providers keep their
existing controls. The UI reads the server capability, never a provider-name list.
No new provider is certified by this correction.

The shared private settings response now includes online_payment_only explicitly
for both boolean values on GET and PUT. An omitted false value previously made
Admin report an unknown policy and disabled its cash controls. The authoritative
online-only restriction and unknown-policy fail-closed behavior remain intact.
Public checkout already honors the all/disabled policies without a trust gate.
No guest Web, POS or Backoffice source is changed or recertified; retain their
exact inventory blocks and surfaces from this correction's Landing develop base.
Update and render the activation procedure in FR/HE/EN, export the identical API
corpus, verify source checkpoints, and pin immutable documentation before CI.
The existing authorization covers publishing this correction through development
and production, with the same verified immutable artifacts. No tenant cash policy
or provider configuration is changed during deployment.

The production sheet and its day counts now admit accepted scheduled cash orders
without a trust requirement. Required bank guarantees must be confirmed first;
pending, unknown and malformed snapshots cannot bypass this gate through VIP
status. The existing explicit staff override remains separate. Accepted orders
remain planned if cash is subsequently disabled. This changes no received-payment
status, debit, notification or tenant setting. The production-planning guide is
reviewed in FR/HE/EN, with exact API source evidence; other order-entry and API
procedures on the shared production source retain their scoped reviews.
The full race-validation job has a 60-minute budget because the prior cold run
exhausted 25 minutes during compilation; its test commands are unchanged.


## Ordering simulation address suggestions (31 October 2026)

The simulation delivery-address input reuses the existing scoped address search
and selection field already used by route and staff editors. The three-language
preorders simulation procedure now explains the three-character search, keyboard
or pointer selection, waiting for resolution and manual entry when suggestions
are unavailable. Receiving dates, service calendars, coverage validation, stock,
orders, payments and restaurant settings retain their existing behavior.

Only Admin application source changes. API embeds the identical reviewed public
corpus; its executable code and provider contracts are unchanged. Preserve Web,
POS, Backoffice and Landing application-source blocks and surfaces exactly from
Landing develop 295b432dc934040e6e7b9c7d06e9fb25d3071c68. The exact
[source review](reviews/ordering-simulation-address.json) records clean immutable
source checkpoints; pin this documentation commit in Admin and API before CI.
Verify the development artifacts, then promote those same artifacts under the
ongoing authorized delivery correction. Publish the matching help and support
corpus together. No real order, message or tenant configuration is changed.

## Unified transaction history correction (4 November 2026)

Transactions reads confirmed Foody records across cash, card-present Verifone and online providers. The read-only Admin destination now exists with payments.view/manage gates, date/channel/tender/search filters and per-currency gross/recorded-return figures. Stancer keeps its explicit processor label. A restaurant-owned immutable cash sale/return survives an unavailable original order: only its display allocations are hidden and flagged, without rewriting the journal or granting refund authority. Corrupt amounts, refund relationships, actor/session checks and financial mutation guards retain their checks. No bank, Deposit, credential, provider-routing or schema mutation is introduced.

Review the dedicated transactions guide in FR/HE/EN with the matching API/POS/Admin release; move the existing history sections without changing their public scope. Preserve the unrelated Web, Backoffice and Landing application-source inventory from this develop base. Refresh only API, POS and Admin source evidence, embed the identical support corpus and pin an immutable Landing commit. All browser fixtures use synthetic data and block provider requests. Production diagnosis reads only aggregate linkage metadata; no payment, cash movement or real business record is modified.


## Optional prepared products and delivery intake deadlines (4 November 2026, local)

This uncommitted preparation changes API, Admin and guest Web. It configures no
restaurant and performs no deployment, live order, payment or customer message.
Nullable prepared stock and absent zone deadlines preserve prior behavior. Public
FR/HE/EN procedures qualify compatible release availability and distinguish shelf
stock, dated validity, production deadlines, receiving weekdays and service/zone
constraints. The original Available now channel is retained and repaired for slot
scheduling and page-selected cartes; no article is automatically reconfigured.
No screenshots occur in the updated procedures. Preserve unaffected POS and
Backoffice source evidence. Export the identical support corpus after runtime
validation, refresh these source contracts and retain WORKSPACE references until
an immutable documentation commit is authorized. This is not PR or release
readiness, and production is explicitly outside the user's requested scope.

## Explicit manual-order production choice (4 November 2026)

This review refreshes Admin, API and Landing only. Web, POS and Backoffice source
blocks and surfaces retain the exact Landing develop 5119de2e evidence; those
clients are not revalidated or republished. Existing clients omit the optional
staff-only production_plan input and retain their admission rules. The shared
Order response model is unchanged, so no Flutter model or release is required.
The final Admin step requires Yes/No without a default and earlier production
banners are removed. No is persisted as server-owned metadata and excludes both
sheet rows and day counts even after scheduling/payment/automatic pinning. Yes
retains prepared-checkout and event confirmation gates. Existing authorized manual
pin/unpin actions supersede the creation decision. Public creation cannot set it.
Publish the updated three-language procedures and exact support corpus with this
release. Verify and promote the immutable API artifact before the matching Admin;
no schema migration, real financial operation or production data repair is needed.


### Authorized fulfillment delivery (4 November 2026)

The user authorized commits, branch pushes, four PRs into develop and production
promotion. The coordinated candidate preserves the manual-production choices
already integrated in develop, including their three-language procedures. Pin
the immutable reviewed Landing commit in API/Admin/Web before CI. Run complete
validations against the combined sources, merge only green PRs, verify development
and promote those exact artifacts: API first, then compatible clients and guides.
This authorization does not claim a deployment has completed or configure a real
restaurant automatically. Google-backed production checks use read-only simulation
and synthetic/public address data; no real order or payment is needed. Preserve
unaffected POS/Backoffice evidence and existing Google provider protections.


### Historical immediate-stock simulation correction (4 November 2026)

After documentation PR 178 merged, the user explicitly requested verification
of the original predefined-count plus immediate-sale channel. A failing HTTP
regression reproduced ready delivery at 11:00 but pickup at 14:30 due to four
hours of production being reapplied. The corrected shared stock exception gives
pickup 10:30, preserves insufficient-quantity and mixed-basket preparation, and
is rechecked at checkout. Ordinary article defaults and the separate dated pool
remain unchanged. The Admin result explains ready stock; no stock is reserved by
simulation. This focused follow-up documentation PR preserves the first release
guidance, updates its source evidence and provides a new immutable pin for the
still-open API/Admin/Web PRs. Production promotion waits for this correction.

Compatibility regressions also retain historical counted-stock future receiving
appointments; the new dated pool does not impose its expiry on that existing
mechanism. A ready product still cannot waive a zone intake deadline.

## Foody private billing pilot (9 November 2026)

The private offer, standalone merchant, hosted payment and usage counters are
documented in the internal sandbox procedure in FR, HE and EN. The normal public
subscription guide still describes the existing production screen. The pilot is
disabled by the API outside development, local and test, has no live credentials,
uses a distinct payment ledger and does not issue fiscal documents or send renewal
messages. Verify an annual checkout and the monthly enrollment and renewal with
Foody's approved CST contracts before relying on the provider path.

No public procedure or assistant article content changes. Copy the regenerated
public corpus, which carries the catalogue revision, into the API. The three
application contracts pin the same immutable Landing review. The combined
inventory also retains the pre-existing wallet evidence. API and Admin entries
use the deployed pilot hashes on shared paths; refresh the combined source
inventory when the wallet application sources are integrated.

### Admin navigation for the billing pilot (10 November 2026)

In development, a restaurant owner can open the published private offer from
**Settings → Account → Billing**. The sidebar waits for the existing scoped
billing endpoint to confirm the offer. Verify the link from the Admin dashboard,
including after switching to a restaurant with no private offer. The three
internal guides describe this path. This update changes only internal pilot
documentation and Admin source evidence. The published public guides and the
assistant's article content are unchanged.

## WhatsApp clipboard-phone correction (16 November 2026)

This release reviews API, Admin and Landing from develop. Phone validation
removes only whitespace and an explicit allowlist of invisible clipboard marks,
then preserves the existing validation rules. Meta and Twilio previews normalize
saved destinations without rewriting restaurant records. An invalid destination
returns the safe `whatsapp_recipient_invalid` code; the composer explains recovery
in FR/HE/EN in both Business and app modes. Other failures keep their existing
classification. No migration, real message, production data repair or provider
configuration change is required.

Synthetic regression covers the French international clipboard format, Hebrew
and Arabic direction marks, preserved significant zeros, rejected visible text,
selected-recipient failures, dispatch deduplication and customer-profile saving.
Publish the translated guides with the compatible API and Admin, API first.
Unaffected service inventories retain this checkout's develop baseline evidence;
they are not revalidated here. Export and copy the support corpus before scanning
sources. Pin the reviewed immutable Landing commit in both service contracts
before PR readiness. Validate development first, then promote those same API,
Admin and Landing artifacts under the user's production-release authorization.

### Reviewed software offers (16 November 2026, local preparation)

Reviewed Landing pricing and acquisition copy, the versioned API catalogue,
Backoffice draft loading and quote selection, and Admin onboarding, additions
and licence displays. Updated offers, billing, staff quotas and internal
catalogue/quotation procedures in FR/HE/EN. The new software seed does not
rewrite existing catalogue revisions or frozen commercial documents. The pilot
publication and checkout guards remain development/sandbox only. Web and Flutter
source inventories are preserved from the existing Landing baseline: no source
changes in those services. Shared API/translation/corpus files receive scoped
no-impact reviews for features whose procedures are unchanged. WORKSPACE pins
are local preparation only; pin the reviewed immutable Landing commit before CI.


## Forgotten personal POS code (18 November 2026)

The compatible POS exposes an explicit personal-code replacement option after
email/password and any required MFA. Device authorization completes before PIN
setup; the existing scoped API confirms the password again. The default still
uses the existing code, and no shift starts before PIN sign-in. The FR/HE/EN
first-login and staff-device guides distinguish saved codes from creation and
development data from production. Publish with the compatible POS artifact.
No password, PIN, production account or device record is copied between environments.

## Dispatch dates and correction of mistaken delivery reports (19 November 2026)

The dispatch and linked staff, order and courier procedures cover the restaurant-local default date, access to upcoming plans and explicit review of each mistaken incident before a departure reset. Publish the three languages with the compatible API and Admin. Original reports remain in the audit history.

## Browser session protection and development database roles (19 November 2026)

The first-login guide covers the one-time sign-in after the browser session update,
cookie access on Admin and the API, and sign-out on shared devices. The internal
Backoffice guide covers its browser binding and separate environment sign-in.
The development deployment runs PostgreSQL migrations as a short-lived owner
process and verifies the serving role before replacing the API container.

## Delivery address recovery and route updates (20 November 2026)

The guest, internal ordering, dispatch and courier guides cover retrying address searches, keeping the selected building number, updating one order, reusing a confirmed entrance and adding stops to a planned route. Publish the French, Hebrew and English guides with the matching API, Admin and guest website.
## Development portal sign-in verification (21 November 2026)

Reviewed the French, Hebrew and English first-login and internal Backoffice access procedures. They already cover signing in again after a session update and completing the authenticator step. The development routing change restores that documented flow. An open sign-in form checks the deployed version before submitting credentials and can reload the entry page. Restaurant membership, operator permissions, authenticator setup and recovery follow the existing procedures. The two service READMEs document how to publish and verify the development artifact.

## Owner billing navigation after a sandbox reset (22 November 2026)

The English, French and Hebrew subscription guides already direct owners to **Settings → Account → Billing** to choose a public plan and read invoices before subscribing. The sidebar now follows the same availability check as the billing page. To verify this procedure, start on **Branches** with a restaurant that has only a public catalog, open **Billing** from the account menu and navigate to **Invoices**.

## Composition manuelle des cartes Wallet (22 novembre 2026)

Les procédures publiques de fidélité et le guide interne du Studio décrivent les modèles Carnet de table et Affiche café en français, anglais et hébreu. Publier ces traductions avec l’Admin et l’API compatibles, après la migration 346. Vérifier la réouverture du brouillon, les trois rendus et la publication d’une révision de test. Contrôler le format Affiche sur un iPhone sous iOS 27 ou ultérieur et le rendu de la bannière sur Google Wallet. La photo source reste privée. La carte porte le solde, l’avantage et le QR du membre.

## Visit stamps and member engagement (24 November 2026)

Release the loyalty program and Wallet Studio guides in French, Hebrew and English with the compatible API, Admin, customer site and POS. The test flow uses one membership to scan, pay ten eligible visits and receive a reward. The Studio can sign sample stamp counts independently of member balances. A Wallet reward update and a restaurant Web Push subscription have separate delivery and consent paths. Validate messaging with synthetic subscriptions and review the export against restaurant-scoped order contacts. Use the restaurant time zone to verify the daily report and the evening review rule.

Pour combiner tampons et composition, publier les traductions avec les versions compatibles de l’API et de l’Admin. Enregistrer « Affiche café » avec quatre visites sur dix, activer les tampons, puis rouvrir le brouillon. Vérifier les deux rangées de cinq grands tampons sous le logo sur l’affiche Apple, puis en haut des visuels Apple classique et Google. Contrôler la lisibilité du titre incliné, de la vague et du QR code sur les trois formats. Comparer aussi un passage de quatre à dix visites dans deux cartes de test. L’inventaire de cette révision actualise les sources du Studio et du rendu Wallet sur leurs bases d’intégration. Les dossiers des terminaux de paiement conservent leur revue indépendante.

## Composition des combos et tailles du catalogue (24 novembre 2026)

Publier les guides FR, HE et EN avec l’API et les clients compatibles. Tester
une formule sur données synthétiques, avec deux groupes d’options qui partagent
la taille 250 g. Appliquer la reprise des configurations historiques et vérifier
que le combo et les options portent le même identifiant de taille. Renommer
la taille dans le catalogue et vérifier l’éditeur, l’aperçu et l’ajout au panier.
Vérifier que chaque choix transmet l’identifiant de son option de vente, que
la commande reprend ce choix et que les prix et stocks sont ceux de l’option.
Revoir explicitement les configurations historiques dont la taille ne peut pas
être déduite de la mesure. Tester aussi une étape sans choix et un article
manuel hors carte avec supplément. Déployer l’API et sa migration avant les
clients. Épingler la révision Landing revue avant la validation distante.

## Références du terminal associées à une vente (29 novembre 2026)

Le contrat interne de collecte décrit en français, anglais et hébreu la conservation chiffrée des références d’un paiement confirmé. La recette sur restaurant de démonstration vérifie la vente simple, le paiement d’une addition séparée et la reprise sur la même caisse. Une référence absente ou incohérente laisse le champ d’archive vide. Les opérateurs gardent le parcours de remboursement CST décrit dans le guide Transactions.

## Caisse principale et départ de la clôture (2 décembre 2026)

Les guides Matériel et Clôture de journée décrivent le choix de l’iPad dans les deux applications avec le compte propriétaire. Tester une première affectation, un changement de caisse et un refus pour un appareil d’un autre restaurant. Une session ouverte sur l’ancienne caisse se termine avant le transfert. Une clôture commune en cours utilise le parcours de reprise de clôture.

Le test FoodyPOS confirme qu’après le comptage, le premier envoi au Mini part une fois et le Portable reste dans sa file. La finalisation attend la réponse de chaque terminal et archive le Z en fermant le tiroir. Vérifier l’écran et l’impression avec les terminaux physiques lors de la recette.

## Session de caisse commune et clôture guidée (2 décembre 2026)

Déployer l’API compatible avant FoodyPOS. Le propriétaire désigne un iPad principal. La désignation demande de terminer d’abord toute ancienne session ouverte sur un autre appareil. Les droits de gestion des commandes et des paiements autorisent l’ouverture et la clôture sur la caisse principale. Un Portable enrôlé consulte la session commune pour commencer une addition.

Sur des données synthétiques, ouvrir la caisse sur l’iPad, démarrer deux additions sur le Portable avec un compte serveur, puis lancer la clôture depuis Solde en caisse. Vérifier l’envoi initial au Mini, le passage au Portable après confirmation, l’archivage du Z et l’ouverture de la prochaine session. Vérifier en français, hébreu et anglais les guides correspondants et le corpus d’assistance. Épingler la révision Landing validée avant la livraison.

## Fidélité des commandes en ligne et fiche client (14 décembre 2026)

La version locale relie la fiche de gestion des clients aux comptes identifiés
sur des commandes du restaurant. Un même contact lié à plusieurs comptes
n’expose aucun solde individuel. Le client choisit son adhésion séparément
de la création du compte. Le gain affiché après paiement et l’historique
proviennent des achats enregistrés. Les guides ne fixent ni barème ni seuil.

Les ajustements manuels utilisent le journal existant et une autorisation
de responsable avec gestion des clients et remises. La carte du membre
affiche uniquement la variation, le solde, la date et l’éventuel numéro de
commande. L’auteur et le motif interne sont réservés à l’administration.
Une commande web passée hors fidélité peut recevoir un seul crédit manuel.
Une correction ultérieure correspond à une nouvelle écriture.

Publier les cinq guides avec les versions compatibles du serveur, du site et de
l’administration. Les trois contrats référencent la révision documentaire
contrôlée. L’inventaire reprend les preuves inchangées de Backoffice, POS
et Owner de la révision 3453d21e. Les tests Wallet utilisent des données
de test et ne valident pas l’installation sur un appareil.

## 2026-12-16 · Website delivery and confirmation

Release the API before the storefront and the website editor. Publish the
matching guides and support corpus with those versions. The day-only setting
is opt-in per delivery form. It leaves pickup unchanged. The confirmation
address must be the built-in field, including for guests. The page date is
independent of the scheduled delivery or pickup date. Imported reviews replace
the draft list only and remain editable until publication.

Review covered the mobile guest form, the day and zone rules, order details,
confirmation rendering and the storefront carousel. The affected steps have no
embedded screenshots. Browser and mail tests use local fixtures. These checks
do not establish delivery to a live mailbox. Pin the resulting Landing commit
in the service contracts before release.

## Aperçus de partage du site Foody (17 décembre 2026)

Les visuels et les textes de partage des pages commerciales sont localisés
en hébreu, français et anglais. Les guides, les calculateurs et les procédures
des applications conservent leur contenu et leurs liens. Aucune traduction
de procédure à modifier. Vérifier les aperçus avec `npm run social:generate`
et `npm run test:social`, puis contrôler les balises du HTML après le build.

## 2026-12-20 — Pilote de fidélité par restaurant

Le guide du programme décrit la sélection des comptes par e-mail vérifié,
la pause, le retrait et le passage au public. Les guides du site, du suivi
et de la commande précisent la connexion nécessaire. Vérifier les trois
langues et publier le corpus avec le serveur. L’installation des versions
ne modifie ni le mode ni les soldes des restaurants.

## Suivi IA par restaurant (21 décembre 2026)

Publier les procédures de consommation IA avec les migrations 394 et 395, l’API et les
deux interfaces compatibles. L’observation démarre à l’activation, sans reprise
des anciens compteurs ni changement de l’abonnement. Vérifier avec des appels
synthétiques le mois UTC, la séparation des comptes Foody et restaurant, les
appels sans tarif connu et l’absence de données d’un autre restaurant pour un
propriétaire. Contrôler aussi le changement de fournisseur et le rapport vide.
Les services partagés de la plateforme sont réservés au Backoffice. Leurs
procédures restent internes. Aucune capture existante ne représente cette vue.

La grille de simulation reste distincte des tarifs techniques des fournisseurs.
Vérifier les essais, les modules séparés, les offres groupées et les anciennes
formules. La grille proposée reste un brouillon avant enregistrement et la
simulation reste masquée aux propriétaires avant activation. Vérifier le prix
par jeton supplémentaire, la conversion proportionnelle aux coûts mesurés,
les marges par formule et par fonction, le cumul des fractions, les appels sans
tarif connu et la lecture des anciennes grilles. Le taux de change est enregistré.
Seuls les volumes et les coûts du calculateur restent locaux.
Toute sauvegarde recalcule la simulation du mois UTC en cours.
Contrôler la sauvegarde concurrente et les données exclues du prix enregistré.

L’inventaire reprend les preuves validées des services Web, POS et Owner
inchangés. Les trois contrats consommateurs référencent la révision Landing
qui contient ces procédures.

### Foody subscription checkout · 2026-12-31

Coordinate the three translations of `account/subscription`, the internal
billing, onboarding and entitlement guides, and the API corpus with API
migration 401 and the matching Admin and Backoffice builds. The internal
`foody-billing-sandbox` identifier is stable and now covers both merchants.
The public procedure is conditional on the live badge. Review the two
separate configuration forms, consent, renewal date, paid rights and
native invoice number. Production originals stay with the issuer. Keep
test cards, early renewal simulation, QA mail and PDFs confined to CST.
The rollout requires separate authorization. Preserve the last reviewed
inventory of services outside this release.

### First live private offer and owner sign-in, 2026-12-31

Coordinate the FR, HE and EN subscription, billing and restaurant access
procedures with the first private offer API and both portals. Verify the
owner-only notice, the clean billing link and the separation of price
and purchased access using synthetic data. Preserve the public catalogue
as the default until an offer is published. No help screenshot changes
are required for these text-only procedures.
