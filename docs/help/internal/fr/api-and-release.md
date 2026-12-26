---
title: Contrats API et opérations de livraison
description: 'Équipe technique : consultez AGENTS.md, README, contrat API et workflow du service.'
apps: both
tags:
  - internal
  - platform-api
updatedAt: '2026-12-15'
featureId: platform-api
audience: internal
releaseStatus: available
---
Équipe technique : consultez AGENTS.md, README, contrat API et workflow du service.

<span id="development-snapshot-restore" />

## Vérifier la restauration d’un instantané dev

Déployez l’API et le service de restauration en dev avant le contrôle Backoffice. Utilisez une archive de test sur le schéma dev courant. GET /api/v1/admin/env-clone/refresh affiche les volumes préparés et la dernière opération. Le POST exige un superadmin dev avec la MFA, l’identifiant de l’instantané et la confirmation explicite. Vérifiez le refus d’un instantané obsolète et d’une demande simultanée. Vérifiez la conservation de la base précédente et la récupération automatique si l’API échoue après la bascule.

<span id="loyalty-wallet-customer-issuance" />

## Vérifier l’émission des cartes de fidélité personnelles

Appliquez les migrations 322 et 334 avec la livraison de l’API. Publiez un visuel Wallet enregistré pour le restaurant de test et activez son programme de fidélité. Activez l’API Wallet et le fournisseur prévu pour l’environnement. Demandez une carte avec un compte membre authentifié et répétez l’opération pour vérifier la stabilité de son identifiant. Lorsque Google est activé, vérifiez que l’API sert uniquement les images des versions publiées. Masquez le nom du restaurant, enregistrez la bannière puis publiez le visuel. Sur la carte d’un membre, vérifiez la bannière, la mention Foody près du QR et le lien dans les détails. Vérifiez l’ajout sur les appareils Apple et Google avec la configuration de chaque fournisseur. Appliquez la migration 335 avant de déployer l’éditeur de cadrage. Enregistrez une nouvelle photo dans le brouillon privé, rouvrez-la et ajustez chaque Wallet. Vérifiez la position choisie du compteur sur la carte Apple de test et comparez chaque image publiée à son aperçu.

<span id="verifone-admin-money-operations" />

## Rembourser ou annuler un paiement en ligne Verifone

La section paiement d’une commande Admin permet le remboursement lié total ou partiel et le VOID total d’un paiement en ligne Verifone unique admissible, pour un propriétaire/responsable avec payments.manage. L’état fournisseur, le montant encaissé et l’historique vérifié déterminent l’admissibilité, pas un délai fixe de 24 heures. La préparation et la remise ne sont pas annulées et aucun bouton de remboursement terminal POS n’est ajouté. Un résultat inconnu reste réservé : vérifiez-le sans renvoyer l’opération. Les avoirs et annulations Invoice4U nécessitent un contrôle distinct. Voir [la procédure de paiement en ligne](/fr/help/payments/how-payments-work#verifone-admin-refund-void).

Une vente ABS capturée encore en AUTHORISED/AUTHORIZED ou SETTLEMENT_REQUESTED n’est pas réglée : Admin affiche Montant annulable et uniquement Annuler tout le paiement, sans remboursement antérieur. Rembourser le paiement et Montant remboursable exigent un état réglé explicite ou un historique de remboursement partiel vérifié. Les états génériques APPROVED/COMPLETED, les contradictions et les preuves manquantes ne proposent aucune opération. Un changement d’état avant confirmation refuse l’action devenue obsolète ; le VOID n’est jamais remplacé automatiquement par un REFUND. Demande rejetée par Verifone signifie qu’aucune restitution n’est confirmée, pas nécessairement un refus de la banque.

Après une restitution totale vérifiée dans l’historique lié de Verifone, le bilan conserve le montant initial, affiche le montant intégral restitué et un solde restant nul, sans proposer de nouveau remboursement ni VOID. Un solde capturé remis à zéro après cette restitution n’est pas une préautorisation à libérer. Une preuve manquante ou incohérente exige toujours une vérification, sans renvoyer l’opération.

<span id="verifone-readable-hosted-theme" />

## Garder la page de paiement lisible

Un superadmin ouvre Restaurant > Payment > Verifone dans Backoffice et enregistre les réglages de paiement avant de choisir Synchronize published logo and colors. La synchronisation utilise uniquement le logo publié et la couleur de marque ou du bouton sélectionné. Le thème HPP synchronisé utilise une page claire, des panneaux blancs et du texte foncé ; les couleurs trop pâles sont assombries pour atteindre au moins 4,5:1 de contraste sur la page et les panneaux. Après installation de la version API avec cette règle de contraste, resynchronisez les restaurants déjà activés dans l’environnement autorisé ; l’ancien thème est signalé comme obsolète. Vérifiez le logo, les chiffres saisis, les labels, les erreurs et les icônes, sur mobile et en français, hébreu et anglais, sans soumettre de transaction non autorisée. Les couleurs du site et les fenêtres natives des wallets restent inchangées. Le nouveau thème propre au restaurant ne devient pas le thème par défaut de l’organisation et ne concerne que les nouveaux liens Checkout. Les liens existants et l’état financier sont conservés ; vérifiez le paiement avant toute nouvelle tentative. Aucune mise à jour groupée de production sans autorisation.

<span id="link-verifone-central-theme" />

## Rattacher un thème Checkout créé dans Verifone Central

Dans Verifone Central, ouvrez Administration > Checkout Themes et enregistrez un thème dans l’organisation et l’environnement Verifone du restaurant (CST ou production). Dans le Backoffice, ouvrez Restaurant > Payment > Verifone en tant que superadmin et enregistrez la configuration de paiement. Sous Hosted payment page appearance, saisissez le nom exact ou l’UUID dans Verifone theme name or ID, puis cliquez sur Link Verifone theme. Si plusieurs thèmes portent le même nom, saisissez l’UUID. Foody vérifie l’organisation et l’environnement et applique le thème sélectionné aux nouveaux liens Checkout. Pour modifier le thème, enregistrez vos changements dans Verifone Central et vérifiez le rendu sur un nouveau lien de test dans l’environnement autorisé. Pour utiliser le thème par défaut du compte Verifone, décochez Use the selected Checkout theme et enregistrez la configuration de paiement. Si le thème sélectionné a été supprimé dans CST, rattachez un thème disponible ou utilisez celui du compte. Pour un thème créé depuis le site du restaurant, Synchronize published logo and colors vérifie sa présence chez Verifone et le recrée si nécessaire.

<span id="weight-hold-margin" />

## Vérifier le plafond de préautorisation au poids

Le champ public expected_hold_amount_minor est vérifié contre les lignes serveur et la marge du restaurant dans la transaction de création ; un écart annule la commande avant stock/prestataire. Le serveur écrit weight_hold_amount_minor et weight_hold_buffer_percent sans faire confiance aux external_metadata invitées ; le resolver conserve ce plafond ou HoldAmount existant. Les réglages acceptent des valeurs finies de 0 à 100 ; l’omission les préserve et le défaut reste 20. Restaurant public et réglages protégés exposent cette politique sans secret. TypeScript n’invente pas de marge inconnue. Les messages FR/HE/EN héritent du thème. Aucun changement de schéma, clé prestataire ou client POS.

<span id="pos-ledger-cash-drawer-contract" />

## Vérifier les contrats des transactions et du tiroir-caisse POS

Déployez et validez les migrations et routes API liées au restaurant avant d'activer Transactions et les rapports de tiroir-caisse sur le POS. Le registre distingue chaque paiement initial de sa commande : une commande peut avoir plusieurs paiements et un paiement couvrir plusieurs commandes. L'admissibilité au remboursement repose sur l'identifiant du paiement initial sélectionné, son mode, son montant et l'état fournisseur vérifié ; ne la déduisez jamais du seul statut de commande. Un remboursement en espèces concerne uniquement un paiement initial en espèces et est enregistré dans une session de caisse ouverte avec une clé d'idempotence. Un résultat fournisseur inconnu reste en attente de rapprochement ; ne le convertissez pas silencieusement en réussite et ne relancez pas un nouveau remboursement.

<span id="verifone-cst-card-form-contract" />

## Vérifier les paiements ponctuels Verifone.js dans CST

Appliquez la migration 317 avant d’utiliser les réglages Backoffice du formulaire carte. La capacité publique et la clé de chiffrement sont liées au restaurant. Une tentative exige un accès vérifié à la commande et la configuration CST de ce restaurant. Foody enregistre le montant et une clé d’idempotence unique avant la vente. Relisez la transaction et vérifiez l’opération, le montant, la devise et la référence avant de contrôler la préparation. Si la réponse se perd, rapprochez la transaction par son identifiant ou attendez la confirmation de l’annulation technique. Vérifiez les exigences ABS de CVV et d’identité avec une carte CST Verifone, ainsi que l’émission Invoice4U si elle est configurée. L’activation en production nécessite les clés et contrats de production, la validation des exigences 3DS avec Verifone et l’évaluation des obligations SAQ A-EP décrites dans la documentation Verifone.js. Dans les versions proposant Card payment flow, testez aussi une seconde commande après avoir sélectionné Verifone Checkout. Vérifiez que Foody ouvre le lien hébergé et que le choix du second restaurant reste identique. Pour un client connecté qui choisit d’enregistrer sa carte, vérifiez une seule vente du montant total avec token_preference et le token scope du restaurant. Après vérification de la vente auprès de Verifone, le jeton réutilisable est lié au compte client et au restaurant. Rejouez la notification de test et vérifiez qu’il existe toujours un seul paiement et une seule carte enregistrée.

<span id="verifone-direct-wallet-contract" />

## Valider les wallets Verifone en intégration directe

Appliquez la migration 318 avec l’API avant d’activer les wallets. La validation marchande Apple utilise le nom d’hôte exact configuré et le point d’entrée Apple fixé par Verifone pour cet environnement. Le domaine de commande sert le fichier d’association public sous /.well-known/. Foody envoie le jeton de passerelle Google pour Verifone ou le champ paymentData d’Apple à l’API wallet Verifone. Vérifiez le montant fixe en ILS, la propriété de la commande, la politique SCA wallet et la lecture de la vente auprès de Verifone. Testez l’annulation, le refus et les confirmations différées en attendant l’issue d’un débit incertain. Les wallets concernent les commandes web à emporter ou en livraison payées immédiatement. Vérifiez une autorisation CST réelle et l’émission du reçu pour chaque contrat avant d’activer l’option correspondante en production.

<span id="contracts" />

## Maintenir les contrats API contextualisés

L’inventaire conserve routes, handlers et sources. Un fragment relatif à un groupe n’est pas une URL autonome. Validez entrées, rôles JWT et propriété restaurant ; les routes publiques de restaurant restent contextualisées. Synchronisez Go, TypeScript et Dart. Les informations client par traitement nécessitent la capability de réglages `pos_fulfillment_customer_information_supported` et `customer_information` pour l’envoi groupé. Préservez un flag omis par ID stable ; false explicite le désactive. Validez et incluez atomiquement customer_name/customer_phone/delivery_notes/delivery_apt/custom_fields dans l’empreinte d’idempotence. Les lots suivants héritent seulement de coordonnées cohérentes ; clients mixtes et additions fractionnées refusent un remplacement. La création groupée supprime les confirmations client par service sans supprimer événements cuisine/équipe ni notifications de statut indépendantes. Aucun test ne doit envoyer de notification réelle. L’entrée pos_guest_details réservée au personnel contient first_name, last_name, identifier et note, annoncée par checks/capabilities. Les valeurs bornées et normalisées sont héritées de façon cohérente sur les envois non fractionnés. La création publique retire cette entrée et les vues publiques masquent ces métadonnées. Déployez l’API avant d’activer les champs clients correspondants ; une ancienne API les laisse désactivés. La préparation reste locale jusqu’à l’approbation et la publication de la version correspondante.

Avant d’activer le nouveau formulaire, vérifiez POST /api/v1/public/contact. Pour un rappel, fournissez first_name, business_name et phone. Les clients existants peuvent envoyer un nom et une adresse e-mail valide. Les champs offer et language sont facultatifs. Les langues admises sont he, fr et en.

<span id="release" />

## Valider et promouvoir le même artefact

Utilisez une PR de fonctionnalité vers develop par dépôt, validez puis vérifiez l’artefact dev immuable. Promotion prod après autorisation humaine et vérification dev, sans reconstruction depuis main. Ne modifiez migrations appliquées ni vrais .env. Notez révisions et cibles de retour.

<span id="help" />

## Vérifier l’impact documentaire

Pour chaque comportement modifié, associez fonctions, mettez à jour FR/HE/EN et enregistrez les empreintes sources exactes. Une exception sans impact exige un motif concret relu. La CI rejette empreintes périmées, traductions absentes, nouvelles surfaces non classées et corpus IA divergent ; les métadonnées seules ne valident pas le produit.

<span id="whatsapp-media-contract" />

## Contrat des pièces jointes WhatsApp

Migration 262 et AutoMigrate ajoutent les fichiers immuables chiffrés par établissement, la sélection source/asset_id dans les références de modèles globales et de parcours, et les métadonnées de pièce jointe dans le journal. Les routes protégées /restaurants/:id/whatsapp/meta/media et /orders/:orderID/receipt.pdf appliquent restaurant, permissions et no-store. Le PDF utilise le Chrome isolé existant via CHROME_REMOTE_URL, sans nouvelle variable ni appel fiscal. La préparation ne contacte pas les endpoints d’envoi ; le transfert de média et l’envoi du modèle avec HEADER ont lieu après prise durable de la tentative. La révalidation porte sur l’appartenance, le type et l’empreinte du reçu relu ; aucune reprise d’un envoi incertain ni repli prestataire.

<span id="internal-combo-substitution-contract" />

## Faire une exception de formule sur une commande

Les exceptions internes de formule utilisent is_substitution par choix. Seuls les handlers JWT du personnel avec orders.manage dans le restaurant définissent l’autorité AllowSubstitutions non liée au JSON ; les appels publics et créations de service sans autorité sont refusés. La migration 264 ajoute le marqueur combo_substitution des lignes, faux par défaut. L’API vérifie appartenance au restaurant, article individuel actif à prix fixe, appartenance et activation du format, portions imposées, quantités et limites par format/article, puis les gardes de stock. Le remplacement porte un delta nul et aucun supplément de modificateur fixe de l’étape. La définition reste intacte ; la recomposition conserve le prix de base historique et s’annule entièrement en cas d’échec. Les brouillons, l’édition et les textes FR/HE/EN Admin conservent le marqueur. Les contrats de réponse Web et Dart acceptent cet ajout sans contrôle d’exception client ou POS. Déployer API et migration avant Admin ; publier l’aide et le corpus intégré sur la même révision revue.

<span id="counter-terminal-payment-before-kitchen" />

## Attendre le paiement au comptoir avant la cuisine

L’encaissement par terminal au comptoir conserve une commande du restaurant avec payment_status=pending pour obtenir le montant canonique et une référence stable. Sa création retient le cycle cuisine, bloque l’envoi avant paiement et exclut les paiements en attente de la vue POS en direct. Seul l’accord du terminal permet l’enregistrement par le contrat staff existant ; le client envoie ensuite la commande payée en cuisine. Refus et annulations réutilisent la même commande/référence. Conservez le rapprochement des accords ; ne rejouez jamais un débit incertain. Déployez l’API correspondante avant le client POS. Les paiements hébergés, autorisations par restaurant et services à table volontairement envoyés avant paiement restent inchangés.

<span id="mobile-help-corpus" />

## Synchroniser le corpus du parcours mobile

Le suivi du correctif de clavier natif doit publier les procédures de saisie compacte et intégrer leur corpus FR/HE/EN correspondant. Vérifier la même révision via support/status en développement puis en production ; aucun changement de logique de commande ou de paiement côté API.

<span id="google-street-refinement" />

## Résoudre les suggestions de rue Google

Une suggestion Google numérotée qui se résout en rue peut servir de preuve postale après rapprochement de la rue et de la ville. Conserver le numéro sélectionné et vérifier la zone à chaque commande. Un segment de rue ne fournit aucune position d’entrée. En cas d’indisponibilité de Places ou de liste vide, une recherche numérotée peut proposer des bâtiments avec rue, numéro, ville et pays concordants issus du géocodage Google. Une sélection reste liée au restaurant et au texte par sa signature.

[Consulter la procédure sur téléphone](/fr/help/guest/online-ordering#mobile-fulfillment).

<span id="customer-social-sign-in" />

## Activer Facebook et Apple pour les clients

Déployer la migration 266 et l’API avant le Web. Configurer ensemble CUSTOMER_FACEBOOK_APP_ID, CUSTOMER_FACEBOOK_APP_SECRET et CUSTOMER_FACEBOOK_API_VERSION avec une version encore prise en charge par cette application Meta. Apple requiert CUSTOMER_APPLE_CLIENT_ID (Services ID), TEAM_ID, KEY_ID, PRIVATE_KEY et REDIRECT_URI sous le préfixe CUSTOMER_APPLE_. Enregistrer les domaines et l’URL HTTPS de retour exacte dans Apple Developer ; localhost/IP ne sont pas acceptés. Les identifiants de notifications Apple et de WhatsApp ne sont pas réutilisés automatiquement. GET /public/auth/providers expose seulement les réglages SDK publics des méthodes complètes ; une configuration partielle arrête le démarrage, une configuration vide désactive la méthode. Le SDK Facebook fournit un jeton utilisateur vérifié via app_id, type, validité, expiration et sujet Meta. Apple échange un code à usage unique et vérifie signature, émetteur, audience, expiration et nonce. Le BFF lie la demande au navigateur par un cookie HttpOnly temporaire, consomme cet état et conserve la session finale en HttpOnly. Aucun jeton fournisseur ni secret n’est écrit dans les logs ou le stockage du navigateur. Le sujet fournisseur reste la clé stable ; un contact Facebook ne lie jamais un compte par e-mail. Tester annulation, refus, rejouement, domaines, adresse Apple masquée et reprise du brouillon avec des comptes de test autorisés avant activation réelle. Les vérifications locales simulées ne prouvent pas la configuration externe.

<span id="carte-publication-stock-contract" />

## Transactions de publication de carte et de stock de vente

La migration API 267 ajoute les brouillons privés par carte/série, les versions publiées et les séries, compteurs et événements de stock de vente. Les lectures et l’historique nécessitent menu.view sur le restaurant ; les changements nécessitent menu.edit. La publication vérifie dans une transaction les révisions du brouillon, de sa source et du stock, préserve les engagements de commande et refuse les références hors restaurant. Déployez l’API avant Admin. Conservez les anciens compteurs pour les anciennes commandes ; la première activation de série reprend explicitement le disponible actuel. Vérifiez réservations concurrentes, libérations, isolation des séries futures et rollback en développement avant promotion. La lecture des cartes du personnel via GET /api/v1/menu/ accepte serie_date au format AAAA-MM-JJ. Utilisez un jour de remise proposé par la configuration des séries du personnel et vérifiez que la réponse reprend cette date. L’API retrouve le premier jour de sa série pour lire sa publication et son stock. Déployez cette API avant le catalogue Admin.

<span id="pos-display-group-hierarchy" />

## Vérifier les grilles POS imbriquées

Déployez l’API avant les clients Admin et POS mis à jour. Utilisez une carte de test publiée avec un groupe parent, un sous-groupe et un article direct. Vérifiez parent_id dans la carte renvoyée pour le canal. Une disposition de caisse automatique est construite à partir de cette carte. Enregistrez une tuile de groupe dans group_tiles pour la même carte et rechargez la grille. Vérifiez le rejet des liens cycliques et des références à une autre carte, puis le parcours de commande Web et la flèche de retour en caisse avant la promotion.

<span id="stock-history-only-corpus" />

## Synchroniser la procédure du journal des stocks

Synchroniser internal/support/corpus.json avec le corpus public exporté pour la page Historique des stocks en lecture seule. Les endpoints paginés existants et leur autorisation menu.view ne changent pas. L’aide explique les filtres combinés, le lien produit et la préparation depuis le brouillon de carte ; elle ne propose plus de corrections immédiates dans menu/stock. Vérifier la même révision dans le statut public du support et les guides FR/HE/EN après déploiement, sans appel IA payant.

<span id="library-restock" />

## Sauvegarder les stocks hors série

POST /api/v1/menu/items/:id/sales-stock/restock accepte désormais les stocks restants des restaurants sans séries, avec menu.edit et le restaurant actif. expected_revision correspond à item.stock_revision ; tous les compteurs par taille, leur validation et leur journal sont atomiques sous le verrou des commandes. Les restaurants par séries gardent leurs compteurs par série. Les tailles étrangères, quantités invalides et révisions périmées sont rejetées sans changement partiel. Déployer cette API avant l’interface Articles. Aucun changement de schéma ou de variable d’environnement.

<span id="staff-activation-pos-code" />

## Code caisse à l’activation du personnel

validate-invite renvoie pos_pin_required selon les permissions actuelles de l’affectation au restaurant (orders.manage ou payments.manage), sans se fonder sur le rôle global ou son ancien libellé. setup-account revérifie indépendamment le périmètre, le rôle et l’obligation du code. Un PIN envoyé par un ancien client pour un membre sans droits caisse est ignoré sans écriture. Mot de passe, PIN éventuel, consommation du lien unique et génération du JWT sont atomiques ; un échec préserve l’invitation et les identifiants existants. Les liens utilisés, expirés, anciens et ambigus ou révoqués restent bloqués par des codes d’erreur autorisés ; les erreurs de persistance inattendues n’exposent ni SQL ni jeton. Aucune migration ni variable d’environnement. Déployer l’API avant l’Admin ; un lien e-mail encore inutilisé ne nécessite aucune réparation de données ni renvoi.

Une invitation valide renvoie la langue actuelle du restaurant dans restaurant.default_locale. Les nouveaux liens portent aussi le paramètre lang pour afficher la page avant validation. La langue choisie sur l’écran d’activation s’applique à l’invitation en cours. Les messages aux employés, propriétaires et responsables d’établissement reprennent la langue du restaurant concerné et incluent une version HTML et une version texte.

<span id="modifier-position-contract" />

## Contrat des modificateurs conditionnels

La migration 274 ajoute selection_config au lien article/groupe et selection_index aux instantanés de modificateurs. Déployer l’API et le schéma avant les clients compatibles. Les anciennes associations sans configuration conservent leur comportement. Les règles utilisent des identifiants vérifiés dans le restaurant et l’article ; une source modificateur est indépendante et à choix unique. Les positions répétées vont de 1 à 12 et exigent exactement une sélection. Le serveur recalcule les prix, rejette doublons, indices inexistants et choix masqués, et préfixe les noms enregistrés pour la cuisine. Les caches et payloads TypeScript/Dart conservent identifiant catalogue et position. La duplication inter-restaurants remappe les références. Les changements d’API, de traduction et de modèles n’altèrent pas les intégrations de paiement, Google ou livraison existantes. La documentation reste locale tant que le commit Landing revu n’a pas été autorisé puis épinglé ; ne pas publier les procédures avant les clients.

<span id="descriptive-variant-contract" />

## Contrat des dimensions de variante

Les groupes d’options portent un rôle propre à l’article : price conserve la variante tarifée absolue, identity conserve les dimensions descriptives sans effet sur le prix. selection_config conditionne leurs positions à un format tarifé indépendant. La commande transmet option_selections séparément de selected_variant_id et de modifiers ; les positions et les libellés sont figés, et les précisions client restent privées. Déployer la migration 275 et l’API avant les interfaces compatibles. Le contrôle du prix, de la propriété du restaurant et de chaque choix est effectué par le serveur. Les groupes historiques gardent leur comportement tant qu’ils ne sont pas reconfigurés.

<span id="unified-whatsapp-order-composer" />

## Vérifier le panneau WhatsApp unifié

Le panneau Admin commun aux commandes unitaires et à la sélection de la page utilise les aperçus et envois existants, sans nouvelle route de dispatch, migration, texte libre API ou modification des déclencheurs. Les brouillons de l’application restent locaux et exigent une confirmation avant abandon. Les statuts incertains conservent l’identifiant de tentative, y compris en changeant de type de message. GET /restaurants/:id/message-templates autorise settings.view ou orders.manage avec EnforceRestaurantAccess ; PUT et DELETE conservent settings.edit. La modification des permissions ne donne aucun accès aux credentials. Les traductions FR/HE/EN et les procédures commande/WhatsApp couvrent les nouveaux contrôles. Vérifier les réponses perdues, la file partiellement éligible, le changement de commande avant dispatch et le mobile RTL avec les fixtures synthétiques ; ne pas envoyer de messages réels pour valider l’interface. Le pin WORKSPACE est réservé à la revue locale : avant CI/publication, remplacer par le commit Landing immuable autorisé et déployer l’API avant l’Admin correspondant.

<span id="meta-template-image-proxy" />

## Image de modèle WhatsApp Meta

GET /api/v1/restaurants/:id/whatsapp/meta/templates/:templateId/image lit une image de modèle Utility approuvé appartenant au compte Meta de l’établissement. JWT, accès à l’établissement et permissions de lecture des réglages ou des commandes sont exigés. La réponse est privée, sans cache, avec type JPEG/PNG vérifié et limite de 5 Mo. Les URL Meta signées et les identifiants d’accès ne sont pas retournés. Les aperçus et envois incluent l’image Meta automatiquement en l’absence de fichier explicitement choisi ; une modification de son contenu invalide la confirmation manuelle précédente. Une récupération impossible produit une erreur sans envoi de texte seul.

<span id="weekly-series-rollover" />

## Vérifier la série courante sans commande

Le filtre Séries charge les lots du restaurant et transmet leur référence aux commandes et aux rapports. Chaque lot conserve sa clé d’origine, ses jours et ses fenêtres locales. Une exception met à jour le calendrier à venir. Une commande existante garde son jour promis jusqu’à un report explicite. Les historiques sans rattachement prouvé restent accessibles par date de remise. Pour les dates civiles, utilisez l’intervalle allant du début local du premier jour au début local du lendemain du dernier jour, borne supérieure exclue.

<span id="manual-weekly-ordering" />

## Piloter manuellement les commandes hebdomadaires

La migration 277 ajoute restaurant_settings.batch_ordering_mode (calendar par défaut, ou manual). Les réglages GET/PUT limités au restaurant exposent ce champ ; une valeur invalide échoue avant persistance. L’aperçu des lots accepte ce mode. Les configurations publiques/personnel exposent ordering_mode ; le mode manuel renvoie des dates d’ouverture/clôture vides et utilise la série opérationnelle courante pour les livraisons et références des cartes tournantes. Seuls les horaires automatiques de prise des commandes (hebdomadaires et retrait/livraison) sont ignorés. orders_paused, rush mode, services actifs, appartenance au restaurant, accès de test, préparation, stock, paiement et validation de livraison restent applicables. Le passage en manuel supprime la reprise programmée en conservant la pause effective. Aucune commande existante n’est modifiée. Déployer la migration API 277 avant Admin/Web/POS et vérifier les artefacts en développement avant promotion.

<span id="series-stock-mode-conversion" />

## Convertir les réservations d’une série en cours

Les routes de stock de série existantes acceptent le passage entre count, measure et per_variant avec expected_revision. Le restock reçoit une quantité restante ; Configure ajoute les engagements recalculés, tandis que la préparation de carte conserve une quantité initiale incluant les engagements. L’opération scoped menu.edit verrouille le stock de l’article et les commandes/lignes concernées, convertit leurs reserved_stock et les compteurs, puis écrit le journal dans la même transaction. Les snapshots commerciaux, ingrédients, statuts et autres séries restent inchangés. Les réservations libérées sont converties sans être engagées de nouveau ; les produits préparés restent consommés. Une incohérence ou une taille historique non résolue renvoie 422 stock_conversion_unavailable et annule toute la transaction. Un verrou concurrent ou une révision périmée renvoie 409 ; relire explicitement et réessayer. Déployer cette API avant l’Admin qui propose les changements sur une série engagée. Aucune migration ou variable d’environnement supplémentaire.

<span id="immediate-product-rule-confirmation" />

## Confirmer la règle avec le stock

Les routes staff POST /api/v1/menu/items/:id/sales-stock/availability et POST /api/v1/menu/items/:id/sales-stock/restock acceptent availability_rule_id en option. Une valeur positive doit désigner une règle active du restaurant authentifié ; zéro rétablit l’héritage et un champ absent conserve l’affectation. La première route accepte une règle seule sans override : aucun compteur, engagement, état forcé ou autre champ du produit n’est réécrit. Avec override ou un ajustement de stock, l’ensemble est validé dans une transaction sous le verrou des réservations. Un conflit de révision, une règle étrangère ou supprimée ou une erreur de persistance annule toute la demande. Les routes conservent menu.edit et le contexte restaurant ; aucun nouveau droit, route ou migration. Déployer cette API avant l’Admin qui enregistre la règle dès Appliquer. Une réponse confirmée suivie d’un échec de lecture se récupère par un rechargement, jamais en rejouant le stock. Les champs absents préservent les clients existants.

<span id="explicit-recipe-stock-source" />

## Source explicite du stock et réservations

La migration 279 ajoute stock_from_recipe à menu_items et item_stock_series, false par défaut : les configurations existantes gardent leur logique. POST /api/v1/menu/items/:id/sales-stock/restock avec stock_source=recipe, mode vide, unité vide, quantité null et expected_revision sélectionne réellement la recette. Le champ optionnel availability_rule_id peut être confirmé dans la même transaction sous verrou stock/commandes. Un conflit, une règle étrangère/supprimée ou une erreur annule tout. Les compteurs manuels dormants et les snapshots des commandes sont conservés ; les nouveaux calculs et réservations ignorent leur limite. Revenir à un mode manuel réactive les compteurs et adopte les nouvelles commandes sans perdre leurs prélèvements d’ingrédients/préparations. Les conversions de série existantes restent révisées et atomiques. Une conversion de compteur global non prouvable depuis des prélèvements historiques échoue avec stock_conversion_unavailable, sans les réinterpréter. La vente de stock déjà préparé doit être désactivée avant de sélectionner la recette. Les réponses publiques normalisent les champs manuels inactifs ; le staff reçoit stored_mode/stored_unit et recipe_configured pour l’éditeur. Les autres clients ignorent les champs ajoutés et conservent leurs contrats. Aucun changement de droits ni d’environnement. Déployer API avant Admin puis promouvoir les mêmes artefacts vérifiés en développement. GET /api/v1/availability/items/:id/preview accepte serie_date en option pour expliquer la série affichée ; une date invalide renvoie 400. Le détail et le statut utilisent la même source active et les mêmes compteurs, sans mutation.

<span id="order-lifecycle-scoped-contract" />

## Contrat borné de progression et de reprise

La projection lifecycle schema_version 1 conserve quatre axes indépendants, un scope explicite et ses identités. Une lecture publique contient seulement l’Order demandé. Les vues addition/session sont de vrais agrégats, pas la copie d’un lot représentatif. Absent sur un ancien serveur permet le mode historique explicite ; présent invalide ou indisponible exige inconnu/réessayer sans repli financier. pending signifie paiement attendu et ne prouve pas un attempt actif ; il conserve l’éligibilité existante. Une autorisation bancaire, un claim réellement actif ou un journal au résultat incertain conserve ses protections et son parcours de résolution. Les faits de préparation payée ne rouvrent ni paiement ni table. Les brouillons restent dans le stockage sécurisé par compte, restaurant, serveur et installation. Déployer la migration additive 280_check_submission_recovery_scope.sql avant les clients ; conserver la référence et les articles pour une reprise idempotente explicite, jamais un renvoi automatique après redémarrage. Une fusion financière exige de consulter l’ensemble de l’addition canonique avant de lancer ses plats.

L’admission d’une nouvelle occupation sans session canonique utilise start_if_free:true uniquement après la capacité booléenne table_service_start_if_free. La vérification et l’ouverture sont atomiques : si une occupation apparaît après le choix des couverts, la réponse 409 details.code=table_service_changed ne modifie pas les couverts ni la session existants. Une vérification indisponible retourne 503 table_service_unavailable ; une table inconnue reste 404. Le POS conserve son brouillon, restaure sa sélection antérieure et revient à la revue du plan ; il ne force pas l’ancien contexte. Sans capacité sur une ancienne API, la nouvelle admission protégée reste indisponible. Le contrat historique sans ce flag ou avec false conserve son comportement ; ce n’est pas une protection nouvelle appliquée rétroactivement aux anciens clients. Déployer l’API avant le POS compatible.

<span id="personal-shift-end-preflight" />

## Vérifier la période personnelle avant déconnexion

Déployer l’API avant le POS. GET /restaurants/:id/shifts/end-preflight est une lecture personnelle liée au JWT et au restaurant : DTO direct schema_version:1, state ready/report_required/no_active_shift. shift_id est un entier positif requis pour ready/report_required et doit être absent pour no_active_shift. Aucune donnée de contact, montant ou autorisation d’appareil n’est exposée. La référence historique peut être expirée/révoquée/sans liaison matérielle si elle existe dans le restaurant ; cela ne rétablit aucun accès caisse. Référence numérique manquante/étrangère : 409 shift_pos_reference_invalid ; erreur ou ambiguïté : 503 shift_end_preflight_unavailable. Une période non-POS avec référence nil conserve sa fin légitime.

Le nouveau client confirme ready puis POST end avec expected_shift_id ; absence du champ conserve le contrat historique. La mutation reverrouille et revérifie la période et sa caisse : remplacement/disparition donne 409 shift_changed, caisse ouverte 409 cash_drawer_open, résultat de stockage non confirmé de la nouvelle voie 503 shift_end_unavailable. Les erreurs héritées ne renvoient aucun détail SQL. no_active_shift exige une confirmation distincte, un nouveau GET personnel et la même connexion avant verrouillage local, sans POST end. Le journal espèces local du restaurant/serveur reste prioritaire ; une fin incertaine conserve sa vérification dédiée GET current avant toute nouvelle intention. Les journaux Verifone restent séparés. Route absente, version/forme/état inconnus ou erreur bloquent sans repli financier. Aucun changement de migration, d’enrôlement ou de liaison caisse ; aucun résultat préliminaire ne remplace les protections de mutation.

<span id="prepared-sumit-checkout-integration" />

## Intégration du panier préparé Sumit

La préparation locale des commandes internes Sumit ajoute capacité, panier GET/POST et devis de livraison sous /api/v1/public, avec restaurant explicite et jeton privé de reçu. La création exige orders.manage ; la saisie hébergée dans Admin exige aussi payments.manage. Le fournisseur actif et les identifiants Sumit configurés sont revérifiés avant ouverture. Le devis destinataire utilise zone résolue au serveur, frais, minimum et date conservée ; le paiement compare expected_total_minor à un nouveau total serveur. Une réservation durable lie coordonnées et URL fournisseur. Une création incertaine reste bloquée ; l’expiration utilise l’annulation avec libération du stock. Déployez l’API compatible avant Admin/Web et publiez les guides coordonnés. Voir le parcours Sumit.

<span id="prepared-order-existing-cart" />

## Panier préparé et présentation du restaurant

Un lien privé de commande préparée Sumit rejoint le panier habituel du restaurant, puis son formulaire de paiement avec les couleurs, polices et champs publiés. Le panier personnel du navigateur reste conservé ; les articles, prix et date préparés sont figés. Les coordonnées et réponses demandées concernent cette commande, sans chargement d’un compte ou d’une carte enregistrée. Les réponses personnalisées sont liées lors de la première ouverture du paiement. Les frais de livraison sont recalculés puis vérifiés avant paiement. Voir la [procédure Sumit](/fr/help/orders/internal-sumit-checkout).

<span id="delivery-weekday-contract" />

## Calendriers de livraison par jours

 Le calendrier de zone accepte days (jours 0–6 uniques, au moins un) ou le format historique windows, sans mélange des deux. Les nouveaux créneaux utilisent les horaires et réglages du restaurant, filtrés par les jours de zone. Les windows historiques fournissent uniquement leurs jours pour les nouvelles réservations. Le serveur vérifie à nouveau le calendrier, les articles et leur restaurant à la création ; les affectations existantes utilisent la disponibilité figée de la commande. Le devis d’un panier préparé recontrôle jours et créneaux sans nouveau délai de production ; frais, minimum et autorisation restent contrôlés séparément. Aucun changement de schéma ni migration de données n’est requis. Déployez l’API avant les clients compatibles et publiez l’aide avec le produit après vérification en développement. Cette préparation locale ne confirme aucun déploiement.

<span id="option-choice-requirement" />

## Contrat des choix de variante facultatifs

selection_config.required est un booléen facultatif propre au lien article/groupe descriptif. Absent ou null, il conserve un choix obligatoire par position ; false autorise les positions vides sans fabriquer de sélection. Les choix fournis restent soumis à la propriété restaurant/article/groupe, à l’activité, aux positions visibles, à l’unicité et aux précisions requises. Les groupes tarifés et modificateurs ne peuvent pas utiliser ce champ pour contourner leurs règles. Le JSON existant est conservé sans migration. Validez API, web, POS et Admin ensemble ; déployez l’API puis les consommateurs compatibles avant d’exposer le réglage Admin. Conservez les catalogues existants et publiez les trois traductions avec la version.

<span id="order-lifecycle-v2-contract" />

## Contrat additif des confirmations de commande

Le champ lifecycle v1 est conservé. La capacité order_lifecycle_v2 annonce lifecycle_v2 : lecture explicite par portée, montants nullable avec devise/exposant et politiques figées. Les opérations de remise et clôture revalident acteur, restaurant, affectation, révision et unités sous verrous et enregistrent le même request_id atomiquement. GET operation confirme le journal original ; une absence reste non confirmée et ne justifie pas un nouvel identifiant. Les réponses publiques contiennent seulement la propre commande, sans portées parentes, unités privées ou actions staff. Les journaux de paiement existants restent seuls compétents pour l’argent.

<span id="end-of-day-protocol" />

## Publier le contrat EOD avant le POS

Le contrat end-of-day v1 et la migration additive 285 introduisent begin, current, lecture par ID, terminal-result et finalize sous /orders/end-of-day. Les écritures conservent leurs UUID et vérifient restaurant, acteur, autorisation physique et installation. La capacité end_of_day est une déclaration de support, sans permission de paiement. La transaction serveur réserve le comptage et les identités de terminal ; elle ne contacte aucun prestataire. Dispatched précède l’appel natif et un résultat inconnu ne redevient pas une autorisation de transmettre. Une confirmation durable peut être réenregistrée avec la même identité. Finalize crée le rapport opérationnel immuable et ferme la caisse réservée atomiquement, sans pointage ni clôture commerciale. Publier l’API avant le POS, valider en développement puis promouvoir les mêmes artefacts. Les callbacks Ashrait actuels ne justifient aucun total, numéro de lot ni certificat fiscal inventé. Conserver les anciens journaux et les vérifications de droits et de provenance. Voir docs/contracts/end-of-day-v1.json et le guide public payments/end-of-day.

<span id="cash-counter-inventory-assignment" />

## Affectation de caisse principale depuis Matériel

La liste des appareils retourne cash_counter_role pour l’iPad principal et les iPad éligibles inscrits à FoodyPOS. Le propriétaire du restaurant peut utiliser PUT /api/v1/restaurants/:id/devices/:deviceId/cash-counter. Répéter l’affectation au même iPad retourne 204. Le transfert est verrouillé avec les clôtures et refuse une clôture ouverte ou une session d’espèces ouverte sur l’ancienne caisse. La reprise de clôture conserve la responsabilité du tiroir d’origine et ses preuves. Vérifier les restrictions par restaurant et par rôle.

<span id="end-of-day-shva-counts" />

## Vérifier les compteurs SHVA dans le Z

Déployez l’API qui annonce end_of_day_ashrait_counts, puis relancez le POS compatible. Après un dépôt Ashrait CST confirmé, comparez les nombres de débits et de crédits avec le rapport du terminal. Finalisez et rouvrez le Z dans Historique de caisse. Il conserve les deux compteurs, y compris un zéro transmis. Un Z antérieur conserve les données enregistrées lors de sa clôture. Pour vérifier la copie papier, utilisez Réimprimer le rapport SHVA sur le POS d’origine et comparez la référence et les totaux.

<span id="ordering-simulation-clock" />

## Évaluer un panier avec une heure simulée privée

Les endpoints authentifiés GET/POST /api/v1/delivery/ordering-simulation partagent les résolveurs de couverture et de calendrier existants. GET retourne le fuseau effectif du restaurant et l’instant serveur sans cache ; POST reçoit une minute locale ordered_at et le panier actuel. Les accès aux réglages, au menu et à la gestion des commandes sont requis dans le périmètre du restaurant ; appartenance des articles, limites de requête/quantités et activation du service sont vérifiées. Les minutes inexistantes ou répétées au changement d’heure sont refusées. Les requêtes publiques de livraison/calendrier et les commandes réelles n’acceptent jamais cette heure forcée. Les règles et le stock prêt actuels servent d’hypothèses sans reconstituer l’historique ; le test ne crée aucune commande, réservation de stock, opération de paiement ou notification.

<span id="scheduled-acceptance-capability" />

## Compatibilité de l’acceptation programmée

Le descripteur lifecycle_v2.actions autorise accept pour scheduled comme pour pending_review, avec orders.manage et sans settlement held. Les blocages de checkout préparé restent appliqués ensuite. Aucun nouveau writer : POST /orders/:id/accept appelle toujours AcceptOrderWithWorkflow et setStatus, qui gardent les contrôles, notifications et raccourcis propres au restaurant. Aucun envoi automatique avant date n’est ajouté ; seule une action explicite peut avancer la commande. Date, créneau et paiement restent inchangés. Déployer l’API corrigée en développement et vérifier les workflows séparé et guidé avant toute promotion approuvée. Aucun changement de schéma ou de client n’est requis pour les clients qui suivent déjà les capacités. La documentation de cette correction doit être publiée avec sa version API. Pour scheduled uniquement, payment_status=pending garde accept non autorisé ; pending_review conserve son comportement existant.

<span id="pos-terminal-collection-contract" />

## Réserver l’encaissement physique avant l’envoi natif

Sur iPad, choisissez Carte sur la commande ou l’addition financière existante, vérifiez la fenêtre du terminal de paiement puis confirmez explicitement Mini ou Portable. Le terminal configuré par défaut est présélectionné ; aucun autre appareil connecté ne le remplace automatiquement. Annuler n’envoie aucun paiement. Sur un Victa Portable exécutant FoodyPOS, ouvrez cette même commande ou addition enregistrée et utilisez son lecteur intégré. Ne recréez pas la vente. Une réservation serveur protège le terminal physique et les commandes sélectionnées pendant l’encaissement. Un autre appareil ou moyen de paiement doit attendre. Les commandes QR conservent leurs identifiants et paiements séparés.

Si le résultat est inconnu, conservez le POS et le terminal d’origine puis reprenez l’opération existante. Ni le temps écoulé ni un redémarrage n’autorisent un nouveau débit. Un refus ou une annulation définitive permet un nouvel essai revu. Une approbation confirmée doit être enregistrée avec sa réservation d’origine avant libération. Ce changement concerne le choix de destination, sans modifier les réglages d’impression existants ; validez le matériel, le contrôle distant du Portable et l’impression intégrée avec Verifone.

Lorsque la capacité terminal_refund_evidence est active, la caisse enregistrée peut joindre les références du terminal à la confirmation du paiement. L’API vérifie la vente, le montant, le terminal et l’installation, puis chiffre les références concordantes. Une nouvelle tentative conserve la première archive. Les décisions de remboursement suivent la procédure CST du restaurant.

Après une fusion interne des fiches iPad, l’installation scellée doit correspondre à l’unique iPad actif enrôlé et l’ancienne fiche doit porter la preuve de fusion. La déclaration du terminal d’origine et le reçu archivé doivent toujours correspondre. Le montant restant dans Transactions provient des crédits confirmés sur l’encaissement d’origine, indépendamment de la connexion ou des tentatives en cours.

<span id="scoped-end-of-day-report-history" />

## Lire les références des rapports POS finalisés

GET /orders/end-of-day/history exige payments.manage et une installation POS enrôlée courante. Il retourne au plus vingt références de rapports finalisés et leurs périodes figées pour ce POS, des plus récents aux plus anciens. GET /orders/end-of-day/:id lit le rapport exact dans ce périmètre. Ces lectures ne libèrent aucune clôture active et ne transmettent aucune opération terminal. La capacité end_of_day_history protège la compatibilité. Les nouveaux instantanés carte conservent une devise seulement avec les preuves concordantes de la vente originale ; les rapports archivés ne sont pas réécrits avec la devise actuelle du restaurant.

GET /orders/end-of-day/preview lit la période et les encaissements carte attribuables du POS sans réservation. end_of_day_preview annonce cette capacité. L’historique commun retourne kind=cash ou end_of_day, exclut les doublons de tiroirs inclus dans un Z et reste limité au POS authentifié.

<span id="manual-production-plan-choice" />

## Choix staff du plan de production

POST /api/v1/orders accepte le booléen staff facultatif production_plan. Son absence conserve les règles antérieures. False exclut la commande du tableau de production et du comptage des jours, y compris après paiement, programmation ou changement automatique de force_production. True ajoute une commande manuelle sans paiement hébergé ; un lien préparé ordinaire attend encore un paiement collecté et un événement conserve ses conditions de confirmation. Le serveur possède external_metadata.production_plan et refuse son injection directe. La création publique efface le champ et un appel de service invité ne peut pas le fournir. Les actions staff explicites d’ajout/retrait manuel remplacent le choix initial et rétablissent les règles existantes d’ajout manuel/automatique. Aucun modèle de réponse partagé ni migration ne change ; les anciens clients POS et invités peuvent omettre ce champ optionnel.

<span id="device-receipt-contract" />

## Déployer la demande de reçu par appareil

Préparation locale : appliquer la migration 289 et déployer l’API compatible avant le POS. La capacité receipt-capabilities annonce device_receipts_version=1 ; les clients mis à jour transmettent receipt_on_request=true aux règlements ordinaires simples ou groupés. Le paiement est enregistré avec ses journaux existants, sans reçu automatique supplémentaire. Le POST staff /restaurants/:id/printing/spooler/receipts exige orders.manage et un contexte restaurant identique. Il lie request_id, spooler_id, order_ids payés, printer_ids affectés et locale à une demande immuable ; une reprise exacte retourne les travaux initiaux et une intention différente renvoie 409. La preuve d’appartenance du terminal intégré reste exigée. Le GET de statut est en lecture seule et n’envoie aucun document. Les anciens clients et les partages financiers conservent leurs contrats ; la cuisine reste séparée. Les tests synthétiques ne certifient pas l’installation physique ni une livraison en production. Valider en développement avant promotion approuvée du même artefact.

La capacité transaction_receipts signale la prise en charge des reçus de l’historique. L’API authentifie le restaurant et les droits sur les paiements avant de fournir l’image PNG. Pour le papier, la caisse envoie la transaction sélectionnée et un identifiant de demande stable pour toutes ses destinations. La reprise renvoie les travaux déjà créés.

<span id="terminal-fleet-declarations" />

## Déclarations du parc de terminaux

Dans **Payments & devices → Terminal fleet**, recherchez le terminal par restaurant, nom ou numéro de série. Ouvrez **Terminal settings**, saisissez dans **SHVA terminal number** les dix chiffres fournis par Verifone, zéros initiaux compris, puis cliquez sur **Save**. FoodyPOS utilise ce numéro à sa prochaine connexion. Si l’ancien numéro est encore affiché, rouvrez FoodyPOS sur l’iPad associé. Renseignez le champ de connexion Ashrait uniquement si Verifone a fourni un identifiant distinct. Le journal conserve la modification. Pour ajouter un Mini, choisissez **Register a Mini** et renseignez son restaurant, son nom et son numéro de série. Cochez **Show forgotten terminals** pour retrouver une fiche archivée.

L’inventaire réservé au personnel peut inclure un composant payment_terminal avec une clé physical_key dérivée du numéro de série du parc. Les versions POS compatibles l’utilisent pour rapprocher un profil réseau vérifié de la fiche du même appareil. L’inventaire renvoie uniquement la clé dérivée pour cette opération.

FoodyPOS affiche les identifiants et les règles de paiement en plusieurs fois en lecture seule. Dans **Terminal fleet → Terminal settings → Installment payments**, cochez **Offer installments on this terminal**, saisissez le minimum et le maximum de la vente en ILS et, si nécessaire, le nombre maximal d’échéances autorisé à la caisse (2 à 999). Laissez ce nombre vide pour choisir les échéances sur le terminal. Cliquez sur **Save**. Pour désactiver l’offre, décochez la case et enregistrez. La caisse lit ces règles lors de la prochaine vente. Un paiement ou une clôture en cours peut nécessiter un rapprochement avant la modification de la fiche.

Après **Forget device**, utilisez **Register a Mini** avec le même numéro de série, avec ou sans les tirets du format numérique Verifone. Dans son dernier restaurant, le Mini retrouve sa fiche et ses réglages. Pour changer de restaurant, oubliez-le dans le restaurant d’origine, puis enregistrez-le dans le restaurant de destination. Saisissez dans sa nouvelle fiche les identifiants bancaires prévus pour cette destination. Les anciens lots restent associés à leur restaurant.

<span id="terminal-fleet-change-requests" />

## Préparer un changement de terminal

Ouvrez Verifone maintenance sur le terminal d’origine. Choisissez un changement de configuration bancaire, un remplacement dans le même restaurant ou le transfert vers un autre restaurant pour un appareil déclaré Returned. Sélectionnez la destination si nécessaire, saisissez les identifiants demandés et choisissez Prepare change. Comparez dans l’historique la déclaration du terminal cible et les valeurs demandées. Le dossier conserve les numéros de série, l’auteur, l’heure et les révisions. Si une déclaration change avant l’enregistrement, actualisez l’inventaire puis revérifiez la demande. Pour annuler une demande inutilisée, ouvrez l’historique du terminal d’origine. Le statut Prepared enregistre le changement proposé dans Foody. Son application et la vérification de la configuration bancaire nécessitent la procédure régionale Verifone et une validation CST.

<span id="terminal-fleet-cst-maintenance" />

## Tester la maintenance Ashrait sur un terminal CST

Procédure CST interne. Autorisez les terminaux physiques vérifiés sur l’API avec les migrations 309 à 312 et utilisez un build POS de diagnostic compatible. Pour filmer un remboursement ou la reprise d’une vente sur un Victa Mini autorisé en CST, utilisez le profil déjà enregistré et l’iPad qui a commencé la vente. Vous pouvez commencer directement. Si un téléchargement des mêmes paramètres a déjà été lancé, sa confirmation par le Mini ferme automatiquement la demande.

Pour modifier les identifiants bancaires, résolvez les paiements en attente et clôturez le lot précédent. Dans Backoffice → Terminal fleet → Verifone maintenance, préparez un changement sur le même appareil et le même restaurant avec les valeurs attribuées par Verifone. Gardez l’identifiant de connexion courant comme configuration de départ. Autorisez le DID uniquement s’il change ; FoodyPOS envoie SetVhqDeviceId avec le DID demandé. Après l’accusé de réception, ou directement pour un changement SHVA seul, autorisez le téléchargement des paramètres. Si le numéro SHVA change, le POS utilise le nouveau numéro pour DownloadAshraitParameters. Aucun compte API VHQ direct n’est nécessaire. Lisez les valeurs appliquées sur le bon terminal et enregistrez la vérification dans Backoffice. La nouvelle configuration devient alors disponible pour la synchronisation normale du POS. Si le résultat est inconnu, enregistrez le résultat conservé ou vérifiez l’état sur le terminal d’origine avant toute nouvelle autorisation. Le remplacement et le transfert restent des procédures distinctes.

Testez le Mini avec son iPad puis le Portable, un appareil à la fois. Sur chacun, vérifiez une approbation interrompue avant son enregistrement, un redémarrage pendant l’autorisation puis une approbation suivie d’une transmission avant récupération. Utilisez une nouvelle addition par cas. Enregistrez une seule fois la vente retrouvée sur son addition. Testez séparément les remboursements et les annulations.

Vérifiez une transmission et une référence SHVA par appareil physique, même si les numéros sont identiques. Comparez séparément les quantités et montants des ventes et des retours au X du même appareil. Réutilisez le rapport d’origine pour toute vérification. Pour la maintenance CST, contrôlez la confirmation des paramètres sur chaque appareil sélectionné.

<span id="configurable-fulfillment-compatibility" />

## Préparer les contrats de disponibilité configurables

Préparation locale : le stock prêt nullable, daté et révisionné et les échéances facultatives par zone ne configurent aucun restaurant automatiquement. Les API privées vérifient le restaurant et les permissions existantes. Les calendriers publics et la soumission de commande restent autoritaires ; les quantités privées ne sont pas ajoutées au contrat public des articles. Les reliquats historiques par série utilisent la série opérationnelle pour affichage et réservation, indépendamment de la série suivante en précommande. Vérifier les valeurs par défaut, courses de réservation, libérations avant production, anciennes interfaces et traductions ; ne changer ni les fournisseurs de paiement, ni les commandes existantes. La migration 288 et l’API doivent précéder Admin/Web. Exporter le corpus identique après validation et épingler le commit Landing immuable revu avant la CI. Vérifier les artefacts develop, puis promouvoir ces mêmes artefacts selon le processus de livraison autorisé ; la revue des sources seule n’atteste pas la disponibilité en production.

<span id="current-pos-financial-context" />

## Authentifier le contexte financier du POS courant

Les clients compatibles envoient X-Foody-POS-Token uniquement à l’API de commandes authentifiée de confiance et à leurs routes de fin de période/précontrôle, jamais aux destinations publiques ou redirigées. L’API ne conserve que l’empreinte dans une copie de service propre à la requête, vérifie restaurant, expiration, révocation et installation, puis verrouille la période et les autorisations d’origine/courante dans un ordre stable. Le pointage ne change pas. Sans preuve, la règle historique reste appliquée ; une preuve explicite invalide est refusée. Espèces, clôture, réservations carte et portions financières partagent cette identité. La déconnexion conserve les obligations des deux caisses. Déployer l’API avant les clients ; aucune migration ni configuration d’environnement.

<span id="courier-stop-results" />

## Contrat de navigation et de résultat livreur

Déployez la migration 313 avant l’API et l’Admin compatibles. Les actions de navigation et de signalement contrôlent le restaurant, la tournée active et le livreur affecté. La navigation enregistre l’arrêt dont le résultat est attendu. Une tournée ne peut avoir qu’un seul arrêt en attente de ce résultat. Un signalement conserve une tentative infructueuse dans le journal sans terminer la commande. Celle-ci sort de la sélection automatique du livreur et du suivi GPS côté client jusqu’au départ d’une nouvelle tournée. Un responsable peut envoyer un rappel push aux appareils enregistrés du livreur affecté.

Les réponses du mode livreur masquent le tracé et les données client hors de l’arrêt ouvert. Les comptes livreur reçoivent des signaux de rafraîchissement sans données de commande sur le canal temps réel. Cette correction réutilise la migration 313 déjà appliquée.

<span id="reset-order-and-cash-test-data" />

## Réinitialiser les données de commande et de caisse d’un restaurant de test

Depuis le dépôt API, lancez scripts/cleanup_orders.sh avec --yes et --restaurant-id pour le restaurant de test voulu. Vérifiez l’adresse de la base et le restaurant avant l’exécution. Le script supprime les commandes, les additions ouvertes, les paiements POS et l’historique des clôtures, puis libère les tables. La transaction s’interrompt si un paiement, un retour ou une transmission attend encore un résultat. Vérifiez la procédure sur des données synthétiques.

<span id="backoffice-module-access-contract" />

## Vérifier le catalogue logiciel et les droits côté Backoffice

Comme superadmin Foody, chargez le catalogue de fonctions. Vérifiez que le catalogue logiciel correspond à Foody Landing et que l’API fournit encore les définitions d’offres historiques. En développement, ouvrez le détail d’un restaurant du pilote modulaire et vérifiez que ses fonctions correspondent à l’essai en cours ou à l’abonnement vérifié. Pour un restaurant existant, vérifiez que la réponse renvoie son offre enregistrée et ses réglages manuels.

<span id="forget-device-inventory" />

## Oublier un appareil ou le supprimer de l’inventaire

Ouvrez **Terminal fleet → All devices**, recherchez l’appareil et vérifiez le restaurant indiqué sur sa ligne. Cliquez sur **Forget device** et confirmez pour déconnecter l’appareil et retirer ses affectations. Il disparaît alors de la liste active. Pour un terminal de paiement, cette action est aussi disponible dans **Payment terminals**. Avant de l’oublier, terminez les opérations de paiement ou d’impression en attente et résolvez les dépendances indiquées.

Pour retirer aussi sa fiche, cochez **Show forgotten devices** (ou **Show forgotten terminals**), cliquez sur **Delete from inventory** sur sa ligne, puis confirmez. La fiche disparaît des deux vues de l’inventaire. Les transactions et les clôtures passées conservent leur référence à l’appareil.

Pour réutiliser un Mini oublié, cliquez sur **Register a Mini** et saisissez le numéro de série imprimé sur le terminal. Vous pouvez le réinscrire dès l’oubli. Si vous avez aussi supprimé sa fiche, sa nouvelle inscription crée une déclaration de terminal vierge.

<span id="authentication-security-rollout" />

## Déployer la protection des accès en développement

Déployez d’abord l’API compatible avec la protection désactivée, puis Admin, Backoffice et les caisses. Vérifiez l’inscription à l’application d’authentification, les codes de secours, les invitations et les connexions des responsables avant activation. Les employés ordinaires conservent le PIN ; un responsable ne peut pas démarrer sa première inscription avec son seul PIN. Les tables d’authentification et les journaux de sécurité sont exclus des copies entre environnements. Configurez les clés privées, la sauvegarde indépendante et les alertes, confirmez les abonnements puis testez la restauration et les notifications. Après activation, utilisez une version compatible : le retour à une ancienne version dépourvue de cette protection est bloqué. Ces essais ne constituent ni une certification fiscale ni une autorisation de mise en production.

<span id="native-fiscal-test-scope" />

## Limiter les documents fiscaux natifs aux essais

Les reçus, factures, avoirs et exports natifs du module fiscal restent réservés aux essais hors production, à un administrateur habilité et aux restaurants de démonstration explicitement configurés. Ils sont désactivés par défaut. Les documents portent la mention TEST et suivent leurs séries de numérotation propres. Vérifiez les archives, l’intégrité, la restauration et le simulateur d’export avant toute évolution du périmètre. Le succès du simulateur ne constitue pas l’enregistrement du logiciel ; Invoice4U reste l’émetteur opérationnel tant que la mise en service fiscale n’a pas été validée.

<span id="confirm-account-pos-sign-in" />

## Terminer la connexion par compte à la caisse

Déployez l’API avant le client POS compatible. Après la vérification du compte, POST /restaurants/:id/pos-devices/current/confirm-pin contrôle la session du membre, l’autorisation de l’appareil pour le restaurant et le PIN du même compte. Le statut 204 confirme le démarrage ou la reprise du shift avec la session existante. Testez avec un compte fictif en validant le MFA une fois, en confirmant son PIN, en répétant la requête et en vérifiant le refus du PIN d’un autre compte. L’écran partagé utilise /auth/pos/pin-login et la politique de second facteur du compte.

<span id="development-print-push" />

## Activer le push d’impression en développement

Utilisez le workflow de développement avec la clé APNs Sandbox de FoodyPOS et une liste explicite de restaurants de développement. Compose monte la clé en lecture seule. Vérifiez le réveil silencieux et la bannière Double ding sur un iPad enrôlé en dev avant de demander une promotion en production.

<span id="courier-preview-and-manual-sequence" />

## Visibilité et ordre des tournées partagées

Appliquez la migration 371 avec l’API compatible avant Admin. La planification Admin transmet courier_full_preview. Pour une tournée existante, utilisez le réglage de visibilité. Le lien valide expose la tournée affectée. Le mode arrêt par arrêt retire les destinations fermées et le tracé. L’aperçu complet expose les noms, adresses, positions et le tracé. Le contact et les consignes détaillées s’ouvrent avec l’arrêt courant. Le réordonnancement contrôle l’ordre affiché et la version courante avant l’écriture. Le point d’entrée de calcul accepte preserve_order pour mesurer la séquence enregistrée.
