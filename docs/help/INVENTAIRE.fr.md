# Inventaire fonctionnel Foody

Révision du relevé : 2026-12-29.

128 fiches de fonctionnalités, 1277 procédures/sous-fonctionnalités, dont 113 guides publics en trois langues et 15 fiches opérateur internes. Le relevé machine contient 3188 fichiers applicatifs et 2641 surfaces de code. Aucune route de page/application relevée ne reste sans classification.

Ce relevé décrit les sources examinées, les contrôles et les procédures. Il ne certifie pas chaque état d’exécution ni une installation physique. Les chemins API relatifs à un groupe et les enfants Flutter relatifs conservent cette qualification. Les fichiers techniques partagés sont identifiés séparément.

## Services

| Service | Fichiers sources | Surfaces | Dépôt/version |
|---|---:|---:|---|
| foodyadmin | 906 | 894 | 2b966fed0e53 ; versioned |
| foodybackoffice | 68 | 60 | 9d2abe596455 ; versioned |
| foodyserver | 1067 | 1194 | 39418263a816 ; versioned |
| foodyweb | 411 | 216 | 45f821f817cc ; versioned |
| foodypos | 459 | 195 | 06af6e8bb893 ; versioned |
| foodylanding | 187 | 36 | 79b82cc9af36 ; versioned |
| foodyowner | 90 | 46 | 0d2abc12d589 ; local-release-unverified |

## getting-started

### [Se connecter et récupérer un accès](../../src/content/help/fr/getting-started/first-login.mdx)

Identifiant : `account-access`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos, foodyowner.

- [Activer une invitation](../../src/content/help/fr/getting-started/first-login.mdx#activate)
- [Sélectionner le restaurant](../../src/content/help/fr/getting-started/first-login.mdx#restaurant)
- [Récupérer l’accès](../../src/content/help/fr/getting-started/first-login.mdx#recover)
- [Réinitialiser son mot de passe par e-mail](../../src/content/help/fr/getting-started/first-login.mdx#reset-password-email)
- [Ouvrir Foody POS](../../src/content/help/fr/getting-started/first-login.mdx#pos-cold-start)
- [Entrer en service sur le terminal](../../src/content/help/fr/getting-started/first-login.mdx#terminal-pin-sign-in)
- [Terminer un shift de caisse en sécurité](../../src/content/help/fr/getting-started/first-login.mdx#end-pos-shift)
- [Accès commercial en développement](../../src/content/help/fr/getting-started/first-login.mdx#versioned-commercial-access)
- [Terminer une connexion protégée](../../src/content/help/fr/getting-started/first-login.mdx#second-factor)
- [Redéfinir un code caisse oublié](../../src/content/help/fr/getting-started/first-login.mdx#replace-personal-pos-code)
- [Choisir le mot de passe d’un compte propriétaire existant](../../src/content/help/fr/getting-started/first-login.mdx#owner-password-link)

### [Configurer votre restaurant avec Foody](../../src/content/help/fr/getting-started/complete-setup-guide.mdx)

Identifiant : `getting-started-complete-setup-guide`. Public : public. Disponibilité : available. Services : foodyadmin, foodylanding.

- [Vérifier la configuration avec votre interlocuteur Foody](../../src/content/help/fr/getting-started/complete-setup-guide.mdx#section-1)
- [Préparer un compte Google propre à votre établissement](../../src/content/help/fr/getting-started/complete-setup-guide.mdx#google-account-guide)

### [Comment tout s'articule : de l'ingrédient au plat épuisé](../../src/content/help/fr/getting-started/how-it-all-connects.mdx)

Identifiant : `getting-started-how-it-all-connects`. Public : public. Disponibilité : available. Services : foodyadmin, foodylanding.

- [La vue d'ensemble](../../src/content/help/fr/getting-started/how-it-all-connects.mdx#section-1)
- [Configurez dans cet ordre](../../src/content/help/fr/getting-started/how-it-all-connects.mdx#section-2)
- [1. Ajoutez vos ingrédients au Stock](../../src/content/help/fr/getting-started/how-it-all-connects.mdx#section-3)
- [2. (Optionnel) Créez vos Préparations](../../src/content/help/fr/getting-started/how-it-all-connects.mdx#section-4)
- [3. Créez vos articles](../../src/content/help/fr/getting-started/how-it-all-connects.mdx#section-5)
- [4. Donnez une recette à chaque article](../../src/content/help/fr/getting-started/how-it-all-connects.mdx#section-6)
- [5. Placez les articles dans un groupe de menu](../../src/content/help/fr/getting-started/how-it-all-connects.mdx#section-7)
- [6. La disponibilité fonctionne alors toute seule](../../src/content/help/fr/getting-started/how-it-all-connects.mdx#section-8)
- [Ce que vous obtenez une fois la chaîne connectée](../../src/content/help/fr/getting-started/how-it-all-connects.mdx#section-9)
- [Pour aller plus loin](../../src/content/help/fr/getting-started/how-it-all-connects.mdx#section-10)
- [Préparer un compte Google propre à votre établissement](../../src/content/help/fr/getting-started/how-it-all-connects.mdx#google-account-guide)

### [Utiliser le centre d’aide et l’assistant Foody](../../src/content/help/fr/getting-started/using-support.mdx)

Identifiant : `getting-started-using-support`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodylanding.

- [Demander de l’aide sur les modes POS sans données client](../../src/content/help/fr/getting-started/using-support.mdx#pos-fulfillment-question)
- [Trouver une réponse](../../src/content/help/fr/getting-started/using-support.mdx#section-1)
- [Poser une question](../../src/content/help/fr/getting-started/using-support.mdx#section-2)
- [Demander où consulter les paiements](../../src/content/help/fr/getting-started/using-support.mdx#ask-about-transactions)
- [Si vous ne trouvez pas la réponse](../../src/content/help/fr/getting-started/using-support.mdx#section-3)
- [Signaler une procédure différente de votre écran](../../src/content/help/fr/getting-started/using-support.mdx#report-outdated-guide)
- [Retrouver l’aide à la planification des livraisons](../../src/content/help/fr/getting-started/using-support.mdx#delivery-route-help)
- [Trouver l’aide sur les pièces jointes WhatsApp](../../src/content/help/fr/getting-started/using-support.mdx#whatsapp-attachment-help)
- [Faire une exception de formule sur une commande](../../src/content/help/fr/getting-started/using-support.mdx#combo-substitution-question)
- [Retrouver la procédure d’adresse mobile](../../src/content/help/fr/getting-started/using-support.mdx#mobile-address-help)
- [Retrouver l’historique des stocks](../../src/content/help/fr/getting-started/using-support.mdx#sale-stock-history-help)
- [Aide sur les quotas et la connexion facultative](../../src/content/help/fr/getting-started/using-support.mdx#usage-and-entry-help)
- [Préparer un compte Google propre à votre établissement](../../src/content/help/fr/getting-started/using-support.mdx#google-account-guide)
- [Demander de l’aide sur les choix conditionnels](../../src/content/help/fr/getting-started/using-support.mdx#conditional-choice-help)
- [Demander de l’aide sur un envoi WhatsApp](../../src/content/help/fr/getting-started/using-support.mdx#whatsapp-order-message-help)
- [Vérifier une série qui vient de changer](../../src/content/help/fr/getting-started/using-support.mdx#weekly-series-support)
- [Retrouver les unités et les stocks par taille](../../src/content/help/fr/getting-started/using-support.mdx#measured-stock-help)
- [Créer un groupe sans quitter un article](../../src/content/help/fr/getting-started/using-support.mdx#item-menu-groups)
- [Poser une question sur les notifications ou le paiement](../../src/content/help/fr/getting-started/using-support.mdx#communications-and-payments)

### [Offres, démonstration et contact Foody](../../src/content/help/fr/getting-started/offers-and-contact.mdx)

Identifiant : `landing-offers`. Public : public. Disponibilité : available. Services : foodylanding.

- [Comparer les offres publiques](../../src/content/help/fr/getting-started/offers-and-contact.mdx#offers)
- [Comparer le paiement mensuel et annuel](../../src/content/help/fr/getting-started/offers-and-contact.mdx#billing-frequency)
- [Demander une démonstration ou de l’aide](../../src/content/help/fr/getting-started/offers-and-contact.mdx#contact)
- [Consulter la grille publiée](../../src/content/help/fr/getting-started/offers-and-contact.mdx#published-catalogue)

### [Rechercher et naviguer dans FoodyAdmin](../../src/content/help/fr/getting-started/search-and-navigation.mdx)

Identifiant : `global-search`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Retrouver une fiche métier](../../src/content/help/fr/getting-started/search-and-navigation.mdx#search)
- [Filtrer et examiner une liste](../../src/content/help/fr/getting-started/search-and-navigation.mdx#lists)
- [Retrouver la vue des stocks des articles](../../src/content/help/fr/getting-started/search-and-navigation.mdx#carte-series-stock)

## account

### [Sécurité du compte et clés d’accès](../../src/content/help/fr/account/security.mdx)

Identifiant : `account-security`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Ajouter une clé d’accès](../../src/content/help/fr/account/security.mdx#enrol)
- [Se connecter avec une clé d’accès](../../src/content/help/fr/account/security.mdx#use)
- [Retirer une clé inutilisée](../../src/content/help/fr/account/security.mdx#remove)
- [Utiliser une application d’authentification](../../src/content/help/fr/account/security.mdx#authenticator)
- [Remplacer une application perdue](../../src/content/help/fr/account/security.mdx#replace-authenticator)
- [Confirmer sa connexion avec un code par e-mail](../../src/content/help/fr/account/security.mdx#email-verification)
- [Revenir dans FoodyAdmin depuis le même navigateur](../../src/content/help/fr/account/security.mdx#admin-session)
- [Reconnaître une intervention de l’assistance Foody](../../src/content/help/fr/account/security.mdx#restaurant-support-session)

### [Abonnement et facturation](../../src/content/help/fr/account/subscription.mdx)

Identifiant : `billing`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Lire l’abonnement actuel](../../src/content/help/fr/account/subscription.mdx#read)
- [Vérifier un changement de formule](../../src/content/help/fr/account/subscription.mdx#change)
- [Consulter les événements de facturation](../../src/content/help/fr/account/subscription.mdx#events)
- [Ajouter un module ou des licences en sandbox](../../src/content/help/fr/account/subscription.mdx#versioned-sandbox-additions)
- [Choisir le renouvellement annuel lors d’un test d’abonnement Foody](../../src/content/help/fr/account/subscription.mdx#sandbox-annual-renewal)
- [Retrouver une facture d’abonnement de test](../../src/content/help/fr/account/subscription.mdx#subscription-test-invoices)
- [Choisir sa formule à la fin de l’essai](../../src/content/help/fr/account/subscription.mdx#self-service-trial)

### [Pilote de facturation Foody](internal/fr/foody-billing-sandbox.md)

Identifiant : `foody-billing-sandbox`. Public : internal. Disponibilité : local-release-unverified. Services : foodyadmin, foodybackoffice, foodyserver.

- [Configurer le marchand Verifone de Foody](internal/fr/foody-billing-sandbox.md#merchant)
- [Publier ou modifier une offre privée](internal/fr/foody-billing-sandbox.md#offer)
- [Payer et vérifier en sandbox](internal/fr/foody-billing-sandbox.md#pay)
- [Vérifier le premier paiement récurrent](internal/fr/foody-billing-sandbox.md#registered-card)
- [Tester le premier renouvellement mensuel](internal/fr/foody-billing-sandbox.md#renewal)
- [Lire l’usage mesuré](internal/fr/foody-billing-sandbox.md#measure)
- [Inviter un nouveau restaurant en sandbox](internal/fr/foody-billing-sandbox.md#modular-provisioning)
- [Activer l’essai ou payer depuis l’invitation](internal/fr/foody-billing-sandbox.md#modular-owner)
- [Vérifier les accès par module](internal/fr/foody-billing-sandbox.md#modular-access)
- [Configurer les deux quotas et les offres personnalisées](internal/fr/foody-billing-sandbox.md#commercial-licences)
- [Vérifier l’émission Invoice4U et la remise](internal/fr/foody-billing-sandbox.md#invoice4u-qa)
- [Gérer l’essai et réinitialiser la facturation de test](internal/fr/foody-billing-sandbox.md#manage-trial)

## staff

### [Employés et invitations](../../src/content/help/fr/staff/invite-staff.mdx)

Identifiant : `staff-invitations`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Inviter un employé](../../src/content/help/fr/staff/invite-staff.mdx#invite)
- [Modifier les postes d’un employé](../../src/content/help/fr/staff/invite-staff.mdx#employee-jobs)
- [Renvoyer une invitation](../../src/content/help/fr/staff/invite-staff.mdx#resend)
- [Vérifier et retirer un accès](../../src/content/help/fr/staff/invite-staff.mdx#review)
- [Livreurs qui utilisent un lien](../../src/content/help/fr/staff/invite-staff.mdx#delivery-link-contact)
- [Modifier les coordonnées et la destination du livreur](../../src/content/help/fr/staff/invite-staff.mdx#edit-staff-contacts)
- [Reprendre une livraison après un départ de test](../../src/content/help/fr/staff/invite-staff.mdx#delivery-test-departure-recovery)
- [Consulter le personnel depuis le POS mobile](../../src/content/help/fr/staff/invite-staff.mdx#mobile-terminal-pages)
- [Vérifier les licences avant un nouvel accès](../../src/content/help/fr/staff/invite-staff.mdx#commercial-capacity)

### [Rôles et permissions](../../src/content/help/fr/staff/roles-and-permissions.mdx)

Identifiant : `staff-roles`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Créer un rôle](../../src/content/help/fr/staff/roles-and-permissions.mdx#create)
- [Affecter et vérifier](../../src/content/help/fr/staff/roles-and-permissions.mdx#assign)
- [Modifier un ensemble d’autorisations pendant une invitation](../../src/content/help/fr/staff/roles-and-permissions.mdx#edit-during-invitation)
- [Modifier ou retirer un rôle](../../src/content/help/fr/staff/roles-and-permissions.mdx#change)
- [Désigner le responsable de l’accès à Shaam](../../src/content/help/fr/staff/roles-and-permissions.mdx#shaam-access)
- [Code caisse à l’activation du personnel](../../src/content/help/fr/staff/roles-and-permissions.mdx#staff-activation-pos-code)
- [Autoriser une clôture de journée](../../src/content/help/fr/staff/roles-and-permissions.mdx#end-of-day-permissions)
- [Vérifier les licences avant un nouvel accès](../../src/content/help/fr/staff/roles-and-permissions.mdx#commercial-capacity)

### [Accès POS, appareils et shifts](../../src/content/help/fr/staff/devices-and-shifts.mdx)

Identifiant : `staff-devices-shifts`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Enregistrer ses heures sans ouvrir le POS](../../src/content/help/fr/staff/devices-and-shifts.mdx#personal-time-tracking)
- [Vérifier la liaison entre période de travail et appareil](../../src/content/help/fr/staff/devices-and-shifts.mdx#shift-device-access-integrity)
- [Réessayer une lecture de caisse non confirmée](../../src/content/help/fr/staff/devices-and-shifts.mdx#cash-report-unconfirmed)
- [Terminer le rapport avant de se déconnecter](../../src/content/help/fr/staff/devices-and-shifts.mdx#pending-cash-sign-out)
- [Vérifier une fin de période dont la réponse est incertaine](../../src/content/help/fr/staff/devices-and-shifts.mdx#uncertain-shift-end)
- [Distinguer rapports, espèces et dépôt carte](../../src/content/help/fr/staff/devices-and-shifts.mdx#pos-reports-navigation)
- [Activer un appareil POS](../../src/content/help/fr/staff/devices-and-shifts.mdx#pair)
- [Utiliser un code POS personnel](../../src/content/help/fr/staff/devices-and-shifts.mdx#pin)
- [Consulter les shifts](../../src/content/help/fr/staff/devices-and-shifts.mdx#report)
- [Terminer un shift avec une caisse ouverte](../../src/content/help/fr/staff/devices-and-shifts.mdx#finish-with-cash-drawer)
- [Lire le rapport du tiroir sur un terminal portable](../../src/content/help/fr/staff/devices-and-shifts.mdx#mobile-terminal-pages)
- [Confirmer le verrouillage après une période déjà terminée](../../src/content/help/fr/staff/devices-and-shifts.mdx#no-active-shift-sign-out)
- [Utiliser plusieurs caisses sans déplacer le pointage](../../src/content/help/fr/staff/devices-and-shifts.mdx#current-pos-cash-context)
- [Accès commercial en développement](../../src/content/help/fr/staff/devices-and-shifts.mdx#versioned-commercial-access)
- [Responsables utilisant leur code de caisse](../../src/content/help/fr/staff/devices-and-shifts.mdx#manager-factor)

## customers

### [Clients, adresses et doublons](../../src/content/help/fr/customers/managing-customers.mdx)

Identifiant : `customers-profiles`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Retrouver un client](../../src/content/help/fr/customers/managing-customers.mdx#find)
- [Vérifier le compte, l’adhésion et le solde](../../src/content/help/fr/customers/managing-customers.mdx#read-member-balance)
- [Créditer une ancienne commande en ligne](../../src/content/help/fr/customers/managing-customers.mdx#credit-a-past-order)
- [Modifier la fiche client](../../src/content/help/fr/customers/managing-customers.mdx#edit)
- [Autoriser la commande en espèces](../../src/content/help/fr/customers/managing-customers.mdx#trusted)
- [Fusionner des doublons](../../src/content/help/fr/customers/managing-customers.mdx#merge)
- [Gérer les téléphones et choisir le numéro WhatsApp](../../src/content/help/fr/customers/managing-customers.mdx#phone-corrections)
- [Utiliser les espèces avec garantie bancaire facultative](../../src/content/help/fr/customers/managing-customers.mdx#stancer-cash-guarantee)
- [Résoudre un enregistrement bloqué par un téléphone](../../src/content/help/fr/customers/managing-customers.mdx#save-validation)
- [Coller un numéro sans faux refus de format](../../src/content/help/fr/customers/managing-customers.mdx#clipboard-phone-format)

### [Configurer un programme de fidélité](../../src/content/help/fr/customers/loyalty-program.mdx)

Identifiant : `customers-loyalty-program`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb, foodypos.

- [Lire la vue d’ensemble](../../src/content/help/fr/customers/loyalty-program.mdx#overview)
- [Préparer le programme](../../src/content/help/fr/customers/loyalty-program.mdx#configure)
- [Choisir ce qui rapporte des points sur un achat](../../src/content/help/fr/customers/loyalty-program.mdx#purchase-earning)
- [Récompenser les actions des membres](../../src/content/help/fr/customers/loyalty-program.mdx#member-activities)
- [Activer ou suspendre les adhésions](../../src/content/help/fr/customers/loyalty-program.mdx#activate)
- [Tester avec une liste de clients](../../src/content/help/fr/customers/loyalty-program.mdx#pilot-audience)
- [Terminer le pilote](../../src/content/help/fr/customers/loyalty-program.mdx#pilot-launch)
- [Personnaliser la carte Wallet](../../src/content/help/fr/customers/loyalty-program.mdx#wallet-appearance)
- [Ouvrir et ajouter sa carte de fidélité personnelle](../../src/content/help/fr/customers/loyalty-program.mdx#open-loyalty-card)
- [Cumuler sur le site de commande du restaurant](../../src/content/help/fr/customers/loyalty-program.mdx#member-purchase)
- [Ajuster le solde d’un adhérent](../../src/content/help/fr/customers/loyalty-program.mdx#adjust-member-balance)
- [Reprendre le design du site dans la carte Wallet](../../src/content/help/fr/customers/loyalty-program.mdx#generate-wallet-from-website)
- [Comparer des modèles avec la bannière du restaurant](../../src/content/help/fr/customers/loyalty-program.mdx#preview-card-layouts)
- [Composer une carte à la main](../../src/content/help/fr/customers/loyalty-program.mdx#compose-wallet-manually)
- [Créer une carte à tampons](../../src/content/help/fr/customers/loyalty-program.mdx#visit-stamp-card)
- [Partager le QR du restaurant et scanner la carte du membre](../../src/content/help/fr/customers/loyalty-program.mdx#distribute-and-scan)
- [Offrir un coupon de première visite](../../src/content/help/fr/customers/loyalty-program.mdx#welcome-reward)
- [Choisir ses notifications](../../src/content/help/fr/customers/loyalty-program.mdx#member-notification-preferences)
- [Envoyer un message ou programmer une relance](../../src/content/help/fr/customers/loyalty-program.mdx#member-campaigns)
- [Suivre les retours et exporter les membres](../../src/content/help/fr/customers/loyalty-program.mdx#member-engagement-reports)

### [Préparer, tester et publier une carte de fidélité](internal/fr/wallet-studio.md)

Identifiant : `customers-wallet-studio`. Public : internal. Disponibilité : local-release-unverified. Services : foodyadmin, foodyserver, foodyweb.

- [Enregistrer un visuel privé](internal/fr/wallet-studio.md#save-design)
- [Reprendre le design du site dans la carte Wallet](internal/fr/wallet-studio.md#generate-wallet-from-website)
- [Comparer des modèles avec la bannière du restaurant](internal/fr/wallet-studio.md#try-card-layouts)
- [Ajouter une carte de test sur iPhone](internal/fr/wallet-studio.md#apple-test)
- [Publier le visuel et partager le lien d’adhésion](internal/fr/wallet-studio.md#publish-design)
- [Adhérer, ajouter sa carte et vérifier le cumul](internal/fr/wallet-studio.md#member-card)
- [Composer une carte à la main](internal/fr/wallet-studio.md#compose-wallet-manually)
- [Créer une carte à tampons](internal/fr/wallet-studio.md#visit-stamp-card)
- [Partager le QR du restaurant et scanner la carte du membre](internal/fr/wallet-studio.md#distribute-and-scan)

## marketing

### [Promotions en ligne et codes de réduction](../../src/content/help/fr/marketing/promotions.mdx)

Identifiant : `promotions`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Créer une promotion](../../src/content/help/fr/marketing/promotions.mdx#create)
- [Définir les limites](../../src/content/help/fr/marketing/promotions.mdx#limits)
- [Vérifier le résultat client](../../src/content/help/fr/marketing/promotions.mdx#verify)

### [Stories et contenus Instagram](../../src/content/help/fr/marketing/stories-and-instagram.mdx)

Identifiant : `social-stories`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb.

- [Connecter et choisir le contenu](../../src/content/help/fr/marketing/stories-and-instagram.mdx#connection)
- [Vérifier la page Stories](../../src/content/help/fr/marketing/stories-and-instagram.mdx#display)

## analytics

### [Lire le tableau de bord et les rapports](../../src/content/help/fr/analytics/dashboard.mdx)

Identifiant : `analytics-dashboard`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos, foodyowner.

- [Lire les réductions des commandes payées](../../src/content/help/fr/analytics/dashboard.mdx#pos-discount-basis)
- [Lire les ventes sur la caisse](../../src/content/help/fr/analytics/dashboard.mdx#pos-sales-report)
- [Commencer par l’accueil](../../src/content/help/fr/analytics/dashboard.mdx#section-1)
- [Vérifier la base de date](../../src/content/help/fr/analytics/dashboard.mdx#section-2)
- [Comparaisons et données indisponibles](../../src/content/help/fr/analytics/dashboard.mdx#section-3)
- [Rapports détaillés](../../src/content/help/fr/analytics/dashboard.mdx#section-4)
- [Afficher automatiquement la série actuelle](../../src/content/help/fr/analytics/dashboard.mdx#weekly-series-rollover)
- [Lire les résultats d’une série](../../src/content/help/fr/analytics/dashboard.mdx#series-performance-and-live-work)
- [Créer et retrouver vos tableaux de bord Foody AI](../../src/content/help/fr/analytics/dashboard.mdx#personal-ai-boards)

### [Assistant métier du restaurant](../../src/content/help/fr/analytics/business-assistant.mdx)

Identifiant : `business-ai`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Interroger les données métier](../../src/content/help/fr/analytics/business-assistant.mdx#question)
- [Préparer un service](../../src/content/help/fr/analytics/business-assistant.mdx#service-prep)
- [Comprendre le périmètre du panneau](../../src/content/help/fr/analytics/business-assistant.mdx#limits)

### [Utiliser Foody sur iPhone](internal/fr/owner-assistant.md)

Identifiant : `owner-assistant`. Public : internal. Disponibilité : local-release-unverified. Services : foodyserver, foodyowner.

- [Naviguer entre les quatre onglets](internal/fr/owner-assistant.md#navigate-foody-mobile)
- [Modifier un article sur iPhone](internal/fr/owner-assistant.md#iphone-item-editor)
- [Consulter, créer et modifier une fiche recette](internal/fr/owner-assistant.md#iphone-recipe-cards)
- [Préparer un service](internal/fr/owner-assistant.md#service-prep)
- [Préparer les achats et la mise en place](internal/fr/owner-assistant.md#iphone-chef-shopping)
- [Optimiser le coût matière et analyser un service](internal/fr/owner-assistant.md#iphone-chef-review)
- [Préparer et publier une carte](internal/fr/owner-assistant.md#iphone-menus)
- [Consulter les clients, l’équipe, les achats et le service](internal/fr/owner-assistant.md#iphone-more)
- [Consulter et exporter les ventes du jour](internal/fr/owner-assistant.md#sales-report)
- [Afficher, exporter et épingler un rapport](internal/fr/owner-assistant.md#pin-and-refresh-reports)
- [Ouvrir les outils de Foody AI](internal/fr/owner-assistant.md#owner-ai-tools)
- [Consulter les ventes de la série en cours](internal/fr/owner-assistant.md#current-series-sales)
- [Classer les séries par ventes](internal/fr/owner-assistant.md#rank-sales-series)
- [Interroger les rapports de ventes](internal/fr/owner-assistant.md#ask-sales-reports)
- [Compter les commandes en cours](internal/fr/owner-assistant.md#active-orders)
- [Afficher les commandes et retrouver une fiche](internal/fr/owner-assistant.md#browse-owner-orders)
- [Marquer la commande ouverte comme prête](internal/fr/owner-assistant.md#mark-owner-order-ready)
- [Lire et interrompre une réponse](internal/fr/owner-assistant.md#read-live-replies)
- [Passer une commande interne](internal/fr/owner-assistant.md#create-internal-order)
- [Choisir les langues de l’application et de l’assistant](internal/fr/owner-assistant.md#choose-languages)
- [Signaler la rupture d’un article](internal/fr/owner-assistant.md#current-series-stock)
- [Retrouver une conversation](internal/fr/owner-assistant.md#resume)
- [Choisir le thème de l’app](internal/fr/owner-assistant.md#appearance)
- [Choisir le fournisseur des demandes libres](internal/fr/owner-assistant.md#restaurant-model-account)
- [Travailler en cuisine depuis le chat](internal/fr/owner-assistant.md#kitchen-shift)
- [Réceptionner, produire et suivre les lots](internal/fr/owner-assistant.md#kitchen-receiving-production)
- [Réceptionner une commande, saisir un bon et modifier une recette dans le chat](internal/fr/owner-assistant.md#kitchen-chat-documents)
- [Consulter les coûts et préparer la carte suivante](internal/fr/owner-assistant.md#cost-and-series-carte)
- [Poser des questions, consulter les guides et vérifier sur le web](internal/fr/owner-assistant.md#answers-guides-and-web)
- [Retrouver ses rapports sur iPhone et dans Foody Admin](internal/fr/owner-assistant.md#iphone-personal-dashboards)

## kitchen

### [Disponibilité (épuisé & stock faible)](../../src/content/help/fr/kitchen/availability.mdx)

Identifiant : `kitchen-availability`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Ouvrir Stock & disponibilité](../../src/content/help/fr/kitchen/availability.mdx#section-1)
- [Choisir la source du stock](../../src/content/help/fr/kitchen/availability.mdx#section-2)
- [Choisir et gérer une règle](../../src/content/help/fr/kitchen/availability.mdx#section-3)
- [Forcer un statut puis enregistrer](../../src/content/help/fr/kitchen/availability.mdx#section-4)
- [Vérifier le calcul et les quantités par taille](../../src/content/help/fr/kitchen/availability.mdx#section-5)
- [Contrôler après enregistrement](../../src/content/help/fr/kitchen/availability.mdx#section-6)
- [Préparer le stock d’une nouvelle série](../../src/content/help/fr/kitchen/availability.mdx#series-sale-stock)
- [Rechercher les changements de stock](../../src/content/help/fr/kitchen/availability.mdx#sale-stock-history)
- [Gérer un produit suivi par série](../../src/content/help/fr/kitchen/availability.mdx#series-product)
- [Changer la disponibilité depuis Articles](../../src/content/help/fr/kitchen/availability.mdx#library-availability)
- [Identifier les variantes à préparer](../../src/content/help/fr/kitchen/availability.mdx#variant-position-preparation)
- [Choisir une unité et un stock partagé ou par taille](../../src/content/help/fr/kitchen/availability.mdx#measured-stock-input)
- [Afficher et faire défiler l’éditeur de stock](../../src/content/help/fr/kitchen/availability.mdx#stock-editor-layout)
- [Choisir la source du stock et son profil](../../src/content/help/fr/kitchen/availability.mdx#availability-rule-in-stock-modal)
- [Gérer les produits déjà préparés](../../src/content/help/fr/kitchen/availability.mdx#prepared-product-stock)
- [Suivre la disponibilité d’un lot](../../src/content/help/fr/kitchen/availability.mdx#series-stock-after-date-change)
- [Consulter les disponibilités au poste cuisine](../../src/content/help/fr/kitchen/availability.mdx#kitchen-station-view)
- [Programmer un groupe de produits prêts](../../src/content/help/fr/kitchen/availability.mdx#scheduled-prepared-group)

### [Operations Quotidiennes](../../src/content/help/fr/kitchen/daily-operations.mdx)

Identifiant : `kitchen-daily-operations`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Ouvrir la bonne journée](../../src/content/help/fr/kitchen/daily-operations.mdx#section-3)
- [Accès et données nécessaires](../../src/content/help/fr/kitchen/daily-operations.mdx#section-23)
- [Préparer le service](../../src/content/help/fr/kitchen/daily-operations.mdx#prepare-service)
- [Pendant le service](../../src/content/help/fr/kitchen/daily-operations.mdx#during-service)
- [Importer, rapprocher et corriger les ventes](../../src/content/help/fr/kitchen/daily-operations.mdx#section-4)
- [Vérifier et recevoir les livraisons](../../src/content/help/fr/kitchen/daily-operations.mdx#section-7)
- [Comparer le prévu au compté](../../src/content/help/fr/kitchen/daily-operations.mdx#section-8)
- [Distinguer les espaces de coût et de recette](../../src/content/help/fr/kitchen/daily-operations.mdx#section-14)
- [Enregistrer la transmission](../../src/content/help/fr/kitchen/daily-operations.mdx#section-16)
- [Clôturer la journée](../../src/content/help/fr/kitchen/daily-operations.mdx#section-17)
- [Réouvrir un rapport autorisé](../../src/content/help/fr/kitchen/daily-operations.mdx#reopen-day)
- [Générer explicitement les brouillons estimés](../../src/content/help/fr/kitchen/daily-operations.mdx#section-18)
- [Vérifier puis envoyer manuellement](../../src/content/help/fr/kitchen/daily-operations.mdx#section-20)
- [Reprendre après une erreur](../../src/content/help/fr/kitchen/daily-operations.mdx#section-24)
- [Parcours et guides liés](../../src/content/help/fr/kitchen/daily-operations.mdx#section-26)
- [Contrôler le journal de stock de la série](../../src/content/help/fr/kitchen/daily-operations.mdx#carte-series-stock)
- [Identifier les variantes à préparer](../../src/content/help/fr/kitchen/daily-operations.mdx#variant-position-preparation)
- [Ouvrir la journée de cuisine](../../src/content/help/fr/kitchen/daily-operations.mdx#local-day)

### [Coût matière](../../src/content/help/fr/kitchen/food-cost.mdx)

Identifiant : `kitchen-food-cost`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Qu'est-ce que c'est ?](../../src/content/help/fr/kitchen/food-cost.mdx#section-1)
- [Comment ça marche (simplement)](../../src/content/help/fr/kitchen/food-cost.mdx#section-2)
- [Ce que vous voyez](../../src/content/help/fr/kitchen/food-cost.mdx#section-3)
- [Comment l'utiliser](../../src/content/help/fr/kitchen/food-cost.mdx#section-4)
- [Théorique vs réel](../../src/content/help/fr/kitchen/food-cost.mdx#section-5)
- [Quota de vente et coût de recette](../../src/content/help/fr/kitchen/food-cost.mdx#carte-series-stock)

### [Préparations](../../src/content/help/fr/kitchen/preparations.mdx)

Identifiant : `kitchen-preparations`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Qu'est-ce que c'est ?](../../src/content/help/fr/kitchen/preparations.mdx#section-1)
- [Comment ça marche (simplement)](../../src/content/help/fr/kitchen/preparations.mdx#section-2)
- [Pourquoi les utiliser](../../src/content/help/fr/kitchen/preparations.mdx#section-3)
- [Exemple](../../src/content/help/fr/kitchen/preparations.mdx#section-4)
- [Distinguer préparations et quotas de vente](../../src/content/help/fr/kitchen/preparations.mdx#carte-series-stock)
- [Identifier les variantes à préparer](../../src/content/help/fr/kitchen/preparations.mdx#variant-position-preparation)

### [Gestion des Stocks](../../src/content/help/fr/kitchen/stock-management.mdx)

Identifiant : `kitchen-stock-management`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos, foodyowner.

- [Lire la liste de stock actuelle](../../src/content/help/fr/kitchen/stock-management.mdx#section-1)
- [Rechercher et filtrer par catégorie ou état](../../src/content/help/fr/kitchen/stock-management.mdx#section-34)
- [Lire les colonnes et les niveaux de conditionnement](../../src/content/help/fr/kitchen/stock-management.mdx#section-35)
- [Créer ou modifier une fiche ingrédient](../../src/content/help/fr/kitchen/stock-management.mdx#section-4)
- [Saisir l’identité, l’achat et le prix](../../src/content/help/fr/kitchen/stock-management.mdx#section-6)
- [Comprendre les unités et leurs conversions](../../src/content/help/fr/kitchen/stock-management.mdx#section-7)
- [Enregistrer une entrée, une perte ou un ajustement](../../src/content/help/fr/kitchen/stock-management.mdx#section-13)
- [Consulter l’historique et comprendre les écarts](../../src/content/help/fr/kitchen/stock-management.mdx#section-17)
- [Catégories, sélection et actions groupées](../../src/content/help/fr/kitchen/stock-management.mdx#section-24)
- [Importer une livraison et reprendre un brouillon](../../src/content/help/fr/kitchen/stock-management.mdx#section-25)
- [Relier les ingrédients aux recettes](../../src/content/help/fr/kitchen/stock-management.mdx#section-31)
- [Contrôler après une modification](../../src/content/help/fr/kitchen/stock-management.mdx#section-37)
- [Vérifier le stock prédéfini des articles](../../src/content/help/fr/kitchen/stock-management.mdx#carte-series-stock)
- [Identifier les variantes à préparer](../../src/content/help/fr/kitchen/stock-management.mdx#variant-position-preparation)
- [Consulter la traçabilité d’un ingrédient](../../src/content/help/fr/kitchen/stock-management.mdx#open-lot-register)

### [Fournisseurs et commandes d’achat](../../src/content/help/fr/kitchen/suppliers-and-purchases.mdx)

Identifiant : `suppliers-purchasing`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Gérer les produits fournisseurs](../../src/content/help/fr/kitchen/suppliers-and-purchases.mdx#supplier)
- [Transformer les besoins en commande d’achat](../../src/content/help/fr/kitchen/suppliers-and-purchases.mdx#needs)
- [Vérifier et envoyer la commande](../../src/content/help/fr/kitchen/suppliers-and-purchases.mdx#send)
- [Réceptionner ou annuler volontairement](../../src/content/help/fr/kitchen/suppliers-and-purchases.mdx#receive)

### [Scanner et vérifier les livraisons fournisseurs](../../src/content/help/fr/kitchen/delivery-note-import.mdx)

Identifiant : `delivery-import`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Capturer le document](../../src/content/help/fr/kitchen/delivery-note-import.mdx#capture)
- [Associer produits et unités](../../src/content/help/fr/kitchen/delivery-note-import.mdx#mapping)
- [Reprendre un brouillon](../../src/content/help/fr/kitchen/delivery-note-import.mdx#draft)
- [Confirmer une fois et vérifier le stock](../../src/content/help/fr/kitchen/delivery-note-import.mdx#confirm)
- [Identifier les lots après réception](../../src/content/help/fr/kitchen/delivery-note-import.mdx#open-lot-register)

### [Laboratoire de recettes et versions](../../src/content/help/fr/kitchen/recipe-lab.mdx)

Identifiant : `recipe-lab`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Démarrer ou importer une recette](../../src/content/help/fr/kitchen/recipe-lab.mdx#start)
- [Valider les ingrédients associés](../../src/content/help/fr/kitchen/recipe-lab.mdx#ingredients)
- [Affiner et vérifier le coût](../../src/content/help/fr/kitchen/recipe-lab.mdx#refine)
- [Valider une version vérifiée](../../src/content/help/fr/kitchen/recipe-lab.mdx#commit)

### [Compagnon Cuisine : préparation, service et clôture](../../src/content/help/fr/kitchen/companion.mdx)

Identifiant : `kitchen-companion`. Public : public. Disponibilité : available. Services : foodypos.

- [Préparer les objectifs de production](../../src/content/help/fr/kitchen/companion.mdx#production)
- [Consulter les priorités du service](../../src/content/help/fr/kitchen/companion.mdx#service)
- [Vérifier les ventes et clôturer](../../src/content/help/fr/kitchen/companion.mdx#closing)
- [Utiliser Siri si compatible](../../src/content/help/fr/kitchen/companion.mdx#siri)

### [Données cuisine et rapprochement des ventes](../../src/content/help/fr/kitchen/data-and-sales-links.mdx)

Identifiant : `kitchen-data`. Public : public. Disponibilité : available. Services : foodyadmin, foodypos.

- [Examiner la couverture des données](../../src/content/help/fr/kitchen/data-and-sales-links.mdx#inspect)
- [Corriger une correspondance de vente](../../src/content/help/fr/kitchen/data-and-sales-links.mdx#match)

### [Unités, politique de stock et disponibilité](../../src/content/help/fr/kitchen/units-and-stock-settings.mdx)

Identifiant : `stock-units-policy`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Gérer les unités de mesure](../../src/content/help/fr/kitchen/units-and-stock-settings.mdx#units)
- [Régler stock et disponibilité](../../src/content/help/fr/kitchen/units-and-stock-settings.mdx#policy)
- [Lire les quantités du bon compteur](../../src/content/help/fr/kitchen/units-and-stock-settings.mdx#carte-series-stock)

### [Tracer un lot de fabrication](../../src/content/help/fr/kitchen/lot-traceability.mdx)

Identifiant : `kitchen-lot-traceability`. Public : public. Disponibilité : local-release-unverified. Services : foodyadmin, foodyserver.

- [Enregistrer un lot reçu](../../src/content/help/fr/kitchen/lot-traceability.mdx#record-receipt)
- [Peser et enregistrer une fabrication](../../src/content/help/fr/kitchen/lot-traceability.mdx#record-run)
- [Retrouver un destinataire et imprimer le registre](../../src/content/help/fr/kitchen/lot-traceability.mdx#dispatch-report)

## menu

### [Articles, catégories et menus clients](../../src/content/help/fr/menu/categories-and-items.mdx)

Identifiant : `menu-categories-and-items`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb, foodypos, foodyowner.

- [Consulter la bibliothèque Articles](../../src/content/help/fr/menu/categories-and-items.mdx#section-1)
- [Rechercher, filtrer et choisir les colonnes](../../src/content/help/fr/menu/categories-and-items.mdx#filters)
- [Créer, modifier et effectuer des actions groupées](../../src/content/help/fr/menu/categories-and-items.mdx#edit)
- [Rendre un article visible aux clients](../../src/content/help/fr/menu/categories-and-items.mdx#section-2)
- [Choisir les groupes dans le brouillon de carte](../../src/content/help/fr/menu/categories-and-items.mdx#carte-series-stock)
- [Accès aux nouveaux réglages](../../src/content/help/fr/menu/categories-and-items.mdx#related-service-controls)
- [Changer la disponibilité depuis Articles](../../src/content/help/fr/menu/categories-and-items.mdx#library-availability)
- [Vérifier les choix conditionnels d’un article](../../src/content/help/fr/menu/categories-and-items.mdx#conditional-item-choices)
- [Parcourir la bibliothèque sur mobile](../../src/content/help/fr/menu/categories-and-items.mdx#mobile-terminal-pages)
- [Photos des produits](../../src/content/help/fr/menu/categories-and-items.mdx#product-photos)
- [Choisir une unité et un stock partagé ou par taille](../../src/content/help/fr/menu/categories-and-items.mdx#measured-stock-input)
- [Afficher et faire défiler l’éditeur de stock](../../src/content/help/fr/menu/categories-and-items.mdx#stock-editor-layout)
- [Choisir la source du stock et son profil](../../src/content/help/fr/menu/categories-and-items.mdx#availability-rule-in-stock-modal)
- [Créer et affecter un groupe depuis la fiche article](../../src/content/help/fr/menu/categories-and-items.mdx#groups-from-item)
- [Choisir les articles qui affichent le minimum](../../src/content/help/fr/menu/categories-and-items.mdx#shared-web-price-display)

### [Créer un article du menu, étape par étape](../../src/content/help/fr/menu/creating-a-menu-item.mdx)

Identifiant : `menu-creating-a-menu-item`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb, foodypos.

- [Vérifier les accès et ouvrir l’éditeur](../../src/content/help/fr/menu/creating-a-menu-item.mdx#section-1)
- [Informations de l’article et photos](../../src/content/help/fr/menu/creating-a-menu-item.mdx#section-3)
- [Statut, Catégories et Cartes](../../src/content/help/fr/menu/creating-a-menu-item.mdx#section-6)
- [Prix et variantes](../../src/content/help/fr/menu/creating-a-menu-item.mdx#section-7)
- [Personnalisations et autres sections](../../src/content/help/fr/menu/creating-a-menu-item.mdx#section-10)
- [Autoriser une note du client](../../src/content/help/fr/menu/creating-a-menu-item.mdx#item-customer-note)
- [Enregistrer, puis compléter la recette](../../src/content/help/fr/menu/creating-a-menu-item.mdx#section-11)
- [Vérifier l’affichage et résoudre une absence](../../src/content/help/fr/menu/creating-a-menu-item.mdx#section-12)
- [Ajouter un article enregistré à une carte publiée](../../src/content/help/fr/menu/creating-a-menu-item.mdx#carte-series-stock)
- [Accès aux nouveaux réglages](../../src/content/help/fr/menu/creating-a-menu-item.mdx#related-service-controls)
- [Changer la disponibilité depuis Articles](../../src/content/help/fr/menu/creating-a-menu-item.mdx#library-availability)
- [Vérifier les choix conditionnels d’un article](../../src/content/help/fr/menu/creating-a-menu-item.mdx#conditional-item-choices)
- [Parcourir la bibliothèque sur mobile](../../src/content/help/fr/menu/creating-a-menu-item.mdx#mobile-terminal-pages)
- [Créer et affecter un groupe depuis la fiche article](../../src/content/help/fr/menu/creating-a-menu-item.mdx#groups-from-item)
- [Séparer fabrication et produits déjà prêts](../../src/content/help/fr/menu/creating-a-menu-item.mdx#prepared-product-stock)
- [Afficher seulement le prix d’entrée sur le site](../../src/content/help/fr/menu/creating-a-menu-item.mdx#web-starting-price)

### [Configurer les ingrédients et portions](../../src/content/help/fr/menu/ingredients-and-portions.mdx)

Identifiant : `menu-ingredients-and-portions`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb, foodypos.

- [Ouvrir la recette dans l’éditeur continu](../../src/content/help/fr/menu/ingredients-and-portions.mdx#section-1)
- [Ajouter une matière première ou une préparation](../../src/content/help/fr/menu/ingredients-and-portions.mdx#section-2)
- [Saisir la quantité pour une portion](../../src/content/help/fr/menu/ingredients-and-portions.mdx#section-4)
- [Définir les quantités par taille](../../src/content/help/fr/menu/ingredients-and-portions.mdx#section-7)
- [Préremplir et contrôler les cellules](../../src/content/help/fr/menu/ingredients-and-portions.mdx#section-11)
- [Vérifier unités, coût et modificateurs](../../src/content/help/fr/menu/ingredients-and-portions.mdx#section-13)
- [Enregistrer et reprendre après une erreur](../../src/content/help/fr/menu/ingredients-and-portions.mdx#section-19)
- [Capacité des recettes et quotas de vente par série](../../src/content/help/fr/menu/ingredients-and-portions.mdx#carte-series-stock)
- [Accès aux nouveaux réglages](../../src/content/help/fr/menu/ingredients-and-portions.mdx#related-service-controls)
- [Changer la disponibilité depuis Articles](../../src/content/help/fr/menu/ingredients-and-portions.mdx#library-availability)
- [Vérifier les choix conditionnels d’un article](../../src/content/help/fr/menu/ingredients-and-portions.mdx#conditional-item-choices)
- [Parcourir la bibliothèque sur mobile](../../src/content/help/fr/menu/ingredients-and-portions.mdx#mobile-terminal-pages)

### [Menus, cartes & groupes (ce que voient les clients)](../../src/content/help/fr/menu/menus-and-groups.mdx)

Identifiant : `menu-menus-and-groups`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb, foodypos.

- [Qu'est-ce que c'est ?](../../src/content/help/fr/menu/menus-and-groups.mdx#section-1)
- [La structure](../../src/content/help/fr/menu/menus-and-groups.mdx#section-2)
- [Vérifier les onglets des cartes sur le site](../../src/content/help/fr/menu/menus-and-groups.mdx#public-menu-tabs)
- [Préparer, enregistrer et publier une carte](../../src/content/help/fr/menu/menus-and-groups.mdx#section-3)
- [Choisir des articles avec photos et filtres](../../src/content/help/fr/menu/menus-and-groups.mdx#draft-item-picker)
- [Où ça se vend : en ligne ou en caisse](../../src/content/help/fr/menu/menus-and-groups.mdx#section-4)
- [Quand ça se vend : horaires de disponibilité](../../src/content/help/fr/menu/menus-and-groups.mdx#section-5)
- [Le lien avec la disponibilité](../../src/content/help/fr/menu/menus-and-groups.mdx#section-6)
- [Contrôler la publication](../../src/content/help/fr/menu/menus-and-groups.mdx#section-7)
- [Publier la même carte pour une nouvelle série](../../src/content/help/fr/menu/menus-and-groups.mdx#publish-unchanged-series)
- [Quitter et résoudre un conflit](../../src/content/help/fr/menu/menus-and-groups.mdx#draft-leave-and-conflict)
- [Préparer le stock d’une nouvelle série](../../src/content/help/fr/menu/menus-and-groups.mdx#series-sale-stock)
- [Utiliser le tableau et les actions des articles](../../src/content/help/fr/menu/menus-and-groups.mdx#table-actions)
- [Changer la disponibilité et lire l’historique](../../src/content/help/fr/menu/menus-and-groups.mdx#contextual-availability)
- [Consulter uniquement l’historique des stocks](../../src/content/help/fr/menu/menus-and-groups.mdx#sale-stock-history-page)
- [Changer la disponibilité depuis Articles](../../src/content/help/fr/menu/menus-and-groups.mdx#library-availability)
- [Vérifier les choix conditionnels d’un article](../../src/content/help/fr/menu/menus-and-groups.mdx#conditional-item-choices)
- [Parcourir la bibliothèque sur mobile](../../src/content/help/fr/menu/menus-and-groups.mdx#mobile-terminal-pages)
- [Choisir une unité et un stock partagé ou par taille](../../src/content/help/fr/menu/menus-and-groups.mdx#measured-stock-input)
- [Afficher et faire défiler l’éditeur de stock](../../src/content/help/fr/menu/menus-and-groups.mdx#stock-editor-layout)
- [Choisir la source du stock et son profil](../../src/content/help/fr/menu/menus-and-groups.mdx#availability-rule-in-stock-modal)
- [Créer et affecter un groupe depuis la fiche article](../../src/content/help/fr/menu/menus-and-groups.mdx#groups-from-item)

### [Sous-groupes de carte](../../src/content/help/fr/menu/subgroups.mdx)

Identifiant : `menu-subgroups`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb, foodypos.

- [Créer et publier un sous-groupe](../../src/content/help/fr/menu/subgroups.mdx#group-hierarchy)
- [Parcourir les sous-groupes sur Commander](../../src/content/help/fr/menu/subgroups.mdx#order-page-subgroups)
- [Disposer les tuiles de sous-groupes en caisse](../../src/content/help/fr/menu/subgroups.mdx#pos-group-layout)
- [Importer une image de groupe ou de tuile caisse](../../src/content/help/fr/menu/subgroups.mdx#group-and-pos-images)

### [Variantes et tailles](../../src/content/help/fr/menu/variants-and-sizes.mdx)

Identifiant : `menu-variants-and-sizes`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb, foodypos.

- [Comprendre le prix et la portion](../../src/content/help/fr/menu/variants-and-sizes.mdx#section-1)
- [Ajouter et enregistrer les variantes](../../src/content/help/fr/menu/variants-and-sizes.mdx#section-2)
- [Disponibilité, ordre et lignes réservées aux combos](../../src/content/help/fr/menu/variants-and-sizes.mdx#section-7)
- [Réutiliser un groupe enregistré](../../src/content/help/fr/menu/variants-and-sizes.mdx#section-8)
- [Relier les tailles à la recette](../../src/content/help/fr/menu/variants-and-sizes.mdx#section-10)
- [Contrôler après enregistrement](../../src/content/help/fr/menu/variants-and-sizes.mdx#section-14)
- [Suivre les stocks par taille et par série](../../src/content/help/fr/menu/variants-and-sizes.mdx#carte-series-stock)
- [Accès aux nouveaux réglages](../../src/content/help/fr/menu/variants-and-sizes.mdx#related-service-controls)
- [Changer la disponibilité depuis Articles](../../src/content/help/fr/menu/variants-and-sizes.mdx#library-availability)
- [Vérifier les choix conditionnels d’un article](../../src/content/help/fr/menu/variants-and-sizes.mdx#conditional-item-choices)
- [Configurer les options d’un Number Cake](../../src/content/help/fr/menu/variants-and-sizes.mdx#conditional-positions)
- [Vérifier les choix et retrouver une configuration valide](../../src/content/help/fr/menu/variants-and-sizes.mdx#conditional-positions-check)
- [Choisir une variante sur mobile](../../src/content/help/fr/menu/variants-and-sizes.mdx#mobile-terminal)
- [Parcourir la bibliothèque sur mobile](../../src/content/help/fr/menu/variants-and-sizes.mdx#mobile-terminal-pages)
- [Choisir si une option est obligatoire](../../src/content/help/fr/menu/variants-and-sizes.mdx#option-choice-requirement)
- [Vérifier le prix selon la taille](../../src/content/help/fr/menu/variants-and-sizes.mdx#lowest-option-price)

### [Modificateurs et règles de sélection](../../src/content/help/fr/menu/modifiers.mdx)

Identifiant : `menu-modifiers`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb, foodypos.

- [Créer un groupe réutilisable](../../src/content/help/fr/menu/modifiers.mdx#group)
- [Afficher les opérateurs en caisse](../../src/content/help/fr/menu/modifiers.mdx#pos-quick-customization)
- [Définir les suppléments de prix](../../src/content/help/fr/menu/modifiers.mdx#pricing)
- [Associer les groupes aux articles](../../src/content/help/fr/menu/modifiers.mdx#link)
- [Configurer les précisions client](../../src/content/help/fr/menu/modifiers.mdx#notes)
- [Choix communs et publication de la carte](../../src/content/help/fr/menu/modifiers.mdx#carte-series-stock)
- [Accès aux nouveaux réglages](../../src/content/help/fr/menu/modifiers.mdx#related-service-controls)
- [Changer la disponibilité depuis Articles](../../src/content/help/fr/menu/modifiers.mdx#library-availability)
- [Conditionner les véritables modificateurs](../../src/content/help/fr/menu/modifiers.mdx#conditional-positions)
- [Demander une seule saveur pour un gâteau](../../src/content/help/fr/menu/modifiers.mdx#one-cake-flavour)
- [Choisir la couleur d’un modificateur en cuisine](../../src/content/help/fr/menu/modifiers.mdx#kitchen-option-color)

### [Importer un catalogue et gérer les images](../../src/content/help/fr/menu/import-and-images.mdx)

Identifiant : `catalog-import`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Choisir la source](../../src/content/help/fr/menu/import-and-images.mdx#input)
- [Vérifier les articles extraits](../../src/content/help/fr/menu/import-and-images.mdx#review)
- [Enregistrer et placer dans les groupes](../../src/content/help/fr/menu/import-and-images.mdx#commit)
- [Téléverser ou générer une image](../../src/content/help/fr/menu/import-and-images.mdx#images)

### [Combos et formules configurables](../../src/content/help/fr/menu/combos.mdx)

Identifiant : `combos`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb, foodypos.

- [Définir les étapes de la formule](../../src/content/help/fr/menu/combos.mdx#steps)
- [Réutiliser une taille du catalogue dans plusieurs articles](../../src/content/help/fr/menu/combos.mdx#shared-catalogue-sizes)
- [Vérifier une étape sans choix disponible](../../src/content/help/fr/menu/combos.mdx#unavailable-choices)
- [Vérifier le prix de la formule](../../src/content/help/fr/menu/combos.mdx#price)
- [Prendre une commande combo](../../src/content/help/fr/menu/combos.mdx#order)
- [Faire une exception de formule sur une commande](../../src/content/help/fr/menu/combos.mdx#internal-combo-substitution)
- [Composer une formule sur le site du restaurant](../../src/content/help/fr/menu/combos.mdx#website-composition)

### [Bibliothèque de remises du personnel](../../src/content/help/fr/menu/pos-discounts.mdx)

Identifiant : `pos-discount-library`. Public : public. Disponibilité : available. Services : foodyadmin, foodypos.

- [Créer une remise nommée](../../src/content/help/fr/menu/pos-discounts.mdx#definition)
- [Appliquer avec autorisation](../../src/content/help/fr/menu/pos-discounts.mdx#apply)
- [Distinguer les codes en ligne](../../src/content/help/fr/menu/pos-discounts.mdx#distinction)

### [Gérer les photos des produits](../../src/content/help/fr/menu/product-photos.mdx)

Identifiant : `menu-product-photos`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb.

- [Ajouter plusieurs photos](../../src/content/help/fr/menu/product-photos.mdx#add-photos)
- [Choisir la photo principale ou supprimer une photo](../../src/content/help/fr/menu/product-photos.mdx#cover-and-removal)
- [Parcourir la galerie sur le site client](../../src/content/help/fr/menu/product-photos.mdx#view-on-website)
- [Reprendre après un échec d’envoi ou d’enregistrement](../../src/content/help/fr/menu/product-photos.mdx#recover-upload)

## orders

### [Gérer les commandes](../../src/content/help/fr/orders/managing-orders.mdx)

Identifiant : `orders-managing-orders`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos, foodyowner.

- [Consulter les additions ouvertes sur iPad](../../src/content/help/fr/orders/managing-orders.mdx#ipad-open-checks)
- [Ouvrir une commande dans Menu sans fusionner les paiements QR](../../src/content/help/fr/orders/managing-orders.mdx#open-saved-order-in-menu)
- [Ouvrir la commande liée à une transaction](../../src/content/help/fr/orders/managing-orders.mdx#open-order-from-transaction)
- [Encaisser le solde restant](../../src/content/help/fr/orders/managing-orders.mdx#collect-remaining-balance)
- [Rembourser ou annuler un paiement en ligne Verifone](../../src/content/help/fr/orders/managing-orders.mdx#verifone-admin-money-operations)
- [Vérifier le plafond de préautorisation au poids](../../src/content/help/fr/orders/managing-orders.mdx#weight-hold-margin)
- [Qu'est-ce que c'est ?](../../src/content/help/fr/orders/managing-orders.mdx#section-1)
- [Comment ça marche (simplement)](../../src/content/help/fr/orders/managing-orders.mdx#section-2)
- [Le flux d’une commande](../../src/content/help/fr/orders/managing-orders.mdx#section-3)
- [Bon à savoir](../../src/content/help/fr/orders/managing-orders.mdx#section-4)
- [Voir la pièce jointe WhatsApp](../../src/content/help/fr/orders/managing-orders.mdx#whatsapp-attachment-review)
- [Vérifier le rappel de livraison calculé](../../src/content/help/fr/orders/managing-orders.mdx#route-delivery-window)
- [Ajouter des articles depuis la librairie](../../src/content/help/fr/orders/managing-orders.mdx#staff-order-library)
- [Faire une exception de formule sur une commande](../../src/content/help/fr/orders/managing-orders.mdx#internal-combo-substitution)
- [Attendre le paiement au comptoir avant la cuisine](../../src/content/help/fr/orders/managing-orders.mdx#counter-terminal-payment-before-kitchen)
- [Comprendre le stock après modification de commande](../../src/content/help/fr/orders/managing-orders.mdx#carte-series-stock)
- [Choisir le mode d’envoi du rappel](../../src/content/help/fr/orders/managing-orders.mdx#delivery-reminder-review-and-send)
- [Actualiser les coordonnées du livreur](../../src/content/help/fr/orders/managing-orders.mdx#courier-contact-profile)
- [Reprendre une livraison après un départ de test](../../src/content/help/fr/orders/managing-orders.mdx#delivery-test-departure-recovery)
- [Vérifier les choix conditionnels d’un article](../../src/content/help/fr/orders/managing-orders.mdx#conditional-item-choices)
- [Suivre toutes les commandes enregistrées entre caisse et Admin](../../src/content/help/fr/orders/managing-orders.mdx#all-channel-order-tracking)
- [Retrouver une vente caisse après paiement](../../src/content/help/fr/orders/managing-orders.mdx#paid-counter-orders)
- [Sélectionner des commandes et choisir une action](../../src/content/help/fr/orders/managing-orders.mdx#unified-order-whatsapp-selection)
- [Naviguer dans une vente mobile](../../src/content/help/fr/orders/managing-orders.mdx#mobile-terminal)
- [Image du modèle WhatsApp](../../src/content/help/fr/orders/managing-orders.mdx#meta-template-image-preview)
- [Choisir le destinataire WhatsApp du client](../../src/content/help/fr/orders/managing-orders.mdx#customer-whatsapp-recipient)
- [Afficher automatiquement la série actuelle](../../src/content/help/fr/orders/managing-orders.mdx#weekly-series-rollover)
- [Séparer paiement, préparation et remise](../../src/content/help/fr/orders/managing-orders.mdx#order-lifecycle-guide)
- [Finaliser une commande interne](../../src/content/help/fr/orders/managing-orders.mdx#internal-order-finalization)
- [Corriger l’adresse d’une commande existante](../../src/content/help/fr/orders/managing-orders.mdx#correct-delivery-address)
- [Vérifier les confirmations indépendantes](../../src/content/help/fr/orders/managing-orders.mdx#independent-lifecycle-confirmations)
- [Accepter une commande programmée avant sa date](../../src/content/help/fr/orders/managing-orders.mdx#accept-scheduled-order)
- [Commandes événement depuis le parcours habituel](../../src/content/help/fr/orders/managing-orders.mdx#event-orders)
- [Terminal carte par défaut](../../src/content/help/fr/orders/managing-orders.mdx#physical-card-destination)
- [Accès commercial en développement](../../src/content/help/fr/orders/managing-orders.mdx#versioned-commercial-access)
- [Retrouver une ancienne commande de tournée de vente](../../src/content/help/fr/orders/managing-orders.mdx#retired-sales-tour-filter)

### [Créer une commande sur iPhone](../../src/content/help/fr/orders/create-on-iphone.mdx)

Identifiant : `orders-create-on-iphone`. Public : public. Disponibilité : published. Services : foodyserver, foodyowner.

- [Créer une commande à la main sur iPhone](../../src/content/help/fr/orders/create-on-iphone.mdx#iphone-create-internal-order)
- [Passer une commande interne](../../src/content/help/fr/orders/create-on-iphone.mdx#iphone-order-in-chat)
- [Modifier et suivre une commande sur iPhone](../../src/content/help/fr/orders/create-on-iphone.mdx#iphone-manage-order)

### [Types de commandes et remise](../../src/content/help/fr/orders/order-types.mdx)

Identifiant : `order-types`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb, foodypos.

- [Encaisser les espèces selon le type de commande](../../src/content/help/fr/orders/order-types.mdx#pos-cash-by-order-type)
- [Vérifier le plafond de préautorisation au poids](../../src/content/help/fr/orders/order-types.mdx#weight-hold-margin)
- [Sur place et tables](../../src/content/help/fr/orders/order-types.mdx#dine-in)
- [Retrait](../../src/content/help/fr/orders/order-types.mdx#pickup)
- [Livraison](../../src/content/help/fr/orders/order-types.mdx#delivery)
- [Commandes planifiées et séries](../../src/content/help/fr/orders/order-types.mdx#scheduled)
- [Choisir la pièce jointe d’une étape](../../src/content/help/fr/orders/order-types.mdx#whatsapp-stage-attachment)
- [Suivre le départ d’une livraison affectée](../../src/content/help/fr/orders/order-types.mdx#courier-departure-sync)
- [Faire une exception de formule sur une commande](../../src/content/help/fr/orders/order-types.mdx#internal-combo-substitution)
- [Attendre le paiement au comptoir avant la cuisine](../../src/content/help/fr/orders/order-types.mdx#counter-terminal-payment-before-kitchen)
- [Utiliser le stock de la série d’origine](../../src/content/help/fr/orders/order-types.mdx#carte-series-stock)
- [Coordonnées du personnel et destination du livreur](../../src/content/help/fr/orders/order-types.mdx#staff-contact-and-courier-defaults)
- [Reprendre une livraison après un départ de test](../../src/content/help/fr/orders/order-types.mdx#delivery-test-departure-recovery)
- [Vérifier les choix conditionnels d’un article](../../src/content/help/fr/orders/order-types.mdx#conditional-item-choices)
- [Ouvrir une addition sur place sans table](../../src/content/help/fr/orders/order-types.mdx#pos-tableless-dine-in)
- [Choisir le traitement de toute l’addition POS](../../src/content/help/fr/orders/order-types.mdx#pos-whole-check)
- [Commencer une vente sur place sans demande de traitement](../../src/content/help/fr/orders/order-types.mdx#default-onsite-without-prompt)
- [Donner une consigne de préparation différente à un article](../../src/content/help/fr/orders/order-types.mdx#pos-item-method)
- [Changer le service d’un brouillon non affecté](../../src/content/help/fr/orders/order-types.mdx#pos-change-draft)
- [Garder le contexte client privé sur l’addition](../../src/content/help/fr/orders/order-types.mdx#pos-private-guest-context)
- [Piloter manuellement les commandes hebdomadaires](../../src/content/help/fr/orders/order-types.mdx#manual-weekly-ordering)
- [Vérifier l’avancement selon le type de commande](../../src/content/help/fr/orders/order-types.mdx#operational-progress-by-type)
- [Intégration du panier préparé Sumit](../../src/content/help/fr/orders/order-types.mdx#prepared-sumit-checkout-integration)
- [Vérifier les confirmations indépendantes](../../src/content/help/fr/orders/order-types.mdx#independent-lifecycle-confirmations)
- [Tester la date de passage d’une commande](../../src/content/help/fr/orders/order-types.mdx#ordering-simulation-clock)
- [Respecter un encaissement carte en cours](../../src/content/help/fr/orders/order-types.mdx#card-collection-recovery)
- [Accès commercial en développement](../../src/content/help/fr/orders/order-types.mdx#versioned-commercial-access)
- [Identifier la date du service](../../src/content/help/fr/orders/order-types.mdx#order-and-handover-dates)

### [Prendre une commande sur la caisse](../../src/content/help/fr/orders/taking-an-order-pos.mdx)

Identifiant : `pos-order-entry`. Public : public. Disponibilité : available. Services : foodyserver, foodypos.

- [Confirmer le mode et les coordonnées de toute l’addition](../../src/content/help/fr/orders/taking-an-order-pos.mdx#whole-check-contact)
- [Préparer cette caisse pour les espèces](../../src/content/help/fr/orders/taking-an-order-pos.mdx#cash-drawer-before-collection)
- [Vérifier le plafond de préautorisation au poids](../../src/content/help/fr/orders/taking-an-order-pos.mdx#weight-hold-margin)
- [Ouvrir la bonne addition](../../src/content/help/fr/orders/taking-an-order-pos.mdx#start)
- [Ajouter et personnaliser les articles](../../src/content/help/fr/orders/taking-an-order-pos.mdx#add)
- [Affecter places et services](../../src/content/help/fr/orders/taking-an-order-pos.mdx#seat-course)
- [Envoyer et vérifier la préparation](../../src/content/help/fr/orders/taking-an-order-pos.mdx#send)
- [Vérifier où en est un plat à table](../../src/content/help/fr/orders/taking-an-order-pos.mdx#open-check-kitchen-progress)
- [Reprendre ou encaisser](../../src/content/help/fr/orders/taking-an-order-pos.mdx#resume)
- [Choisir la pièce jointe d’une étape](../../src/content/help/fr/orders/taking-an-order-pos.mdx#whatsapp-stage-attachment)
- [Suivre le départ d’une livraison affectée](../../src/content/help/fr/orders/taking-an-order-pos.mdx#courier-departure-sync)
- [Faire une exception de formule sur une commande](../../src/content/help/fr/orders/taking-an-order-pos.mdx#internal-combo-substitution)
- [Attendre le paiement au comptoir avant la cuisine](../../src/content/help/fr/orders/taking-an-order-pos.mdx#counter-terminal-payment-before-kitchen)
- [Utiliser la carte publiée et le stock en direct](../../src/content/help/fr/orders/taking-an-order-pos.mdx#carte-series-stock)
- [Coordonnées du personnel et destination du livreur](../../src/content/help/fr/orders/taking-an-order-pos.mdx#staff-contact-and-courier-defaults)
- [Reprendre une livraison après un départ de test](../../src/content/help/fr/orders/taking-an-order-pos.mdx#delivery-test-departure-recovery)
- [Vérifier les choix conditionnels d’un article](../../src/content/help/fr/orders/taking-an-order-pos.mdx#conditional-item-choices)
- [Prendre une commande sur le terminal mobile](../../src/content/help/fr/orders/taking-an-order-pos.mdx#mobile-terminal)
- [Retrouver un brouillon non envoyé après redémarrage](../../src/content/help/fr/orders/taking-an-order-pos.mdx#resume-local-draft)
- [Intégration du panier préparé Sumit](../../src/content/help/fr/orders/taking-an-order-pos.mdx#prepared-sumit-checkout-integration)
- [Laisser une option facultative vide](../../src/content/help/fr/orders/taking-an-order-pos.mdx#option-choice-requirement)
- [Vérifier les confirmations indépendantes](../../src/content/help/fr/orders/taking-an-order-pos.mdx#independent-lifecycle-confirmations)
- [Respecter un encaissement carte en cours](../../src/content/help/fr/orders/taking-an-order-pos.mdx#card-collection-recovery)
- [Accès commercial en développement](../../src/content/help/fr/orders/taking-an-order-pos.mdx#versioned-commercial-access)
- [Retrouver une commande planifiée en caisse](../../src/content/help/fr/orders/taking-an-order-pos.mdx#scheduled-local-week)

### [Consulter et modifier une commande](../../src/content/help/fr/orders/order-details.mdx)

Identifiant : `order-detail`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb.

- [Encaisser le solde restant](../../src/content/help/fr/orders/order-details.mdx#collect-remaining-balance)
- [Rembourser ou annuler un paiement en ligne Verifone](../../src/content/help/fr/orders/order-details.mdx#verifone-admin-money-operations)
- [Retrouver la bonne commande](../../src/content/help/fr/orders/order-details.mdx#filter)
- [Créer une commande du personnel](../../src/content/help/fr/orders/order-details.mdx#create)
- [Modifier les informations enregistrées](../../src/content/help/fr/orders/order-details.mdx#edit)
- [Accepter, préparer et remettre](../../src/content/help/fr/orders/order-details.mdx#status)
- [Envoyer volontairement les messages client](../../src/content/help/fr/orders/order-details.mdx#communications)
- [Voir la pièce jointe WhatsApp](../../src/content/help/fr/orders/order-details.mdx#whatsapp-attachment-review)
- [Ajouter des articles depuis la librairie](../../src/content/help/fr/orders/order-details.mdx#article-library)
- [Vérifier le rappel de livraison calculé](../../src/content/help/fr/orders/order-details.mdx#route-delivery-window)
- [Faire une exception de formule sur une commande](../../src/content/help/fr/orders/order-details.mdx#internal-combo-substitution)
- [Retrouver le mouvement de stock d’origine](../../src/content/help/fr/orders/order-details.mdx#stock-provenance)
- [Choisir le mode d’envoi du rappel](../../src/content/help/fr/orders/order-details.mdx#delivery-reminder-review-and-send)
- [Conserver les choix de variante de la commande](../../src/content/help/fr/orders/order-details.mdx#variant-position-order)
- [Envoyer un message WhatsApp pour une ou plusieurs commandes](../../src/content/help/fr/orders/order-details.mdx#unified-order-whatsapp)
- [Image du modèle WhatsApp](../../src/content/help/fr/orders/order-details.mdx#meta-template-image-preview)
- [Choisir le destinataire WhatsApp du client](../../src/content/help/fr/orders/order-details.mdx#customer-whatsapp-recipient)
- [Commandes préparées avec Sumit](../../src/content/help/fr/orders/order-details.mdx#prepared-sumit-internal-orders)
- [Utiliser les espèces avec garantie bancaire facultative](../../src/content/help/fr/orders/order-details.mdx#stancer-cash-guarantee)
- [Confirmer l’horaire d’une livraison de zone](../../src/content/help/fr/orders/order-details.mdx#confirm-zone-delivery-time)
- [Laisser une option facultative vide](../../src/content/help/fr/orders/order-details.mdx#option-choice-requirement)
- [Vérifier les confirmations indépendantes](../../src/content/help/fr/orders/order-details.mdx#independent-lifecycle-confirmations)
- [Commandes événement depuis le parcours habituel](../../src/content/help/fr/orders/order-details.mdx#event-orders)
- [Avancer et revenir dans la finalisation](../../src/content/help/fr/orders/order-details.mdx#manual-order-steps)

### [Calendrier du restaurant et exceptions](../../src/content/help/fr/orders/calendar.mdx)

Identifiant : `calendar`. Public : public. Disponibilité : available. Services : foodyadmin, foodypos.

- [Examiner une date](../../src/content/help/fr/orders/calendar.mdx#browse)
- [Ajouter ou modifier une exception](../../src/content/help/fr/orders/calendar.mdx#exceptions)
- [Retirer une exception obsolète](../../src/content/help/fr/orders/calendar.mdx#remove)
- [Vérifier la date locale du restaurant](../../src/content/help/fr/orders/calendar.mdx#restaurant-local-calendar)

### [Précommandes, créneaux et séries](../../src/content/help/fr/orders/preorders-and-batches.mdx)

Identifiant : `preorders`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb, foodypos.

- [Choisir la politique de prise de commande](../../src/content/help/fr/orders/preorders-and-batches.mdx#policy)
- [Configurer les créneaux](../../src/content/help/fr/orders/preorders-and-batches.mdx#slots)
- [Configurer une série](../../src/content/help/fr/orders/preorders-and-batches.mdx#batch)
- [Vérifier paiement et exceptions produits](../../src/content/help/fr/orders/preorders-and-batches.mdx#prepayment)
- [Afficher automatiquement la série actuelle](../../src/content/help/fr/orders/preorders-and-batches.mdx#weekly-series-rollover)
- [Piloter manuellement les commandes hebdomadaires](../../src/content/help/fr/orders/preorders-and-batches.mdx#manual-weekly-ordering)
- [Simuler une commande](../../src/content/help/fr/orders/preorders-and-batches.mdx#simulate-order)
- [Combiner préparation, stock prêt et livraison](../../src/content/help/fr/orders/preorders-and-batches.mdx#product-stock-and-zone-deadlines)
- [Reporter un jour d’une série](../../src/content/help/fr/orders/preorders-and-batches.mdx#move-one-series-day)

### [Quantités de production et préparation des colis](../../src/content/help/fr/orders/production-planning.mdx)

Identifiant : `production`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Choisir la date de service](../../src/content/help/fr/orders/production-planning.mdx#scope)
- [Vérifier quantités et portions](../../src/content/help/fr/orders/production-planning.mdx#quantities)
- [Retrouver la dernière vue du plan](../../src/content/help/fr/orders/production-planning.mdx#production-views)
- [Modifier la disponibilité d’un article depuis le plan](../../src/content/help/fr/orders/production-planning.mdx#production-item-availability)
- [Préparer les colis clients](../../src/content/help/fr/orders/production-planning.mdx#packing)
- [Commandes événement depuis le parcours habituel](../../src/content/help/fr/orders/production-planning.mdx#event-orders)
- [Choisir la production lors d’une commande manuelle](../../src/content/help/fr/orders/production-planning.mdx#manual-order-production-choice)
- [Ouvrir la production d’un jour de remise](../../src/content/help/fr/orders/production-planning.mdx#production-handover-day)
- [Ouvrir le registre de traçabilité](../../src/content/help/fr/orders/production-planning.mdx#open-lot-register)

### [Partager et regrouper les additions](../../src/content/help/fr/orders/split-bills.mdx)

Identifiant : `pos-check-split`. Public : public. Disponibilité : available. Services : foodyserver, foodypos.

- [Débloquer un fractionnement après un paiement non confirmé](../../src/content/help/fr/orders/split-bills.mdx#pending-payment-recovery)
- [Encaisser une addition partagée en espèces](../../src/content/help/fr/orders/split-bills.mdx#split-cash-collection)
- [Répartir couverts ou articles](../../src/content/help/fr/orders/split-bills.mdx#allocation)
- [Partager les articles sélectionnés](../../src/content/help/fr/orders/split-bills.mdx#share)
- [Regrouper les fractions enregistrées](../../src/content/help/fr/orders/split-bills.mdx#combine)
- [Vérifier les variantes du détail à répartir](../../src/content/help/fr/orders/split-bills.mdx#variant-position-details)
- [Vérifier les confirmations indépendantes](../../src/content/help/fr/orders/split-bills.mdx#independent-lifecycle-confirmations)

### [Déplacer, fusionner et transférer les articles](../../src/content/help/fr/orders/move-and-merge-bills.mdx)

Identifiant : `pos-check-move`. Public : public. Disponibilité : available. Services : foodyserver, foodypos.

- [Déplacer une addition sans doubler les espèces](../../src/content/help/fr/orders/move-and-merge-bills.mdx#move-payment-boundary)
- [Déplacer une addition](../../src/content/help/fr/orders/move-and-merge-bills.mdx#move)
- [Fusionner des additions occupées](../../src/content/help/fr/orders/move-and-merge-bills.mdx#merge)
- [Transférer des articles enregistrés](../../src/content/help/fr/orders/move-and-merge-bills.mdx#transfer)
- [Choisir l’addition sur le terminal](../../src/content/help/fr/orders/move-and-merge-bills.mdx#terminal-check-selection)
- [Vérifier les confirmations indépendantes](../../src/content/help/fr/orders/move-and-merge-bills.mdx#independent-lifecycle-confirmations)

### [Couverts, services, attente et envoi cuisine](../../src/content/help/fr/orders/courses-and-kitchen-release.mdx)

Identifiant : `pos-courses`. Public : public. Disponibilité : available. Services : foodyserver, foodypos.

- [Séparer envoi cuisine et encaissement espèces](../../src/content/help/fr/orders/courses-and-kitchen-release.mdx#course-vs-cash-status)
- [Affecter couverts et services](../../src/content/help/fr/orders/courses-and-kitchen-release.mdx#seats)
- [Mettre en attente ou lancer un service](../../src/content/help/fr/orders/courses-and-kitchen-release.mdx#release)
- [Répéter des plats comme nouvelle vente](../../src/content/help/fr/orders/courses-and-kitchen-release.mdx#repeat)
- [Piloter les services sur mobile](../../src/content/help/fr/orders/courses-and-kitchen-release.mdx#mobile-terminal)
- [Vérifier les confirmations indépendantes](../../src/content/help/fr/orders/courses-and-kitchen-release.mdx#independent-lifecycle-confirmations)

### [Remise, offert et annulation](../../src/content/help/fr/orders/discount-comp-void.mdx)

Identifiant : `pos-comp-void`. Public : public. Disponibilité : available. Services : foodyserver, foodypos.

- [Ne pas modifier les lignes d’une commande QR consultée](../../src/content/help/fr/orders/discount-comp-void.mdx#saved-qr-read-only-lines)
- [Commandes historiques en lecture seule](../../src/content/help/fr/orders/discount-comp-void.mdx#historical-order-read-only)
- [Appliquer une remise](../../src/content/help/fr/orders/discount-comp-void.mdx#discount)
- [Offrir ou retirer un offert](../../src/content/help/fr/orders/discount-comp-void.mdx#comp)
- [Annuler un plat avec motif](../../src/content/help/fr/orders/discount-comp-void.mdx#void)
- [Attendre le paiement au comptoir avant la cuisine](../../src/content/help/fr/orders/discount-comp-void.mdx#counter-terminal-payment-before-kitchen)
- [Vérifier les choix conditionnels d’un article](../../src/content/help/fr/orders/discount-comp-void.mdx#conditional-item-choices)
- [Accéder aux options sur mobile](../../src/content/help/fr/orders/discount-comp-void.mdx#mobile-terminal)
- [Vérifier l’addition avant une correction](../../src/content/help/fr/orders/discount-comp-void.mdx#uncertain-intent-and-operational-facts)
- [Vérifier les confirmations indépendantes](../../src/content/help/fr/orders/discount-comp-void.mdx#independent-lifecycle-confirmations)
- [Respecter un encaissement carte en cours](../../src/content/help/fr/orders/discount-comp-void.mdx#card-collection-recovery)

### [Addition, paiement, préparation et remise](../../src/content/help/fr/orders/payment-preparation-and-handoff.mdx)

Identifiant : `order-lifecycle`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb, foodypos.

- [Distinguer addition, paiement, préparation et remise](../../src/content/help/fr/orders/payment-preparation-and-handoff.mdx#order-lifecycle-axes)
- [Lire les montants enregistrés](../../src/content/help/fr/orders/payment-preparation-and-handoff.mdx#recorded-money-summary)
- [Vérifier la préparation réelle](../../src/content/help/fr/orders/payment-preparation-and-handoff.mdx#convergent-preparation)
- [Confirmer une remise par quantité](../../src/content/help/fr/orders/payment-preparation-and-handoff.mdx#quantity-handoff-review)
- [Séparer la remise au livreur et la livraison](../../src/content/help/fr/orders/payment-preparation-and-handoff.mdx#courier-handoff-and-delivery)
- [Clôturer la bonne portée commerciale](../../src/content/help/fr/orders/payment-preparation-and-handoff.mdx#explicit-commercial-closure)
- [Régler le suivi pour les prochaines ventes](../../src/content/help/fr/orders/payment-preparation-and-handoff.mdx#frozen-tracking-policy)
- [Reprendre une confirmation incertaine](../../src/content/help/fr/orders/payment-preparation-and-handoff.mdx#uncertain-operation-recovery)
- [Accepter une commande programmée avant sa date](../../src/content/help/fr/orders/payment-preparation-and-handoff.mdx#scheduled-acceptance)
- [Empreintes Sumit pour les événements](../../src/content/help/fr/orders/payment-preparation-and-handoff.mdx#sumit-event-reservations)

### [Préparer une commande interne et encaisser avec Sumit](../../src/content/help/fr/orders/internal-sumit-checkout.mdx)

Identifiant : `orders-internal-sumit-checkout`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb.

- [Vérifier la disponibilité et préparer le panier](../../src/content/help/fr/orders/internal-sumit-checkout.mdx#sumit-internal-prerequisites)
- [Transmettre au client un lien de panier Foody](../../src/content/help/fr/orders/internal-sumit-checkout.mdx#sumit-customer-basket-link)
- [Utiliser le panier et le thème habituels du restaurant](../../src/content/help/fr/orders/internal-sumit-checkout.mdx#sumit-shared-storefront-cart)
- [Saisir la carte depuis Admin](../../src/content/help/fr/orders/internal-sumit-checkout.mdx#sumit-admin-hosted-card)
- [Reprendre après une interruption](../../src/content/help/fr/orders/internal-sumit-checkout.mdx#sumit-checkout-recovery)
- [Vérifier les confirmations indépendantes](../../src/content/help/fr/orders/internal-sumit-checkout.mdx#independent-lifecycle-confirmations)
- [Commandes événement depuis le parcours habituel](../../src/content/help/fr/orders/internal-sumit-checkout.mdx#event-orders)
- [Avancer et revenir dans la finalisation](../../src/content/help/fr/orders/internal-sumit-checkout.mdx#manual-order-steps)

### [Commandes événement depuis le parcours habituel](../../src/content/help/fr/orders/event-orders.mdx)

Identifiant : `orders-events`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb, foodypos.

- [Identifier les cartes catering](../../src/content/help/fr/orders/event-orders.mdx#setup)
- [Préparer la commande événement](../../src/content/help/fr/orders/event-orders.mdx#create)
- [Choisir les conditions de règlement](../../src/content/help/fr/orders/event-orders.mdx#payment)
- [Finaliser par le lien client privé](../../src/content/help/fr/orders/event-orders.mdx#client)
- [Planifier par carte et échéance](../../src/content/help/fr/orders/event-orders.mdx#production)
- [Vérifier le paiement et encaisser le solde](../../src/content/help/fr/orders/event-orders.mdx#recovery)
- [Modifier un événement enregistré](../../src/content/help/fr/orders/event-orders.mdx#edit)
- [Consulter une empreinte Sumit](../../src/content/help/fr/orders/event-orders.mdx#hold-management)
- [Avancer et revenir dans la finalisation](../../src/content/help/fr/orders/event-orders.mdx#manual-order-steps)
- [Accès commercial en développement](../../src/content/help/fr/orders/event-orders.mdx#versioned-commercial-access)
- [Retrouver la date d’un événement](../../src/content/help/fr/orders/event-orders.mdx#catering-handover-date)

## payments

### [Comprendre le statut d’un paiement](../../src/content/help/fr/payments/how-payments-work.mdx)

Identifiant : `payments-how-payments-work`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb.

- [Rembourser ou annuler un paiement en ligne Verifone](../../src/content/help/fr/payments/how-payments-work.mdx#verifone-admin-refund-void)
- [Rembourser un paiement en ligne listé sur la caisse vers son moyen initial](../../src/content/help/fr/payments/how-payments-work.mdx#pos-checkout-original-payment-refunds)
- [Garder la page de paiement lisible](../../src/content/help/fr/payments/how-payments-work.mdx#verifone-readable-hosted-theme)
- [Vérifier le plafond de préautorisation au poids](../../src/content/help/fr/payments/how-payments-work.mdx#weight-hold-margin)
- [Configuration](../../src/content/help/fr/payments/how-payments-work.mdx#section-1)
- [Vérifier un paiement en ligne](../../src/content/help/fr/payments/how-payments-work.mdx#section-2)
- [Résultat en échec ou incertain](../../src/content/help/fr/payments/how-payments-work.mdx#section-3)
- [Où le client saisit une nouvelle carte](../../src/content/help/fr/payments/how-payments-work.mdx#verifone-new-card-checkout)
- [Encaisser en ligne avec Verifone iframe](../../src/content/help/fr/payments/how-payments-work.mdx#verifone-iframe-payment)
- [Enregistrer une carte pendant le premier paiement (CST)](../../src/content/help/fr/payments/how-payments-work.mdx#verifone-cst-card-saving)
- [Vérifier une facture Invoice4U détaillée](../../src/content/help/fr/payments/how-payments-work.mdx#invoice4u-order-lines)
- [Réservations après paiement tardif](../../src/content/help/fr/payments/how-payments-work.mdx#carte-series-stock)
- [Accès aux nouveaux réglages](../../src/content/help/fr/payments/how-payments-work.mdx#related-service-controls)
- [Commandes préparées avec Sumit](../../src/content/help/fr/payments/how-payments-work.mdx#prepared-sumit-internal-orders)
- [Panier préparé et présentation du restaurant](../../src/content/help/fr/payments/how-payments-work.mdx#prepared-order-existing-cart)
- [Utiliser les espèces avec garantie bancaire facultative](../../src/content/help/fr/payments/how-payments-work.mdx#stancer-cash-guarantee)
- [Vérifier les confirmations indépendantes](../../src/content/help/fr/payments/how-payments-work.mdx#independent-lifecycle-confirmations)
- [Événements et empreintes bancaires](../../src/content/help/fr/payments/how-payments-work.mdx#event-orders)
- [Vérifier la destination physique du paiement carte](../../src/content/help/fr/payments/how-payments-work.mdx#physical-card-destination)
- [Liens, soldes et factures](../../src/content/help/fr/payments/how-payments-work.mdx#links-invoices)

### [Consulter, télécharger et envoyer les factures Sumit](../../src/content/help/fr/payments/sumit-invoices.mdx)

Identifiant : `sumit-invoices`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Retrouver le document officiel et son PDF](../../src/content/help/fr/payments/sumit-invoices.mdx#view-download)
- [Envoyer ou partager la facture existante](../../src/content/help/fr/payments/sumit-invoices.mdx#send-share)
- [Si la facture est absente ou indisponible](../../src/content/help/fr/payments/sumit-invoices.mdx#missing-document)

### [Liens de paiement et soldes à encaisser](../../src/content/help/fr/payments/payment-links-and-balance.mdx)

Identifiant : `order-payment-links`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Générer le lien de paiement initial](../../src/content/help/fr/payments/payment-links-and-balance.mdx#initial-link)
- [Enregistrer un paiement partiel et encaisser seulement le complément](../../src/content/help/fr/payments/payment-links-and-balance.mdx#partial-balance)

### [Encaisser sur la caisse](../../src/content/help/fr/payments/pos-checkout.mdx)

Identifiant : `pos-payments`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Rembourser ou annuler un paiement en ligne Verifone](../../src/content/help/fr/payments/pos-checkout.mdx#verifone-admin-money-operations)
- [Garder la page de paiement lisible](../../src/content/help/fr/payments/pos-checkout.mdx#verifone-readable-hosted-theme)
- [Vérifier le plafond de préautorisation au poids](../../src/content/help/fr/payments/pos-checkout.mdx#weight-hold-margin)
- [Enregistrer les espèces](../../src/content/help/fr/payments/pos-checkout.mdx#cash)
- [Réessayer une lecture de caisse non confirmée](../../src/content/help/fr/payments/pos-checkout.mdx#cash-report-unconfirmed)
- [Compter et clôturer la caisse](../../src/content/help/fr/payments/pos-checkout.mdx#cash-drawer-report)
- [Encaisser un paiement connecté](../../src/content/help/fr/payments/pos-checkout.mdx#card)
- [Clôturer et déposer un lot du terminal Verifone](../../src/content/help/fr/payments/pos-checkout.mdx#terminal-deposit)
- [Vérifier le paiement d’une seule commande QR](../../src/content/help/fr/payments/pos-checkout.mdx#saved-qr-payment-scope)
- [Vérifier pourboire et reçu](../../src/content/help/fr/payments/pos-checkout.mdx#receipt-tip)
- [Vérifier une facture Invoice4U détaillée](../../src/content/help/fr/payments/pos-checkout.mdx#invoice4u-order-lines)
- [Attendre le paiement au comptoir avant la cuisine](../../src/content/help/fr/payments/pos-checkout.mdx#counter-terminal-payment-before-kitchen)
- [Confirmer une vente à emporter payée en caisse](../../src/content/help/fr/payments/pos-checkout.mdx#counter-completion)
- [Retrouver Payer sur mobile](../../src/content/help/fr/payments/pos-checkout.mdx#mobile-terminal)
- [Lire les transactions et rapports sur mobile](../../src/content/help/fr/payments/pos-checkout.mdx#mobile-terminal-pages)
- [Sumit dans Admin](../../src/content/help/fr/payments/pos-checkout.mdx#prepared-sumit-checkout-integration)
- [Connecter et retrouver le Victa Mini sur iPad](../../src/content/help/fr/payments/pos-checkout.mdx#victa-mini-connection)
- [Terminal carte par défaut](../../src/content/help/fr/payments/pos-checkout.mdx#physical-card-destination)
- [Utiliser le suivi de caisse commun](../../src/content/help/fr/payments/pos-checkout.mdx#unified-cash-workspace)
- [Consulter les paiements confirmés](../../src/content/help/fr/payments/pos-checkout.mdx#transaction-history)
- [Consulter la dernière transaction du terminal](../../src/content/help/fr/payments/pos-checkout.mdx#ashrait-last-transaction-inspection)
- [Vérifier la caisse de l’appareil utilisé](../../src/content/help/fr/payments/pos-checkout.mdx#current-register-access)
- [Demander une copie du reçu carte](../../src/content/help/fr/payments/pos-checkout.mdx#ashrait-checkout-card-copy)
- [Proposer le paiement en plusieurs fois](../../src/content/help/fr/payments/pos-checkout.mdx#ashrait-terminal-installment-selection)
- [Vérifier le jour du restaurant en caisse](../../src/content/help/fr/payments/pos-checkout.mdx#restaurant-local-pos-operations)

### [Connecter et retrouver le Victa Mini sur iPad](../../src/content/help/fr/payments/victa-mini.mdx)

Identifiant : `pos-victa-mini`. Public : public. Disponibilité : available. Services : foodybackoffice, foodyserver, foodypos.

- [Connecter et retrouver le Victa Mini sur iPad](../../src/content/help/fr/payments/victa-mini.mdx#connection)
- [Consulter les identifiants du terminal](../../src/content/help/fr/payments/victa-mini.mdx#terminal-identifiers)
- [Encaisser sur le terminal par défaut](../../src/content/help/fr/payments/victa-mini.mdx#explicit-terminal-selection)
- [Consulter la dernière transaction du terminal](../../src/content/help/fr/payments/victa-mini.mdx#ashrait-last-transaction-inspection)
- [Demander une copie du reçu carte](../../src/content/help/fr/payments/victa-mini.mdx#ashrait-checkout-card-copy)
- [Proposer le paiement en plusieurs fois](../../src/content/help/fr/payments/victa-mini.mdx#ashrait-terminal-installment-selection)
- [Retirer un terminal de paiement](../../src/content/help/fr/payments/victa-mini.mdx#forget-payment-terminal)

### [Comprendre un refus d’accès à la caisse](../../src/content/help/fr/payments/cash-access.mdx)

Identifiant : `pos-cash-access-diagnostics`. Public : public. Disponibilité : local-release-unverified. Services : foodyserver, foodypos.

- [Vérifier le refus sans remplacer la période ou la caisse](../../src/content/help/fr/payments/cash-access.mdx#cash-access-refusal)
- [Distinguer la caisse espèces du terminal Verifone](../../src/content/help/fr/payments/cash-access.mdx#cash-versus-terminal)
- [Reconfirmer le bon contexte avant un dépôt du terminal](../../src/content/help/fr/payments/cash-access.mdx#terminal-report-context)
- [Vérifier l’accès depuis un autre POS](../../src/content/help/fr/payments/cash-access.mdx#current-device-proof)
- [Gérer le journal espèces depuis Foody Admin](../../src/content/help/fr/payments/cash-access.mdx#admin-counter-ledger)

### [Prestataires, moyens enregistrés et Cibus](../../src/content/help/fr/payments/providers-and-cibus.mdx)

Identifiant : `payment-configuration`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Rembourser ou annuler un paiement en ligne Verifone](../../src/content/help/fr/payments/providers-and-cibus.mdx#verifone-admin-money-operations)
- [Garder la page de paiement lisible](../../src/content/help/fr/payments/providers-and-cibus.mdx#verifone-readable-hosted-theme)
- [Vérifier le plafond de préautorisation au poids](../../src/content/help/fr/payments/providers-and-cibus.mdx#weight-hold-margin)
- [Faire activer un prestataire](../../src/content/help/fr/payments/providers-and-cibus.mdx#provider)
- [Comprendre les moyens enregistrés](../../src/content/help/fr/payments/providers-and-cibus.mdx#saved-methods)
- [Configurer et utiliser Cibus](../../src/content/help/fr/payments/providers-and-cibus.mdx#cibus)
- [Régler politique de paiement, TVA et pourboires](../../src/content/help/fr/payments/providers-and-cibus.mdx#policy-vat-tips)
- [Où le client saisit une nouvelle carte](../../src/content/help/fr/payments/providers-and-cibus.mdx#verifone-new-card-checkout)
- [Encaisser en ligne avec Verifone iframe](../../src/content/help/fr/payments/providers-and-cibus.mdx#verifone-iframe-payment)
- [Enregistrer une carte pendant le premier paiement (CST)](../../src/content/help/fr/payments/providers-and-cibus.mdx#verifone-cst-card-saving)
- [Vérifier une facture Invoice4U détaillée](../../src/content/help/fr/payments/providers-and-cibus.mdx#invoice4u-order-lines)
- [Utiliser les espèces avec garantie bancaire facultative](../../src/content/help/fr/payments/providers-and-cibus.mdx#stancer-cash-guarantee)
- [Empreintes Sumit pour les événements](../../src/content/help/fr/payments/providers-and-cibus.mdx#sumit-event-reservations)

### [Paiement en espèces avec garantie bancaire Stancer](../../src/content/help/fr/payments/cash-card-guarantee.mdx)

Identifiant : `stancer-cash-guarantee`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb, foodypos.

- [Configurer les espèces et la garantie bancaire](../../src/content/help/fr/payments/cash-card-guarantee.mdx#activate)
- [Réserver la carte et conserver les espèces à recevoir](../../src/content/help/fr/payments/cash-card-guarantee.mdx#checkout)
- [Enregistrer les espèces ou encaisser explicitement la carte](../../src/content/help/fr/payments/cash-card-guarantee.mdx#collect)
- [Vérifier une réservation incertaine](../../src/content/help/fr/payments/cash-card-guarantee.mdx#recover)
- [Distinguer garantie et encaissement](../../src/content/help/fr/payments/cash-card-guarantee.mdx#cash-guarantee-lifecycle-facts)

### [Solde en caisse, clôture et rapport Z](../../src/content/help/fr/payments/end-of-day.mdx)

Identifiant : `pos-end-of-day`. Public : public. Disponibilité : local-release-unverified. Services : foodyserver, foodypos.

- [Vérifier ce que couvre la clôture](../../src/content/help/fr/payments/end-of-day.mdx#end-of-day-scope)
- [Compter, transmettre et archiver](../../src/content/help/fr/payments/end-of-day.mdx#end-of-day-run)
- [Reprendre sans transmettre deux fois](../../src/content/help/fr/payments/end-of-day.mdx#end-of-day-recovery)
- [Relancer End of Day sur un Mini CST activé](../../src/content/help/fr/payments/end-of-day.mdx#manual-cst-mini)
- [Résoudre les espèces en attente](../../src/content/help/fr/payments/end-of-day.mdx#end-of-day-cash-reservation)
- [Vérifier plusieurs terminaux physiques](../../src/content/help/fr/payments/end-of-day.mdx#multiple-terminal-closing)
- [Comprendre le blocage des cartes et la période](../../src/content/help/fr/payments/end-of-day.mdx#end-of-day-steps-and-period)
- [Consulter les cartes enregistrées et les rapports précédents](../../src/content/help/fr/payments/end-of-day.mdx#end-of-day-recorded-cards-and-history)
- [Suivre et clôturer depuis Solde en caisse](../../src/content/help/fr/payments/end-of-day.mdx#unified-cash-workspace)
- [Clôturer l’appareil courant](../../src/content/help/fr/payments/end-of-day.mdx#current-register-scope)
- [Définir la caisse principale](../../src/content/help/fr/payments/end-of-day.mdx#designate-main-register)
- [Réimprimer un rapport de transmission SHVA](../../src/content/help/fr/payments/end-of-day.mdx#reprint-consolidated-shva)
- [Vérifier le jour du restaurant en caisse](../../src/content/help/fr/payments/end-of-day.mdx#restaurant-local-pos-operations)
- [Servir sur le terminal avec la caisse du comptoir](../../src/content/help/fr/payments/end-of-day.mdx#counter-drawer-handheld-service)
- [Clôturer le Mini puis le Portable à un autre moment](../../src/content/help/fr/payments/end-of-day.mdx#independent-terminal-and-cash-closing)
- [Clôturer une session carte et lire ses rapports](../../src/content/help/fr/payments/end-of-day.mdx#terminal-service-reports)

### [Consulter les transactions](../../src/content/help/fr/payments/transactions.mdx)

Identifiant : `payments-transactions`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Retrouver un paiement confirmé dans Transactions](../../src/content/help/fr/payments/transactions.mdx#transaction-history)
- [Comprendre l’origine du paiement](../../src/content/help/fr/payments/transactions.mdx#transaction-payment-origin)
- [Rechercher tous les articles et reprendre l’historique](../../src/content/help/fr/payments/transactions.mdx#transaction-items-and-retry)
- [Lire les remboursements et annulations dans Transactions](../../src/content/help/fr/payments/transactions.mdx#transaction-recorded-returns)
- [Lire correctement le total des transactions](../../src/content/help/fr/payments/transactions.mdx#transaction-gross-total)
- [Comprendre les prestataires et la couverture](../../src/content/help/fr/payments/transactions.mdx#transaction-central-history)
- [Lire une écriture dont la commande est indisponible](../../src/content/help/fr/payments/transactions.mdx#transaction-unavailable-allocation)
- [Imprimer ou partager un nouveau reçu depuis FoodyPOS](../../src/content/help/fr/payments/transactions.mdx#new-pos-receipt)
- [Consulter ou imprimer le reçu carte Verifone](../../src/content/help/fr/payments/transactions.mdx#transaction-ashrait-card-receipt)
- [Lire une date de transaction](../../src/content/help/fr/payments/transactions.mdx#restaurant-local-transaction-dates)

### [Consulter la dernière transaction du terminal](../../src/content/help/fr/payments/ashrait-terminal-inspection.mdx)

Identifiant : `pos-ashrait-terminal-inspection`. Public : public. Disponibilité : available. Services : foodyserver, foodypos.

- [Consulter la dernière transaction du terminal](../../src/content/help/fr/payments/ashrait-terminal-inspection.mdx#ashrait-last-transaction-inspection)
- [Capacités des rapports Ashrait en Israël](../../src/content/help/fr/payments/ashrait-terminal-inspection.mdx#terminal-reports-advanced)
- [Reprendre un paiement Ashrait interrompu](../../src/content/help/fr/payments/ashrait-terminal-inspection.mdx#ashrait-last-transaction-recovery)
- [Imprimer le reçu carte du terminal](../../src/content/help/fr/payments/ashrait-terminal-inspection.mdx#ashrait-portable-card-copy)

## printers

### [Installer une Epson TM-U220IIB avec Foody](../../src/content/help/fr/printers/epson-tm-u220iib.mdx)

Identifiant : `printers-epson-tm-u220iib`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Ce qu'il vous faut](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#section-1)
- [1. Déballez et contrôlez le matériel](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#section-2)
- [2. Installez le ruban et le papier](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#section-3)
- [Cassette ruban](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#section-4)
- [Rouleau de papier](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#section-5)
- [3. Branchez l'imprimante au réseau](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#section-6)
- [4. Ouvrez Epson TMNet WebConfig](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#section-7)
- [5. Enregistrez l'imprimante dans FoodyAdmin](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#section-8)
- [6. Configurez Server Direct Print dans WebConfig](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#section-9)
- [7. Attendez le statut En ligne et imprimez un test](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#section-10)
- [8. Créez les passes de production](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#section-11)
- [9. Routez les catégories et les exceptions](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#section-12)
- [10. Faites sortir un vrai bon depuis Foody](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#section-13)
- [Dépannage rapide](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#section-14)
- [Documentation constructeur](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#section-15)
- [Distinguer le PDF WhatsApp des travaux d’impression](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#whatsapp-pdf)
- [Vérifier les positions de variante imprimées](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#variant-position-labels)
- [Choisir le reçu depuis chaque poste](../../src/content/help/fr/printers/epson-tm-u220iib.mdx#device-receipt-destinations)

### [Profils d’impression et routage](../../src/content/help/fr/printers/profiles-and-routing.mdx)

Identifiant : `printer-profiles`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Trouver une imprimante Epson sur le réseau local](../../src/content/help/fr/printers/profiles-and-routing.mdx#discover-epson)
- [Connecter une SNBC BTP-R880NPV en Ethernet](../../src/content/help/fr/printers/profiles-and-routing.mdx#connect-snbc)
- [Créer ou modifier un profil partagé](../../src/content/help/fr/printers/profiles-and-routing.mdx#profile)
- [Régler les options des tickets](../../src/content/help/fr/printers/profiles-and-routing.mdx#ticket-options)
- [Affecter la bonne imprimante](../../src/content/help/fr/printers/profiles-and-routing.mdx#assign)
- [Modifier un profil depuis un terminal mobile](../../src/content/help/fr/printers/profiles-and-routing.mdx#mobile-terminal-pages)
- [Choisir les reçus de chaque appareil](../../src/content/help/fr/printers/profiles-and-routing.mdx#device-receipt-destinations)
- [Retirer une imprimante autonome](../../src/content/help/fr/printers/profiles-and-routing.mdx#forget-printer)

### [Statut et historique d’impression](../../src/content/help/fr/printers/status-and-history.mdx)

Identifiant : `printer-diagnostics`. Public : public. Disponibilité : available. Services : foodyserver, foodypos.

- [Vérifier la connexion](../../src/content/help/fr/printers/status-and-history.mdx#status)
- [Lire les dernières 24 heures](../../src/content/help/fr/printers/status-and-history.mdx#history)
- [Distinguer le PDF WhatsApp des travaux d’impression](../../src/content/help/fr/printers/status-and-history.mdx#whatsapp-pdf)
- [Vérifier les positions de variante imprimées](../../src/content/help/fr/printers/status-and-history.mdx#variant-position-labels)
- [Consulter l’historique sur mobile](../../src/content/help/fr/printers/status-and-history.mdx#mobile-terminal-pages)
- [Reprendre seulement l’imprimante en échec](../../src/content/help/fr/printers/status-and-history.mdx#independent-receipt-results)
- [Vérifier un ticket SNBC après l’envoi](../../src/content/help/fr/printers/status-and-history.mdx#snbc-result)

## website-qr

### [Modifier et publier le site du restaurant](../../src/content/help/fr/website-qr/customize-your-site.mdx)

Identifiant : `website-qr-customize-your-site`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb.

- [Ouvrir l’éditeur](../../src/content/help/fr/website-qr/customize-your-site.mdx#section-1)
- [Enregistrer et publier sont deux actions différentes](../../src/content/help/fr/website-qr/customize-your-site.mdx#section-2)
- [Récupérer les modifications après un changement dans un autre onglet](../../src/content/help/fr/website-qr/customize-your-site.mdx#recover-concurrent-draft)
- [Vérifier la disponibilité des présentations de campagne](../../src/content/help/fr/website-qr/customize-your-site.mdx#campaign-compatibility)
- [Menu et commandes](../../src/content/help/fr/website-qr/customize-your-site.mdx#section-3)
- [Vérifier l’entrée de commande sur mobile](../../src/content/help/fr/website-qr/customize-your-site.mdx#mobile-fulfillment-review)
- [Accès aux nouveaux réglages](../../src/content/help/fr/website-qr/customize-your-site.mdx#related-service-controls)
- [Séparer les couleurs des cartes et des catégories](../../src/content/help/fr/website-qr/customize-your-site.mdx#menu-and-category-text-colors)
- [Modifier les bonnes couleurs du menu](../../src/content/help/fr/website-qr/customize-your-site.mdx#order-color-shortcut)

### [Apparence et identité du site](../../src/content/help/fr/website-qr/design-and-branding.mdx)

Identifiant : `website-design`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb.

- [Modifier le logo principal](../../src/content/help/fr/website-qr/design-and-branding.mdx#main-logo)
- [Choisir un thème et les couleurs](../../src/content/help/fr/website-qr/design-and-branding.mdx#theme)
- [Prévisualiser le modèle Pink Coffee](../../src/content/help/fr/website-qr/design-and-branding.mdx#pink-coffee-template)
- [Utiliser un grand titre d’affichage](../../src/content/help/fr/website-qr/design-and-branding.mdx#display-headings)
- [Régler les polices et rôles de texte](../../src/content/help/fr/website-qr/design-and-branding.mdx#fonts)
- [Cadrer les images des articles](../../src/content/help/fr/website-qr/design-and-branding.mdx#images)
- [Vérifier l’entrée de commande sur mobile](../../src/content/help/fr/website-qr/design-and-branding.mdx#mobile-fulfillment-review)
- [Accès aux nouveaux réglages](../../src/content/help/fr/website-qr/design-and-branding.mdx#related-service-controls)
- [Séparer les couleurs des cartes et des catégories](../../src/content/help/fr/website-qr/design-and-branding.mdx#menu-and-category-text-colors)
- [Repérer une couleur dans l’aperçu](../../src/content/help/fr/website-qr/design-and-branding.mdx#visual-color-picker)

### [En-tête, navigation et pied de page](../../src/content/help/fr/website-qr/navigation-and-footer.mdx)

Identifiant : `website-navigation`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb.

- [Configurer l’en-tête](../../src/content/help/fr/website-qr/navigation-and-footer.mdx#header)
- [Trouver la carte de fidélité sur le site du restaurant](../../src/content/help/fr/website-qr/navigation-and-footer.mdx#loyalty-card-link)
- [Fixer la barre de commande au défilement](../../src/content/help/fr/website-qr/navigation-and-footer.mdx#fulfillment-scroll)
- [Gérer les liens et le bouton principal](../../src/content/help/fr/website-qr/navigation-and-footer.mdx#links)
- [Personnaliser le menu latéral](../../src/content/help/fr/website-qr/navigation-and-footer.mdx#side-menu)
- [Configurer le contenu du pied de page](../../src/content/help/fr/website-qr/navigation-and-footer.mdx#footer)
- [Vérifier l’entrée de commande sur mobile](../../src/content/help/fr/website-qr/navigation-and-footer.mdx#mobile-fulfillment-review)
- [Accès aux nouveaux réglages](../../src/content/help/fr/website-qr/navigation-and-footer.mdx#related-service-controls)
- [Configurer l’expérience mobile](../../src/content/help/fr/website-qr/navigation-and-footer.mdx#mobile-experience)
- [Personnaliser l’accueil de l’app installée](../../src/content/help/fr/website-qr/navigation-and-footer.mdx#app-home)

### [Sections, médias et animations](../../src/content/help/fr/website-qr/sections-and-media.mdx)

Identifiant : `website-sections`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb.

- [Ajouter, déplacer et masquer les sections](../../src/content/help/fr/website-qr/sections-and-media.mdx#structure)
- [Rédiger et sélectionner le contenu](../../src/content/help/fr/website-qr/sections-and-media.mdx#content)
- [Régler images et vidéo](../../src/content/help/fr/website-qr/sections-and-media.mdx#media)
- [Ajouter un carrousel vidéo avec des liens de commande](../../src/content/help/fr/website-qr/sections-and-media.mdx#video-carousel)
- [Ouvrir le carrousel en Web Stories](../../src/content/help/fr/website-qr/sections-and-media.mdx#web-story-player)
- [Ajouter un article au panier depuis une Web Story](../../src/content/help/fr/website-qr/sections-and-media.mdx#web-story-cart)
- [Créer une bannière de campagne en carrousel](../../src/content/help/fr/website-qr/sections-and-media.mdx#campaign-hero)
- [Régler les panneaux et les commandes du carrousel](../../src/content/help/fr/website-qr/sections-and-media.mdx#campaign-layout-controls)
- [Régler la grille des articles mis en avant](../../src/content/help/fr/website-qr/sections-and-media.mdx#campaign-featured-grid)
- [Prévisualiser les animations](../../src/content/help/fr/website-qr/sections-and-media.mdx#motion)
- [Vérifier l’entrée de commande sur mobile](../../src/content/help/fr/website-qr/sections-and-media.mdx#mobile-fulfillment-review)
- [Accès aux nouveaux réglages](../../src/content/help/fr/website-qr/sections-and-media.mdx#related-service-controls)
- [Conserver les choix des articles mis en avant](../../src/content/help/fr/website-qr/sections-and-media.mdx#featured-variant-choices)
- [Importer des avis clients](../../src/content/help/fr/website-qr/sections-and-media.mdx#import-testimonials)

### [Concevoir la page de commande](../../src/content/help/fr/website-qr/order-page.mdx)

Identifiant : `website-order-design`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb.

- [Choisir ce qui apparaît à l’arrivée sur le site](../../src/content/help/fr/website-qr/order-page.mdx#service-before-menu)
- [Personnaliser les écrans de choix, de retrait et de livraison](../../src/content/help/fr/website-qr/order-page.mdx#order-mode-screen-appearance)
- [Configurer l’en-tête mobile de la carte](../../src/content/help/fr/website-qr/order-page.mdx#mobile-menu-header)
- [Choisir disposition et navigation du menu](../../src/content/help/fr/website-qr/order-page.mdx#menu-layout)
- [Régler la largeur du menu](../../src/content/help/fr/website-qr/order-page.mdx#menu-width)
- [Distinguer les cartes et leurs groupes](../../src/content/help/fr/website-qr/order-page.mdx#menu-tabs-and-groups)
- [Personnaliser la fiche article](../../src/content/help/fr/website-qr/order-page.mdx#item-surface)
- [Placer les contenus de découverte](../../src/content/help/fr/website-qr/order-page.mdx#discovery)
- [Vérifier l’entrée de commande sur mobile](../../src/content/help/fr/website-qr/order-page.mdx#mobile-fulfillment-review)
- [Accès aux nouveaux réglages](../../src/content/help/fr/website-qr/order-page.mdx#related-service-controls)
- [Séparer les couleurs des cartes et des catégories](../../src/content/help/fr/website-qr/order-page.mdx#menu-and-category-text-colors)
- [Séparer fond, contour et prix des articles](../../src/content/help/fr/website-qr/order-page.mdx#item-colors-and-prices)

### [Design du paiement, de la confirmation et du reçu](../../src/content/help/fr/website-qr/checkout-and-receipt.mdx)

Identifiant : `website-journey`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb.

- [Prévisualiser paiement et confirmation](../../src/content/help/fr/website-qr/checkout-and-receipt.mdx#checkout)
- [Choisir les champs que le client doit remplir](../../src/content/help/fr/website-qr/checkout-and-receipt.mdx#contact-fields)
- [Régler contenu et actions du reçu](../../src/content/help/fr/website-qr/checkout-and-receipt.mdx#receipt)
- [Vérifier l’aperçu des liens de reçu, de confirmation et de suivi](../../src/content/help/fr/website-qr/checkout-and-receipt.mdx#link-preview)
- [Choisir si la connexion est proposée avant la commande](../../src/content/help/fr/website-qr/checkout-and-receipt.mdx#optional-entry-sign-in)
- [Proposer une livraison à la journée](../../src/content/help/fr/website-qr/checkout-and-receipt.mdx#delivery-day)
- [Demander une adresse de confirmation](../../src/content/help/fr/website-qr/checkout-and-receipt.mdx#confirmation-email)

### [Pages catering et entrée de chaîne](../../src/content/help/fr/website-qr/catering-and-chain-pages.mdx)

Identifiant : `website-commerce-pages`. Public : public. Disponibilité : available. Services : foodyadmin, foodyweb.

- [Personnaliser la présentation catering](../../src/content/help/fr/website-qr/catering-and-chain-pages.mdx#catering-copy)
- [Personnaliser le choix d’établissement](../../src/content/help/fr/website-qr/catering-and-chain-pages.mdx#chain-entry)

### [Pages du site, référencement et publication](../../src/content/help/fr/website-qr/pages-and-publication.mdx)

Identifiant : `website-pages`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb.

- [Ajouter une page](../../src/content/help/fr/website-qr/pages-and-publication.mdx#create)
- [Modifier identité et navigation de page](../../src/content/help/fr/website-qr/pages-and-publication.mdx#identity)
- [Régler référencement et partage](../../src/content/help/fr/website-qr/pages-and-publication.mdx#seo)
- [Régler l’image de partage du site pour WhatsApp](../../src/content/help/fr/website-qr/pages-and-publication.mdx#site-share-image)
- [Publier et vérifier le brouillon](../../src/content/help/fr/website-qr/pages-and-publication.mdx#publish)

## settings

### [Modes de service et profils d’appareil](../../src/content/help/fr/settings/service-mode.mdx)

Identifiant : `pos-service-modes`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Choisir un profil de mode](../../src/content/help/fr/settings/service-mode.mdx#mode)
- [Configurer le service à table et au comptoir](../../src/content/help/fr/settings/service-mode.mdx#service)
- [Garder la remise indépendante](../../src/content/help/fr/settings/service-mode.mdx#fulfillment)
- [Enregistrer un mode partagé et reprendre après un conflit](../../src/content/help/fr/settings/service-mode.mdx#shared-mode-save-recovery)
- [Consulter et modifier les Modes dans Admin](../../src/content/help/fr/settings/service-mode.mdx#modes-dashboard)
- [Confirmer ou annuler la suppression dans l’éditeur de mode](../../src/content/help/fr/settings/service-mode.mdx#mode-editor-deletion)
- [Revenir à l’accueil après l’envoi et ouvrir une nouvelle vente](../../src/content/help/fr/settings/service-mode.mdx#send-home-new-sale)
- [Vérifier les confirmations indépendantes](../../src/content/help/fr/settings/service-mode.mdx#independent-lifecycle-confirmations)

### [Traitement des commandes et flux cuisine](../../src/content/help/fr/settings/workflow-settings.mdx)

Identifiant : `order-workflow`. Public : public. Disponibilité : available. Services : foodyadmin, foodypos.

- [Vérifier l’acceptation des commandes](../../src/content/help/fr/settings/workflow-settings.mdx#approval)
- [Configurer la progression cuisine](../../src/content/help/fr/settings/workflow-settings.mdx#kitchen)
- [Régler les délais de préparation](../../src/content/help/fr/settings/workflow-settings.mdx#clock)
- [Vérifier les réglages enregistrés](../../src/content/help/fr/settings/workflow-settings.mdx#save)
- [Choisir la pièce jointe d’une étape](../../src/content/help/fr/settings/workflow-settings.mdx#whatsapp-stage-attachment)
- [Image du modèle WhatsApp](../../src/content/help/fr/settings/workflow-settings.mdx#meta-template-image-preview)
- [Activer les messages clients d’une étape](../../src/content/help/fr/settings/workflow-settings.mdx#whatsapp-notifications)

### [Profil, langues et horaires du restaurant](../../src/content/help/fr/settings/restaurant-profile.mdx)

Identifiant : `restaurant-profile`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Vérifier les réglages POS partagés avant sauvegarde](../../src/content/help/fr/settings/restaurant-profile.mdx#shared-pos-settings)
- [Vérifier le restaurant avant de régler les modes POS](../../src/content/help/fr/settings/restaurant-profile.mdx#pos-location-configuration)
- [Vérifier le plafond de préautorisation au poids](../../src/content/help/fr/settings/restaurant-profile.mdx#weight-hold-margin)
- [Modifier les informations du restaurant](../../src/content/help/fr/settings/restaurant-profile.mdx#identity)
- [Définir les langues proposées](../../src/content/help/fr/settings/restaurant-profile.mdx#languages)
- [Maintenir les horaires](../../src/content/help/fr/settings/restaurant-profile.mdx#hours)
- [Accès aux nouveaux réglages](../../src/content/help/fr/settings/restaurant-profile.mdx#related-service-controls)
- [Coordonnées du personnel et destination du livreur](../../src/content/help/fr/settings/restaurant-profile.mdx#staff-contact-and-courier-defaults)
- [Code caisse à l’activation du personnel](../../src/content/help/fr/settings/restaurant-profile.mdx#staff-activation-pos-code)
- [Piloter manuellement les commandes hebdomadaires](../../src/content/help/fr/settings/restaurant-profile.mdx#manual-weekly-ordering)
- [Tester la date de passage d’une commande](../../src/content/help/fr/settings/restaurant-profile.mdx#ordering-simulation-clock)
- [Choisir les bases de date du restaurant](../../src/content/help/fr/settings/restaurant-profile.mdx#shared-date-defaults)

### [Règles de commande et de remise](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx)

Identifiant : `fulfillment-policy`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Distinguer les coordonnées POS des conditions de livraison](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#pos-contact-boundary)
- [Distinguer espèces autorisées et espèces encaissées](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#cash-collection-boundary)
- [Vérifier le plafond de préautorisation au poids](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#weight-hold-margin)
- [Choisir les canaux de commande](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#channels)
- [Régler les limites de planification](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#schedule)
- [Utiliser l’accès de test temporaire](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#test-access)
- [Choisir la pièce jointe d’une étape](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#whatsapp-stage-attachment)
- [Suivre le départ d’une livraison affectée](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#courier-departure-sync)
- [Faire une exception de formule sur une commande](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#internal-combo-substitution)
- [Attendre le paiement au comptoir avant la cuisine](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#counter-terminal-payment-before-kitchen)
- [Déplacer une réservation entre séries](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#carte-series-stock)
- [Accès aux nouveaux réglages](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#related-service-controls)
- [Coordonnées du personnel et destination du livreur](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#staff-contact-and-courier-defaults)
- [Code caisse à l’activation du personnel](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#staff-activation-pos-code)
- [Reprendre une livraison après un départ de test](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#delivery-test-departure-recovery)
- [Vérifier les choix conditionnels d’un article](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#conditional-item-choices)
- [Synchroniser les réglages du mode de caisse](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#shared-pos-policy)
- [Vérifier la compatibilité de la fiche client POS](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#pos-customer-screen-version)
- [Afficher automatiquement la série actuelle](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#weekly-series-rollover)
- [Piloter manuellement les commandes hebdomadaires](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#manual-weekly-ordering)
- [Distinguer réglage actuel et progression enregistrée](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#recorded-lifecycle-and-policy)
- [Intégration du panier préparé Sumit](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#prepared-sumit-checkout-integration)
- [Utiliser les espèces avec garantie bancaire facultative](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#stancer-cash-guarantee)
- [Vérifier les confirmations indépendantes](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#independent-lifecycle-confirmations)
- [Tester la date de passage d’une commande](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#ordering-simulation-clock)
- [Respecter un encaissement carte en cours](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#card-collection-recovery)
- [Vérifier les exceptions de préparation](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#configurable-production-exceptions)
- [Accès commercial en développement](../../src/content/help/fr/settings/fulfillment-and-ordering.mdx#versioned-commercial-access)

### [Comportement POS, services et ajustements](../../src/content/help/fr/settings/pos-behavior.mdx)

Identifiant : `pos-behavior`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Régler le comportement du menu](../../src/content/help/fr/settings/pos-behavior.mdx#menu-behavior)
- [Synchroniser Admin et le mode affecté au POS](../../src/content/help/fr/settings/pos-behavior.mdx#shared-mode-sync)
- [Reprendre une actualisation des réglages en échec](../../src/content/help/fr/settings/pos-behavior.mdx#shared-mode-sync-recovery)
- [Configurer les services de cuisine](../../src/content/help/fr/settings/pos-behavior.mdx#courses)
- [Vérifier les ajustements autorisés](../../src/content/help/fr/settings/pos-behavior.mdx#adjustments)
- [Enregistrer après l’oubli ou le remplacement d’un appareil](../../src/content/help/fr/settings/pos-behavior.mdx#forgotten-device-assignment)
- [Distinguer les dépôts du comportement POS](../../src/content/help/fr/settings/pos-behavior.mdx#terminal-batch-separation)
- [Configurer les modes de traitement de la caisse](../../src/content/help/fr/settings/pos-behavior.mdx#fulfillment-methods)
- [Choisir quand demander le mode au personnel](../../src/content/help/fr/settings/pos-behavior.mdx#fulfillment-prompt)
- [Utiliser les additions ouvertes pour les ventes sur place](../../src/content/help/fr/settings/pos-behavior.mdx#tableless-open-checks)
- [Demander les informations client pour un mode](../../src/content/help/fr/settings/pos-behavior.mdx#fulfillment-customer)
- [Choisir un contact existant ou saisir les coordonnées de commande](../../src/content/help/fr/settings/pos-behavior.mdx#fulfillment-order-contact-entry)
- [Régler la caisse sur un écran compact](../../src/content/help/fr/settings/pos-behavior.mdx#mobile-terminal-pages)
- [Se déplacer sur le terminal](../../src/content/help/fr/settings/pos-behavior.mdx#terminal-navigation-overview)
- [Retrouver le dépôt dans le parcours de fin de journée](../../src/content/help/fr/settings/pos-behavior.mdx#end-of-day-terminal-navigation)
- [Connecter et retrouver le Victa Mini sur iPad](../../src/content/help/fr/settings/pos-behavior.mdx#victa-mini-hardware)
- [Vérifier la destination physique du paiement carte](../../src/content/help/fr/settings/pos-behavior.mdx#physical-card-destination)
- [Utiliser le suivi de caisse commun](../../src/content/help/fr/settings/pos-behavior.mdx#unified-cash-workspace)
- [Consulter la dernière transaction du terminal](../../src/content/help/fr/settings/pos-behavior.mdx#ashrait-last-transaction-inspection)
- [Activer l’aperçu cuisine pour une caisse](../../src/content/help/fr/settings/pos-behavior.mdx#register-kitchen-previews)

### [Configurer les écrans cuisine dans FoodyPOS](../../src/content/help/fr/settings/devices-and-kitchen-displays.mdx)

Identifiant : `device-kds`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Quel type de poste choisir ?](../../src/content/help/fr/settings/devices-and-kitchen-displays.mdx#station-type)
- [Configurer un premier poste](../../src/content/help/fr/settings/devices-and-kitchen-displays.mdx#stations)
- [Choisir ce que reçoit chaque poste](../../src/content/help/fr/settings/devices-and-kitchen-displays.mdx#routing)
- [Afficher les retraits en ligne programmés](../../src/content/help/fr/settings/devices-and-kitchen-displays.mdx#routing-online-timing)
- [Associer une tablette dédiée](../../src/content/help/fr/settings/devices-and-kitchen-displays.mdx#pair-android)
- [Guides associés](../../src/content/help/fr/settings/devices-and-kitchen-displays.mdx#related-guides)

### [Utiliser l’écran cuisine pendant le service](../../src/content/help/fr/settings/kitchen-display-tickets.mdx)

Identifiant : `kitchen-display-tickets`. Public : public. Disponibilité : available. Services : foodyserver, foodypos.

- [Ouvrir et traiter les tickets](../../src/content/help/fr/settings/kitchen-display-tickets.mdx#service)
- [Choisir où une action s’applique](../../src/content/help/fr/settings/kitchen-display-tickets.mdx#completion-scope)
- [Régler l’affichage](../../src/content/help/fr/settings/kitchen-display-tickets.mdx#board-display)
- [Retrouver un ticket ou reprendre après une coupure](../../src/content/help/fr/settings/kitchen-display-tickets.mdx#ticket-missing)
- [Voir les paniers du drive en cours de saisie](../../src/content/help/fr/settings/kitchen-display-tickets.mdx#drive-thru-preview)

### [Écran cuisine FoodyPOS · Chaque réglage en images](../../src/content/help/fr/settings/kitchen-display-settings.mdx)

Identifiant : `kitchen-display-settings`. Public : public. Disponibilité : available. Services : foodyserver, foodypos, foodylanding.

- [Préparation et Passe](../../src/content/help/fr/settings/kitchen-display-settings.mdx#role)
- [Préparation](../../src/content/help/fr/settings/kitchen-display-settings.mdx#prep)
- [Passe](../../src/content/help/fr/settings/kitchen-display-settings.mdx#expo)
- [Routage des commandes et des articles](../../src/content/help/fr/settings/kitchen-display-settings.mdx#routing)
- [Commandes de la caisse ou en ligne](../../src/content/help/fr/settings/kitchen-display-settings.mdx#sources)
- [Caisses autorisées](../../src/content/help/fr/settings/kitchen-display-settings.mdx#registers)
- [Modes de service](../../src/content/help/fr/settings/kitchen-display-settings.mdx#dining)
- [Catégories et articles sans catégorie](../../src/content/help/fr/settings/kitchen-display-settings.mdx#categories)
- [Nouvelles caisses, catégories et modes de service](../../src/content/help/fr/settings/kitchen-display-settings.mdx#future)
- [Commandes en ligne programmées](../../src/content/help/fr/settings/kitchen-display-settings.mdx#scheduled)
- [Quand le ticket apparaît](../../src/content/help/fr/settings/kitchen-display-settings.mdx#schedule-modes)
- [Disposition et lisibilité](../../src/content/help/fr/settings/kitchen-display-settings.mdx#layout)
- [Rangées, mosaïque et mode automatique](../../src/content/help/fr/settings/kitchen-display-settings.mdx#layout-modes)
- [Nombre de colonnes](../../src/content/help/fr/settings/kitchen-display-settings.mdx#columns)
- [Taille du texte](../../src/content/help/fr/settings/kitchen-display-settings.mdx#text-size)
- [Apparence des tickets](../../src/content/help/fr/settings/kitchen-display-settings.mdx#appearance)
- [En-tête compact ou service en évidence](../../src/content/help/fr/settings/kitchen-display-settings.mdx#headers)
- [Couleur des en-têtes par service](../../src/content/help/fr/settings/kitchen-display-settings.mdx#service-colors)
- [Couleur du texte des suppléments](../../src/content/help/fr/settings/kitchen-display-settings.mdx#modifier-color)
- [Traitement, aperçu et ordre des tickets](../../src/content/help/fr/settings/kitchen-display-settings.mdx#tickets)
- [Terminer et rappeler](../../src/content/help/fr/settings/kitchen-display-settings.mdx#completion)
- [Paniers en cours de saisie](../../src/content/help/fr/settings/kitchen-display-settings.mdx#draft-preview)
- [Ordre des articles dans un ticket](../../src/content/help/fr/settings/kitchen-display-settings.mdx#item-order)
- [Ordre des groupes de modificateurs](../../src/content/help/fr/settings/kitchen-display-settings.mdx#modifier-order)
- [Échelonner selon le temps de préparation](../../src/content/help/fr/settings/kitchen-display-settings.mdx#stagger)
- [Services lancés et en attente](../../src/content/help/fr/settings/kitchen-display-settings.mdx#courses)
- [Afficher les services en attente](../../src/content/help/fr/settings/kitchen-display-settings.mdx#held-visibility)
- [Séparer les quantités](../../src/content/help/fr/settings/kitchen-display-settings.mdx#held-counts)
- [Minuteries et alertes](../../src/content/help/fr/settings/kitchen-display-settings.mdx#alerts)
- [Seuils jaune et rouge](../../src/content/help/fr/settings/kitchen-display-settings.mdx#timers)
- [Son à l’arrivée et volume](../../src/content/help/fr/settings/kitchen-display-settings.mdx#sound)
- [Imprimantes](../../src/content/help/fr/settings/kitchen-display-settings.mdx#printers)

### [Gérer les appareils FoodyPOS](../../src/content/help/fr/settings/pos-hardware.mdx)

Identifiant : `pos-hardware`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Retrouver un appareil](../../src/content/help/fr/settings/pos-hardware.mdx#devices)
- [Définir la caisse principale](../../src/content/help/fr/settings/pos-hardware.mdx#assign-cash-counter)
- [Vérifier le matériel après une mise à jour](../../src/content/help/fr/settings/pos-hardware.mdx#ipad-printing-after-update)
- [Retirer ou remplacer un appareil](../../src/content/help/fr/settings/pos-hardware.mdx#forget-hardware)
- [Vérifier le nombre d’appareils autorisés](../../src/content/help/fr/settings/pos-hardware.mdx#commercial-device-capacity)

### [Configurer l’assistant de commande client](../../src/content/help/fr/settings/guest-order-assistant.mdx)

Identifiant : `guest-ai-settings`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Activer et choisir un déclencheur](../../src/content/help/fr/settings/guest-order-assistant.mdx#activation)
- [Maintenir consignes et FAQ](../../src/content/help/fr/settings/guest-order-assistant.mdx#guidance)
- [Choisir les produits et les accords de la maison](../../src/content/help/fr/settings/guest-order-assistant.mdx#configure-house-pairings)
- [Préparer les médias du produit](../../src/content/help/fr/settings/guest-order-assistant.mdx#prepare-advice-media)
- [Tester le brouillon sur votre carte](../../src/content/help/fr/settings/guest-order-assistant.mdx#preview-guest-advice)
- [Choisir le compte IA du restaurant](../../src/content/help/fr/settings/guest-order-assistant.mdx#billing-account)
- [Suivre la consommation IA du restaurant](../../src/content/help/fr/settings/guest-order-assistant.mdx#monthly-ai-usage)
- [Comprendre les jetons Foody inclus](../../src/content/help/fr/settings/guest-order-assistant.mdx#monthly-foody-tokens)

### [Notifications et préférences d’équipe](../../src/content/help/fr/settings/notifications-and-team.mdx)

Identifiant : `notifications-team`. Public : public. Disponibilité : available. Services : foodyadmin, foodyowner.

- [Choisir les préférences de notification](../../src/content/help/fr/settings/notifications-and-team.mdx#preferences)
- [Vérifier les paramètres d’équipe](../../src/content/help/fr/settings/notifications-and-team.mdx#team)

### [Navigation, apparence et raccourcis POS](../../src/content/help/fr/settings/pos-workspace.mdx)

Identifiant : `pos-workspace`. Public : public. Disponibilité : available. Services : foodypos.

- [Rechoisir la table après un changement d’établissement](../../src/content/help/fr/settings/pos-workspace.mdx#restaurant-context-selection)
- [Distinguer les commandes d’un service précédent](../../src/content/help/fr/settings/pos-workspace.mdx#previous-table-service-orders)
- [Distinguer la commande sélectionnée de l’addition de table](../../src/content/help/fr/settings/pos-workspace.mdx#saved-order-workspace)
- [Réessayer une lecture de caisse non confirmée](../../src/content/help/fr/settings/pos-workspace.mdx#cash-report-unconfirmed)
- [Vérifier la devise des rapports](../../src/content/help/fr/settings/pos-workspace.mdx#report-currency)
- [Distinguer rapports, espèces et dépôt carte](../../src/content/help/fr/settings/pos-workspace.mdx#pos-reports-navigation)
- [Retrouver les espaces de travail](../../src/content/help/fr/settings/pos-workspace.mdx#navigation)
- [Personnaliser l’appareil](../../src/content/help/fr/settings/pos-workspace.mdx#preferences)
- [Traiter une perte de connexion](../../src/content/help/fr/settings/pos-workspace.mdx#connectivity)
- [Parcourir les pages du terminal mobile](../../src/content/help/fr/settings/pos-workspace.mdx#mobile-terminal-pages)
- [Consulter l’aperçu et les disponibilités du terminal](../../src/content/help/fr/settings/pos-workspace.mdx#operational-overview)
- [Reprendre le travail après une interruption](../../src/content/help/fr/settings/pos-workspace.mdx#local-draft-and-lifecycle)
- [Ouvrir la clôture de journée](../../src/content/help/fr/settings/pos-workspace.mdx#end-of-day-navigation)
- [Connecter et retrouver le Victa Mini sur iPad](../../src/content/help/fr/settings/pos-workspace.mdx#victa-mini-hardware)
- [Vérifier la destination physique du paiement carte](../../src/content/help/fr/settings/pos-workspace.mdx#physical-card-destination)
- [Utiliser le suivi de caisse commun](../../src/content/help/fr/settings/pos-workspace.mdx#unified-cash-workspace)
- [Consulter la dernière transaction du terminal](../../src/content/help/fr/settings/pos-workspace.mdx#ashrait-last-transaction-inspection)
- [Revenir à une addition sur un appareil compact](../../src/content/help/fr/settings/pos-workspace.mdx#compact-actions-navigation)

### [Activer ou désactiver les suggestions d’adresse](../../src/content/help/fr/settings/api-usage-and-quotas.mdx)

Identifiant : `external-api-quotas`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Modifier la recherche sur le site](../../src/content/help/fr/settings/api-usage-and-quotas.mdx#publish-address-search)

## tables-floors

### [Plans de salle, tables et QR codes](../../src/content/help/fr/tables-floors/floor-plans.mdx)

Identifiant : `floor-plans`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb, foodypos.

- [Créer un plan](../../src/content/help/fr/tables-floors/floor-plans.mdx#plan)
- [Organiser les zones de service](../../src/content/help/fr/tables-floors/floor-plans.mdx#sections)
- [Préparer les supports QR](../../src/content/help/fr/tables-floors/floor-plans.mdx#qr)
- [Utiliser la vue des tables](../../src/content/help/fr/tables-floors/floor-plans.mdx#live)
- [Vérifier un plan enregistré après une mise à jour](../../src/content/help/fr/tables-floors/floor-plans.mdx#saved-layout-preservation)
- [Suivre la durée et l’état du service](../../src/content/help/fr/tables-floors/floor-plans.mdx#service-time-and-state)
- [Passer de la liste au plan sur mobile](../../src/content/help/fr/tables-floors/floor-plans.mdx#mobile-terminal)

### [Accès aux tables, statuts et assistance](../../src/content/help/fr/tables-floors/staff-and-assistance.mdx)

Identifiant : `table-service-policy`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodypos.

- [Affecter salles, sections et tables](../../src/content/help/fr/tables-floors/staff-and-assistance.mdx#assign)
- [Maintenir l’état des tables](../../src/content/help/fr/tables-floors/staff-and-assistance.mdx#status)
- [Reprendre la bonne occupation d’une table](../../src/content/help/fr/tables-floors/staff-and-assistance.mdx#resume-confirmed-table-service)
- [Vérifier les seuils et la clôture d’une table](../../src/content/help/fr/tables-floors/staff-and-assistance.mdx#timer-settings-and-close)
- [Configurer les demandes d’assistance](../../src/content/help/fr/tables-floors/staff-and-assistance.mdx#assistance)
- [Retrouver les outils de service sur mobile](../../src/content/help/fr/tables-floors/staff-and-assistance.mdx#mobile-terminal)
- [Fermer la bonne session après un paiement accepté](../../src/content/help/fr/tables-floors/staff-and-assistance.mdx#paid-table-close-recovery)

### [Créer et imprimer les QR de table](../../src/content/help/fr/tables-floors/qr-design-and-print.mdx)

Identifiant : `table-qr-design`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Personnaliser la carte QR](../../src/content/help/fr/tables-floors/qr-design-and-print.mdx#design)
- [Imprimer et vérifier les destinations](../../src/content/help/fr/tables-floors/qr-design-and-print.mdx#print)

## delivery

### [Zones, frais et calendriers de livraison](../../src/content/help/fr/delivery/zones-and-schedules.mdx)

Identifiant : `delivery-zones`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Créer une zone de livraison](../../src/content/help/fr/delivery/zones-and-schedules.mdx#zone)
- [Cibler un code postal français précis](../../src/content/help/fr/delivery/zones-and-schedules.mdx#postal-codes)
- [Tester une zone par département](../../src/content/help/fr/delivery/zones-and-schedules.mdx#department-coverage)
- [Répartir les codes postaux par jours et tarif](../../src/content/help/fr/delivery/zones-and-schedules.mdx#postal-day-groups)
- [Définir frais et minimums](../../src/content/help/fr/delivery/zones-and-schedules.mdx#fees)
- [Configurer jours et créneaux](../../src/content/help/fr/delivery/zones-and-schedules.mdx#calendar)
- [Configurer la livraison du jour même](../../src/content/help/fr/delivery/zones-and-schedules.mdx#same-day)
- [Comprendre l’estimation et confirmer l’horaire](../../src/content/help/fr/delivery/zones-and-schedules.mdx#estimate)
- [Vérifier les priorités et les sauvegardes](../../src/content/help/fr/delivery/zones-and-schedules.mdx#precedence)
- [Tester la date de passage d’une commande](../../src/content/help/fr/delivery/zones-and-schedules.mdx#ordering-simulation-clock)
- [Fermer les commandes avant une livraison](../../src/content/help/fr/delivery/zones-and-schedules.mdx#order-deadlines)

### [Dispatch et planification des tournées](../../src/content/help/fr/delivery/dispatch-and-routes.mdx)

Identifiant : `delivery-dispatch`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb, foodypos.

- [Rembourser ou annuler un paiement en ligne Verifone](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#verifone-admin-money-operations)
- [Vérifier le plafond de préautorisation au poids](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#weight-hold-margin)
- [Choisir les livraisons d’une date](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#date)
- [Lire le tableau de répartition](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#dispatch-workspace)
- [Partager une tournée](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#share-courier-route)
- [Parcourir une tournée en plein écran](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#fullscreen-route-map)
- [Retrouver une tournée passée](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#route-history)
- [Affecter coursiers et arrêts](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#assign)
- [Insérer une nouvelle commande dans une tournée](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#insert-planned-delivery)
- [Vérifier une tournée calculée](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#optimize)
- [Choisir les contraintes horaires de la tournée](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#order-time-windows)
- [Enregistrer et suivre l’avancement](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#dispatch)
- [Corriger l’adresse d’un arrêt](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#correct-delivery-address)
- [Définir le départ et l’arrivée de chaque livreur](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#endpoints)
- [Régler le créneau communiqué au client](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#customer-window)
- [Joindre un fichier au rappel WhatsApp](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#whatsapp-media)
- [Faire une exception de formule sur une commande](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#internal-combo-substitution)
- [Conserver l’origine du stock lors d’un déplacement](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#carte-series-stock)
- [Comprendre un calcul en attente](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#routing-service-limits)
- [Accès aux nouveaux réglages](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#related-service-controls)
- [Prévisualiser et envoyer les rappels de la date](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#delivery-whatsapp-dispatch)
- [Utiliser la destination enregistrée du livreur](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#courier-profile-destination)
- [Code caisse à l’activation du personnel](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#staff-activation-pos-code)
- [Préparer un compte Google propre à votre établissement](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#google-account-guide)
- [Annuler un départ lancé par erreur](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#undo-departure)
- [Consulter le mode d’un autre livreur](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#superadmin-courier-mode)
- [Lire la dernière position reçue](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#courier-position)
- [Vérifier les confirmations indépendantes](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#independent-lifecycle-confirmations)
- [Tester la date de passage d’une commande](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#ordering-simulation-clock)
- [Suivre les départs et les résultats](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#courier-results-and-reminders)
- [Que devient un ancien lien de tournée de vente ?](../../src/content/help/fr/delivery/dispatch-and-routes.mdx#retired-sales-links)

### [Comparer les tournées de livraison](../../src/content/help/fr/delivery/compare-routes.mdx)

Identifiant : `delivery-route-overview`. Public : public. Disponibilité : available. Services : foodyadmin.

- [Comparer et ouvrir les tournées du jour](../../src/content/help/fr/delivery/compare-routes.mdx#compare-routes)
- [Choisir ce que voit le livreur](../../src/content/help/fr/delivery/compare-routes.mdx#courier-preview-access)
- [Déplacer les arrêts avant le départ](../../src/content/help/fr/delivery/compare-routes.mdx#reorder-route-stops)

### [Parcours coursier et confirmation des livraisons](../../src/content/help/fr/delivery/courier-workspace.mdx)

Identifiant : `courier`. Public : public. Disponibilité : available. Services : foodyadmin.

- [Ouvrir la tournée affectée](../../src/content/help/fr/delivery/courier-workspace.mdx#itinerary)
- [Ouvrir un lien de tournée](../../src/content/help/fr/delivery/courier-workspace.mdx#open-shared-route)
- [Naviguer et contacter](../../src/content/help/fr/delivery/courier-workspace.mdx#navigate)
- [Confirmer le résultat réel](../../src/content/help/fr/delivery/courier-workspace.mdx#complete)
- [Vérifier le plan et démarrer la tournée](../../src/content/help/fr/delivery/courier-workspace.mdx#departure-settings)
- [Consulter un arrêt en attente de calcul](../../src/content/help/fr/delivery/courier-workspace.mdx#routing-service-limits)
- [Ajuster la carte et retrouver un arrêt](../../src/content/help/fr/delivery/courier-workspace.mdx#map-timeline-panel)
- [Corriger un démarrage de test](../../src/content/help/fr/delivery/courier-workspace.mdx#accidental-departure)
- [Consulter le mode d’un autre livreur](../../src/content/help/fr/delivery/courier-workspace.mdx#superadmin-courier-selection)
- [Vérifier le suivi de position du livreur](../../src/content/help/fr/delivery/courier-workspace.mdx#live-location)
- [Activer les rappels de tournée](../../src/content/help/fr/delivery/courier-workspace.mdx#route-reminders)

### [Adresses et cartes Google pour les livraisons](../../src/content/help/fr/delivery/maps-and-usage.mdx)

Identifiant : `maps-usage`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver, foodyweb.

- [Régler les suggestions du site](../../src/content/help/fr/delivery/maps-and-usage.mdx#storefront)
- [Corriger un arrêt](../../src/content/help/fr/delivery/maps-and-usage.mdx#address)
- [Retrouver les arrêts sur la carte](../../src/content/help/fr/delivery/maps-and-usage.mdx#route)

### [Créer son compte Google et préparer ses clés API pour Foody](../../src/content/help/fr/delivery/google-account-and-api-keys.mdx)

Identifiant : `google-account-setup`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [1. Créer ou choisir le compte Google de l’établissement](../../src/content/help/fr/delivery/google-account-and-api-keys.mdx#account)
- [2. Créer un projet Google Cloud dédié](../../src/content/help/fr/delivery/google-account-and-api-keys.mdx#project)
- [3. Associer la facturation de votre établissement](../../src/content/help/fr/delivery/google-account-and-api-keys.mdx#billing)
- [4. Activer uniquement les API confirmées par Foody](../../src/content/help/fr/delivery/google-account-and-api-keys.mdx#services)
- [5. Créer et restreindre les clés API serveur](../../src/content/help/fr/delivery/google-account-and-api-keys.mdx#keys)
- [6. Créer une clé navigateur seulement si Foody la demande](../../src/content/help/fr/delivery/google-account-and-api-keys.mdx#browser)
- [7. Préparer l’authentification de l’optimisation, si demandée](../../src/content/help/fr/delivery/google-account-and-api-keys.mdx#service-account)
- [8. Régler alertes et quotas avant les essais](../../src/content/help/fr/delivery/google-account-and-api-keys.mdx#costs)
- [9. Transmettre le dossier à Foody en deux temps](../../src/content/help/fr/delivery/google-account-and-api-keys.mdx#handoff)
- [10. Vérifier l’activation et l’usage de votre projet](../../src/content/help/fr/delivery/google-account-and-api-keys.mdx#verify)
- [11. Comprendre les autres services Google et remplacer une clé](../../src/content/help/fr/delivery/google-account-and-api-keys.mdx#other-google-services)

## catering

### [Services, catalogue et offres catering](../../src/content/help/fr/catering/services-and-catalog.mdx)

Identifiant : `catering-catalog`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Créer et activer un service](../../src/content/help/fr/catering/services-and-catalog.mdx#service)
- [Maintenir groupes et articles](../../src/content/help/fr/catering/services-and-catalog.mdx#catalog)
- [Composer offres et formules](../../src/content/help/fr/catering/services-and-catalog.mdx#offers)

### [Questions, planning et tarifs catering](../../src/content/help/fr/catering/flow-and-pricing.mdx)

Identifiant : `catering-flow`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Configurer les étapes client](../../src/content/help/fr/catering/flow-and-pricing.mdx#steps)
- [Maintenir les règles tarifaires](../../src/content/help/fr/catering/flow-and-pricing.mdx#rules)

### [Examiner les devis catering](../../src/content/help/fr/catering/review-quotes.mdx)

Identifiant : `catering-quotes`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Approuver ou refuser un devis](../../src/content/help/fr/catering/review-quotes.mdx#review)
- [Vérifier acompte et preuve de remboursement](../../src/content/help/fr/catering/review-quotes.mdx#deposit)

### [Événements catering et solde](../../src/content/help/fr/catering/events-and-balance.mdx)

Identifiant : `catering-events`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Vérifier l’événement accepté](../../src/content/help/fr/catering/events-and-balance.mdx#planning)
- [Gérer une autorisation de solde compatible](../../src/content/help/fr/catering/events-and-balance.mdx#balance)

### [Établissements et routage catering](../../src/content/help/fr/catering/branches-and-routing.mdx)

Identifiant : `catering-routing`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Maintenir les établissements éligibles](../../src/content/help/fr/catering/branches-and-routing.mdx#branches)
- [Régler les règles de routage](../../src/content/help/fr/catering/branches-and-routing.mdx#rules)

## chains

### [Chaînes et gestion des établissements](../../src/content/help/fr/chains/branches-and-dashboard.mdx)

Identifiant : `chains`. Public : public. Disponibilité : available. Services : foodyadmin, foodyweb.

- [Choisir le bon établissement](../../src/content/help/fr/chains/branches-and-dashboard.mdx#scope)
- [Vérifier la présence publique](../../src/content/help/fr/chains/branches-and-dashboard.mdx#publication)

## communications

### [Connecter et utiliser WhatsApp](../../src/content/help/fr/communications/whatsapp.mdx)

Identifiant : `whatsapp`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Connecter un expéditeur](../../src/content/help/fr/communications/whatsapp.mdx#connection)
- [Utiliser Meta coexistence sous activation](../../src/content/help/fr/communications/whatsapp.mdx#meta)
- [Lire l’historique des messages](../../src/content/help/fr/communications/whatsapp.mdx#delivery)
- [Créer un modèle avec photo ou PDF](../../src/content/help/fr/communications/whatsapp.mdx#media-templates)
- [Gérer les fichiers et vérifier les envois](../../src/content/help/fr/communications/whatsapp.mdx#media-library)
- [Vérifier le rappel de livraison calculé](../../src/content/help/fr/communications/whatsapp.mdx#route-delivery-window)
- [Choisir le mode d’envoi du rappel](../../src/content/help/fr/communications/whatsapp.mdx#delivery-reminder-review-and-send)
- [Envoyer un message WhatsApp pour une ou plusieurs commandes](../../src/content/help/fr/communications/whatsapp.mdx#unified-order-whatsapp)
- [Récupérer automatiquement l’image du modèle Meta](../../src/content/help/fr/communications/whatsapp.mdx#meta-template-image-sync)
- [Choisir le destinataire WhatsApp du client](../../src/content/help/fr/communications/whatsapp.mdx#customer-whatsapp-recipient)
- [Débloquer un aperçu avec un numéro invalide](../../src/content/help/fr/communications/whatsapp.mdx#invalid-recipient-recovery)
- [Affecter un modèle WhatsApp approuvé à une notification](../../src/content/help/fr/communications/whatsapp.mdx#assign-notification)

### [Modèles et automatisations de messages](../../src/content/help/fr/communications/templates-and-automation.mdx)

Identifiant : `message-templates`. Public : public. Disponibilité : available. Services : foodyadmin, foodyserver.

- [Créer et vérifier un modèle](../../src/content/help/fr/communications/templates-and-automation.mdx#template)
- [Associer les messages aux étapes](../../src/content/help/fr/communications/templates-and-automation.mdx#stage)
- [Associer le fichier à la notification](../../src/content/help/fr/communications/templates-and-automation.mdx#media-binding)
- [Vérifier le rappel de livraison calculé](../../src/content/help/fr/communications/templates-and-automation.mdx#route-delivery-window)
- [Choisir le mode d’envoi du rappel](../../src/content/help/fr/communications/templates-and-automation.mdx#delivery-reminder-review-and-send)
- [Récupérer automatiquement l’image du modèle Meta](../../src/content/help/fr/communications/templates-and-automation.mdx#meta-template-image-sync)

### [Expéditeur et modèles d’e-mails du restaurant](../../src/content/help/fr/communications/email-templates.mdx)

Identifiant : `email-templates`. Public : public. Disponibilité : local-release-unverified. Services : foodyadmin, foodyserver.

- [Connecter une boîte mail](../../src/content/help/fr/communications/email-templates.mdx#sender)
- [Choisir le bon message](../../src/content/help/fr/communications/email-templates.mdx#routing)
- [Personnaliser les e-mails des comptes clients](../../src/content/help/fr/communications/email-templates.mdx#customer-emails)
- [Retrouver le déclencheur](../../src/content/help/fr/communications/email-templates.mdx#triggers)
- [Composer un e-mail](../../src/content/help/fr/communications/email-templates.mdx#design)
- [Insérer une variable dans le texte](../../src/content/help/fr/communications/email-templates.mdx#variables)
- [Prévoir les données manquantes](../../src/content/help/fr/communications/email-templates.mdx#missing-data)
- [Tester et publier](../../src/content/help/fr/communications/email-templates.mdx#test-publish)

## guest

### [Commander en ligne côté client](../../src/content/help/fr/guest/online-ordering.mdx)

Identifiant : `guest-ordering`. Public : public. Disponibilité : available. Services : foodyserver, foodyweb.

- [Vérifier le plafond de préautorisation au poids](../../src/content/help/fr/guest/online-ordering.mdx#weight-hold-margin)
- [Payer en ligne avec Apple Pay ou Google Pay](../../src/content/help/fr/guest/online-ordering.mdx#verifone-wallet-checkout)
- [Choisir une carte puis un groupe](../../src/content/help/fr/guest/online-ordering.mdx#choose-menu-and-group)
- [Composer le panier](../../src/content/help/fr/guest/online-ordering.mdx#basket)
- [Choisir une adresse sur téléphone](../../src/content/help/fr/guest/online-ordering.mdx#mobile-fulfillment)
- [Choisir coordonnées et remise](../../src/content/help/fr/guest/online-ordering.mdx#fulfillment)
- [Choisir une date à l’avance au paiement](../../src/content/help/fr/guest/online-ordering.mdx#checkout-calendar)
- [Payer et vérifier la confirmation](../../src/content/help/fr/guest/online-ordering.mdx#payment)
- [Adhérer en validant une commande](../../src/content/help/fr/guest/online-ordering.mdx#checkout-loyalty-choice)
- [Payer par carte sur le site du restaurant](../../src/content/help/fr/guest/online-ordering.mdx#verifone-iframe-payment)
- [Se connecter avant de commander](../../src/content/help/fr/guest/online-ordering.mdx#customer-sign-in-methods)
- [Accès aux nouveaux réglages](../../src/content/help/fr/guest/online-ordering.mdx#related-service-controls)
- [Vérifier les choix conditionnels d’un article](../../src/content/help/fr/guest/online-ordering.mdx#conditional-item-choices)
- [Renseigner un téléphone valide](../../src/content/help/fr/guest/online-ordering.mdx#contact-phone)
- [Piloter manuellement les commandes hebdomadaires](../../src/content/help/fr/guest/online-ordering.mdx#manual-weekly-ordering)
- [Photos des produits](../../src/content/help/fr/guest/online-ordering.mdx#product-photos)
- [Panier préparé et présentation du restaurant](../../src/content/help/fr/guest/online-ordering.mdx#prepared-order-existing-cart)
- [Utiliser les espèces avec garantie bancaire facultative](../../src/content/help/fr/guest/online-ordering.mdx#stancer-cash-guarantee)
- [Laisser une option facultative vide](../../src/content/help/fr/guest/online-ordering.mdx#option-choice-requirement)
- [Vérifier les confirmations indépendantes](../../src/content/help/fr/guest/online-ordering.mdx#independent-lifecycle-confirmations)
- [Événements et empreintes bancaires](../../src/content/help/fr/guest/online-ordering.mdx#event-orders)
- [Comprendre les produits prêts et les échéances](../../src/content/help/fr/guest/online-ordering.mdx#ready-products-and-cutoffs)
- [Renseigner les coordonnées de livraison](../../src/content/help/fr/guest/online-ordering.mdx#delivery-contact-details)
- [Changer de mode quand la boutique demande de choisir d’abord](../../src/content/help/fr/guest/online-ordering.mdx#service-first)
- [Accès commercial en développement](../../src/content/help/fr/guest/online-ordering.mdx#versioned-commercial-access)
- [Vérifier le téléphone de contact](../../src/content/help/fr/guest/online-ordering.mdx#contact-phone-format)
- [Choisir un jour servi](../../src/content/help/fr/guest/online-ordering.mdx#series-service-days)
- [Assistant de commande](../../src/content/help/fr/guest/online-ordering.mdx#ordering-assistant-guide)

### [Utiliser l’assistant de commande](../../src/content/help/fr/guest/ordering-assistant.mdx)

Identifiant : `guest-ordering-assistant`. Public : public. Disponibilité : available. Services : foodyserver, foodyweb.

- [Demander conseil ou composer un repas](../../src/content/help/fr/guest/ordering-assistant.mdx#ask-order-assistant)
- [Examiner un plat et ajouter un accord](../../src/content/help/fr/guest/ordering-assistant.mdx#review-product-and-pairing)
- [Retrouver ses plats favoris](../../src/content/help/fr/guest/ordering-assistant.mdx#remember-a-dish)

### [Suivi, reçus et moyens enregistrés](../../src/content/help/fr/guest/tracking-and-account.mdx)

Identifiant : `guest-account-tracking`. Public : public. Disponibilité : available. Services : foodyserver, foodyweb, foodylanding.

- [Se connecter avant de commander](../../src/content/help/fr/guest/tracking-and-account.mdx#entry-sign-in)
- [Se déconnecter pour commander sans compte](../../src/content/help/fr/guest/tracking-and-account.mdx#order-as-guest-after-sign-out)
- [Lire l’état de commande](../../src/content/help/fr/guest/tracking-and-account.mdx#tracking)
- [Accéder à l’historique et aux reçus](../../src/content/help/fr/guest/tracking-and-account.mdx#history)
- [Suivre les gains par commande](../../src/content/help/fr/guest/tracking-and-account.mdx#online-credits)
- [Retrouver les ajustements de la carte](../../src/content/help/fr/guest/tracking-and-account.mdx#track-adjustments)
- [Gérer l’enregistrement d’un moyen](../../src/content/help/fr/guest/tracking-and-account.mdx#methods)
- [Vérifier l’aperçu des liens de reçu, de confirmation et de suivi](../../src/content/help/fr/guest/tracking-and-account.mdx#link-preview)
- [Choisir sa méthode de connexion](../../src/content/help/fr/guest/tracking-and-account.mdx#social-and-password)
- [Retrouver l’accès à son compte depuis un restaurant](../../src/content/help/fr/guest/tracking-and-account.mdx#restaurant-recovery)
- [Comprendre les données de connexion](../../src/content/help/fr/guest/tracking-and-account.mdx#sign-in-privacy)
- [Se connecter pendant la commande](../../src/content/help/fr/guest/tracking-and-account.mdx#optional-entry-access)
- [Corriger un téléphone mémorisé](../../src/content/help/fr/guest/tracking-and-account.mdx#saved-phone-validation)
- [Ouvrir un panier préparé pour Sumit](../../src/content/help/fr/guest/tracking-and-account.mdx#prepared-sumit-basket)
- [Vérifier les confirmations indépendantes](../../src/content/help/fr/guest/tracking-and-account.mdx#independent-lifecycle-confirmations)
- [Panier préparé et présentation du restaurant](../../src/content/help/fr/guest/tracking-and-account.mdx#prepared-order-existing-cart)
- [Retrouver sa confirmation](../../src/content/help/fr/guest/tracking-and-account.mdx#order-email)

### [Commander avec le QR de table](../../src/content/help/fr/guest/table-qr.mdx)

Identifiant : `guest-table`. Public : public. Disponibilité : available. Services : foodyserver, foodyweb.

- [Rejoindre la bonne table](../../src/content/help/fr/guest/table-qr.mdx#session)
- [Commander et demander de l’aide](../../src/content/help/fr/guest/table-qr.mdx#ordering)
- [Lorsque l’équipe ferme la table](../../src/content/help/fr/guest/table-qr.mdx#service-ended)
- [Vérifier les confirmations indépendantes](../../src/content/help/fr/guest/table-qr.mdx#independent-lifecycle-confirmations)
- [Partager des idées à table](../../src/content/help/fr/guest/table-qr.mdx#table-ordering-ideas)

### [Envoyer une demande catering](../../src/content/help/fr/guest/catering-request.mdx)

Identifiant : `guest-catering`. Public : public. Disponibilité : available. Services : foodyserver, foodyweb.

- [Compléter le parcours catering](../../src/content/help/fr/guest/catering-request.mdx#request)
- [Renseigner un téléphone valide](../../src/content/help/fr/guest/catering-request.mdx#contact-phone)
- [Vérifier le téléphone de contact](../../src/content/help/fr/guest/catering-request.mdx#contact-phone-format)

## internal

### [Accès interne et tableau de bord](internal/fr/access-and-dashboard.md)

Identifiant : `backoffice-access`. Public : internal. Disponibilité : available. Services : foodybackoffice, foodyserver.

- [Vérifier le périmètre opérateur](internal/fr/access-and-dashboard.md#access)
- [Lire les indicateurs plateforme](internal/fr/access-and-dashboard.md#dashboard)
- [Accès aux nouveaux réglages](internal/fr/access-and-dashboard.md#related-service-controls)
- [Retrouver un outil du Backoffice](internal/fr/access-and-dashboard.md#navigation)
- [Application et journal de connexion](internal/fr/access-and-dashboard.md#connection-security)
- [Assister un restaurant avec son compte nominatif](internal/fr/access-and-dashboard.md#assist-restaurant)

### [Création interne de restaurants et utilisateurs](internal/fr/restaurant-onboarding.md)

Identifiant : `backoffice-onboarding`. Public : internal. Disponibilité : available. Services : foodybackoffice, foodyserver.

- [Préparer une création de restaurant](internal/fr/restaurant-onboarding.md#create)
- [Gérer les utilisateurs autorisés](internal/fr/restaurant-onboarding.md#users)
- [Accès aux nouveaux réglages](internal/fr/restaurant-onboarding.md#related-service-controls)
- [Rechercher des restaurants et des utilisateurs](internal/fr/restaurant-onboarding.md#search)
- [Accès commercial en développement](internal/fr/restaurant-onboarding.md#versioned-commercial-access)
- [Envoyer un lien de mot de passe au propriétaire](internal/fr/restaurant-onboarding.md#send-owner-password-link)

### [Fonctions, abonnements et paiements internes](internal/fr/features-and-payments.md)

Identifiant : `backoffice-entitlements`. Public : internal. Disponibilité : available. Services : foodybackoffice, foodyserver.

- [Retrouver la souscription et les accès d’un restaurant](internal/fr/features-and-payments.md#backoffice-restaurant-subscription)
- [Rembourser ou annuler un paiement en ligne Verifone](internal/fr/features-and-payments.md#verifone-admin-money-operations)
- [Garder la page de paiement lisible](internal/fr/features-and-payments.md#verifone-readable-hosted-theme)
- [Rattacher un thème Checkout créé dans Verifone Central](internal/fr/features-and-payments.md#link-verifone-central-theme)
- [Choisir le parcours carte Verifone d’un restaurant](internal/fr/features-and-payments.md#configure-verifone-cst-card-form)
- [Activer Verifone iframe pour un restaurant](internal/fr/features-and-payments.md#configure-verifone-iframe)
- [Configurer Apple Pay et Google Pay dans Foody](internal/fr/features-and-payments.md#configure-verifone-direct-wallets)
- [Vérifier affectations de fonctions et plans](internal/fr/features-and-payments.md#entitlements)
- [Configurer l’infrastructure de paiement](internal/fr/features-and-payments.md#providers)
- [Attribuer les quotas des services externes](internal/fr/features-and-payments.md#external-api-allocation)
- [Intégration du panier préparé Sumit](internal/fr/features-and-payments.md#prepared-sumit-checkout-integration)
- [Consulter les réglages Cibus partagés](internal/fr/features-and-payments.md#cibus-platform-settings)
- [Modifier les formules, modules et tarifs](internal/fr/features-and-payments.md#backoffice-software-catalogue)
- [Préparer les documents commerciaux](internal/fr/features-and-payments.md#commercial-documents-entry)

### [Retrait de l’écran Market](internal/fr/market-and-prospects.md)

Identifiant : `backoffice-market`. Public : internal. Disponibilité : retired. Services : foodybackoffice, foodyserver.

- [Segments existants](internal/fr/market-and-prospects.md#segments)
- [Prospects existants](internal/fr/market-and-prospects.md#prospects)

### [Catalogue et médias internes partagés](internal/fr/catalog-and-assets.md)

Identifiant : `backoffice-assets`. Public : internal. Disponibilité : available. Services : foodybackoffice, foodyserver.

- [Gérer le catalogue d’un restaurant](internal/fr/catalog-and-assets.md#catalog)
- [Générer et vérifier les icônes](internal/fr/catalog-and-assets.md#icons)
- [Maintenir les diapositives de connexion](internal/fr/catalog-and-assets.md#login-slides)

### [Opérations, infrastructure et clonage internes](internal/fr/operations-and-cloning.md)

Identifiant : `backoffice-operations`. Public : internal. Disponibilité : available. Services : foodybackoffice, foodyserver.

- [Examiner les statuts](internal/fr/operations-and-cloning.md#status)
- [Vérifier les contrôles d’infrastructure](internal/fr/operations-and-cloning.md#infra)
- [Prévisualiser un clonage avant import](internal/fr/operations-and-cloning.md#clone)
- [Restaurer un instantané de production validé en développement](internal/fr/operations-and-cloning.md#refresh-development-data)
- [Vérifier Google Maps pour la livraison en développement](internal/fr/operations-and-cloning.md#check-development-google-delivery)
- [Choisir le fournisseur IA de Foody et autoriser une démo](internal/fr/operations-and-cloning.md#ordering-ai-demo)
- [Comparer les coûts IA par établissement](internal/fr/operations-and-cloning.md#monitor-ai-usage)
- [Configurer les tarifs IA et les jetons inclus par abonnement](internal/fr/operations-and-cloning.md#simulate-ai-pricing)

### [Contrats API et opérations de livraison](internal/fr/api-and-release.md)

Identifiant : `platform-api`. Public : internal. Disponibilité : available. Services : foodybackoffice, foodyserver, foodyweb, foodypos.

- [Vérifier la restauration d’un instantané dev](internal/fr/api-and-release.md#development-snapshot-restore)
- [Vérifier l’émission des cartes de fidélité personnelles](internal/fr/api-and-release.md#loyalty-wallet-customer-issuance)
- [Rembourser ou annuler un paiement en ligne Verifone](internal/fr/api-and-release.md#verifone-admin-money-operations)
- [Garder la page de paiement lisible](internal/fr/api-and-release.md#verifone-readable-hosted-theme)
- [Rattacher un thème Checkout créé dans Verifone Central](internal/fr/api-and-release.md#link-verifone-central-theme)
- [Vérifier le plafond de préautorisation au poids](internal/fr/api-and-release.md#weight-hold-margin)
- [Vérifier les contrats des transactions et du tiroir-caisse POS](internal/fr/api-and-release.md#pos-ledger-cash-drawer-contract)
- [Vérifier les paiements ponctuels Verifone.js dans CST](internal/fr/api-and-release.md#verifone-cst-card-form-contract)
- [Valider les wallets Verifone en intégration directe](internal/fr/api-and-release.md#verifone-direct-wallet-contract)
- [Maintenir les contrats API contextualisés](internal/fr/api-and-release.md#contracts)
- [Valider et promouvoir le même artefact](internal/fr/api-and-release.md#release)
- [Vérifier l’impact documentaire](internal/fr/api-and-release.md#help)
- [Contrat des pièces jointes WhatsApp](internal/fr/api-and-release.md#whatsapp-media-contract)
- [Faire une exception de formule sur une commande](internal/fr/api-and-release.md#internal-combo-substitution-contract)
- [Attendre le paiement au comptoir avant la cuisine](internal/fr/api-and-release.md#counter-terminal-payment-before-kitchen)
- [Synchroniser le corpus du parcours mobile](internal/fr/api-and-release.md#mobile-help-corpus)
- [Résoudre les suggestions de rue Google](internal/fr/api-and-release.md#google-street-refinement)
- [Activer Facebook et Apple pour les clients](internal/fr/api-and-release.md#customer-social-sign-in)
- [Transactions de publication de carte et de stock de vente](internal/fr/api-and-release.md#carte-publication-stock-contract)
- [Vérifier les grilles POS imbriquées](internal/fr/api-and-release.md#pos-display-group-hierarchy)
- [Synchroniser la procédure du journal des stocks](internal/fr/api-and-release.md#stock-history-only-corpus)
- [Sauvegarder les stocks hors série](internal/fr/api-and-release.md#library-restock)
- [Code caisse à l’activation du personnel](internal/fr/api-and-release.md#staff-activation-pos-code)
- [Contrat des modificateurs conditionnels](internal/fr/api-and-release.md#modifier-position-contract)
- [Contrat des dimensions de variante](internal/fr/api-and-release.md#descriptive-variant-contract)
- [Vérifier le panneau WhatsApp unifié](internal/fr/api-and-release.md#unified-whatsapp-order-composer)
- [Image de modèle WhatsApp Meta](internal/fr/api-and-release.md#meta-template-image-proxy)
- [Vérifier la série courante sans commande](internal/fr/api-and-release.md#weekly-series-rollover)
- [Piloter manuellement les commandes hebdomadaires](internal/fr/api-and-release.md#manual-weekly-ordering)
- [Convertir les réservations d’une série en cours](internal/fr/api-and-release.md#series-stock-mode-conversion)
- [Confirmer la règle avec le stock](internal/fr/api-and-release.md#immediate-product-rule-confirmation)
- [Source explicite du stock et réservations](internal/fr/api-and-release.md#explicit-recipe-stock-source)
- [Contrat borné de progression et de reprise](internal/fr/api-and-release.md#order-lifecycle-scoped-contract)
- [Vérifier la période personnelle avant déconnexion](internal/fr/api-and-release.md#personal-shift-end-preflight)
- [Intégration du panier préparé Sumit](internal/fr/api-and-release.md#prepared-sumit-checkout-integration)
- [Panier préparé et présentation du restaurant](internal/fr/api-and-release.md#prepared-order-existing-cart)
- [Calendriers de livraison par jours](internal/fr/api-and-release.md#delivery-weekday-contract)
- [Contrat des choix de variante facultatifs](internal/fr/api-and-release.md#option-choice-requirement)
- [Contrat additif des confirmations de commande](internal/fr/api-and-release.md#order-lifecycle-v2-contract)
- [Publier le contrat EOD avant le POS](internal/fr/api-and-release.md#end-of-day-protocol)
- [Affectation de caisse principale depuis Matériel](internal/fr/api-and-release.md#cash-counter-inventory-assignment)
- [Vérifier les compteurs SHVA dans le Z](internal/fr/api-and-release.md#end-of-day-shva-counts)
- [Évaluer un panier avec une heure simulée privée](internal/fr/api-and-release.md#ordering-simulation-clock)
- [Compatibilité de l’acceptation programmée](internal/fr/api-and-release.md#scheduled-acceptance-capability)
- [Réserver l’encaissement physique avant l’envoi natif](internal/fr/api-and-release.md#pos-terminal-collection-contract)
- [Lire les références des rapports POS finalisés](internal/fr/api-and-release.md#scoped-end-of-day-report-history)
- [Choix staff du plan de production](internal/fr/api-and-release.md#manual-production-plan-choice)
- [Déployer la demande de reçu par appareil](internal/fr/api-and-release.md#device-receipt-contract)
- [Déclarations du parc de terminaux](internal/fr/api-and-release.md#terminal-fleet-declarations)
- [Préparer un changement de terminal](internal/fr/api-and-release.md#terminal-fleet-change-requests)
- [Tester la maintenance Ashrait sur un terminal CST](internal/fr/api-and-release.md#terminal-fleet-cst-maintenance)
- [Préparer les contrats de disponibilité configurables](internal/fr/api-and-release.md#configurable-fulfillment-compatibility)
- [Authentifier le contexte financier du POS courant](internal/fr/api-and-release.md#current-pos-financial-context)
- [Contrat de navigation et de résultat livreur](internal/fr/api-and-release.md#courier-stop-results)
- [Réinitialiser les données de commande et de caisse d’un restaurant de test](internal/fr/api-and-release.md#reset-order-and-cash-test-data)
- [Vérifier le catalogue logiciel et les droits côté Backoffice](internal/fr/api-and-release.md#backoffice-module-access-contract)
- [Oublier un appareil ou le supprimer de l’inventaire](internal/fr/api-and-release.md#forget-device-inventory)
- [Déployer la protection des accès en développement](internal/fr/api-and-release.md#authentication-security-rollout)
- [Limiter les documents fiscaux natifs aux essais](internal/fr/api-and-release.md#native-fiscal-test-scope)
- [Terminer la connexion par compte à la caisse](internal/fr/api-and-release.md#confirm-account-pos-sign-in)
- [Activer le push d’impression en développement](internal/fr/api-and-release.md#development-print-push)
- [Visibilité et ordre des tournées partagées](internal/fr/api-and-release.md#courier-preview-and-manual-sequence)

### [Aperçus internes et alias de routes](internal/fr/design-previews.md)

Identifiant : `design-sandboxes`. Public : internal. Disponibilité : available. Services : foodyadmin, foodyweb.

- [Vérifier les aperçus](internal/fr/design-previews.md#preview)

### [Socle applicatif partagé](internal/fr/shared-runtime.md)

Identifiant : `shared-runtime`. Public : internal. Disponibilité : available. Services : foodyadmin, foodybackoffice, foodyserver, foodyweb, foodypos, foodylanding, foodyowner.

- [Vérifier la disponibilité de Wallet sur le site client](internal/fr/shared-runtime.md#loyalty-wallet-web-capabilities)
- [Distinguer rapports, espèces et dépôt carte](internal/fr/shared-runtime.md#pos-reports-navigation)
- [Rembourser ou annuler un paiement en ligne Verifone](internal/fr/shared-runtime.md#verifone-admin-money-operations)
- [Vérifier le plafond de préautorisation au poids](internal/fr/shared-runtime.md#weight-hold-margin)
- [Vérifier les changements du socle](internal/fr/shared-runtime.md#classify)
- [Client des fichiers privés WhatsApp](internal/fr/shared-runtime.md#whatsapp-media-client)
- [Faire une exception de formule sur une commande](internal/fr/shared-runtime.md#internal-combo-substitution-contract)
- [Valider le clavier dans le sélecteur de remise](internal/fr/shared-runtime.md#mobile-fulfillment-viewport)
- [Contrôler les choix de connexion client](internal/fr/shared-runtime.md#customer-social-choice)
- [Conserver le journal des stocks en lecture seule](internal/fr/shared-runtime.md#sale-stock-history-read-only)
- [Vérifier l’accès discret à la connexion](internal/fr/shared-runtime.md#optional-entry-access)
- [Contrat des modificateurs conditionnels](internal/fr/shared-runtime.md#modifier-position-contract)
- [Contrat des dimensions de variante](internal/fr/shared-runtime.md#descriptive-variant-contract)
- [Vérifier le panneau WhatsApp unifié](internal/fr/shared-runtime.md#unified-whatsapp-order-composer)
- [Vérifier les surfaces du terminal mobile](internal/fr/shared-runtime.md#mobile-terminal)
- [Vérifier les pages compactes du terminal](internal/fr/shared-runtime.md#mobile-terminal-pages)
- [Vérifier la série courante sans commande](internal/fr/shared-runtime.md#weekly-series-rollover)
- [Intégration du panier préparé Sumit](internal/fr/shared-runtime.md#prepared-sumit-checkout-integration)
- [Contrat du jour même par zone et simulation de calendrier](internal/fr/shared-runtime.md#zone-same-day-contract)
- [Préparer les contrats de disponibilité configurables](internal/fr/shared-runtime.md#configurable-fulfillment-compatibility)
- [Vérifier la grille de simulation IA](internal/fr/shared-runtime.md#ai-usage-simulation)

### [Devis et bons de commande Foody](internal/fr/commercial-documents.md)

Identifiant : `backoffice-commercial-documents`. Public : internal. Disponibilité : available. Services : foodybackoffice, foodyserver.

- [Renseigner l’émetteur](internal/fr/commercial-documents.md#issuer)
- [Composer un devis ou une commande](internal/fr/commercial-documents.md#compose)
- [Distinguer paiement unique, mensualités et prépaiement](internal/fr/commercial-documents.md#schedule)
- [Vérifier et sauvegarder](internal/fr/commercial-documents.md#review)
- [Finaliser le PDF et préparer la commande](internal/fr/commercial-documents.md#finalize)

### [Pilote d’impression Foody Online en arrière-plan](internal/fr/foody-online-background-printing.md)

Identifiant : `pos-online-background-printing`. Public : internal. Disponibilité : local-release-unverified. Services : foodyserver, foodypos.

- [Préparer l’iPad et l’imprimante](internal/fr/foody-online-background-printing.md#prepare-ipad-print-profile)
- [Vérifier le réveil serveur et le Double ding](internal/fr/foody-online-background-printing.md#verify-server-wake-and-double-ding)

### [Gérer les modèles d’e-mails Foody](internal/fr/platform-email-templates.md)

Identifiant : `platform-email-templates`. Public : internal. Disponibilité : local-release-unverified. Services : foodybackoffice, foodyserver.

- [Choisir une communication Foody](internal/fr/platform-email-templates.md#scope)
- [Retrouver le déclencheur](internal/fr/platform-email-templates.md#triggers)
- [Sécurité des comptes Foody](internal/fr/platform-email-templates.md#platform-events)
- [Distinguer les avis et les pièces jointes](internal/fr/platform-email-templates.md#subscription-documents)
- [Composer un e-mail](internal/fr/platform-email-templates.md#design)
- [Insérer une variable dans le texte](internal/fr/platform-email-templates.md#variables)
- [Prévoir les données manquantes](internal/fr/platform-email-templates.md#missing-data)
- [Tester et publier](internal/fr/platform-email-templates.md#test-publish)

## Traçabilité détaillée

[inventory.json](inventory.json) conserve chaque fichier, son empreinte SHA-256, les fonctions associées, les routes, les enregistrements API, les destinations Flutter, les champs de configuration Website V3, les clés traduites des contrôles et les actions nommées. [catalog/features.json](catalog/features.json) conserve les instructions rédigées dans les trois langues. Les contrats locaux de chaque service figent le même relevé pour la CI.
