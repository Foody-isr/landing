---
title: Abonnements Foody en production et en sandbox
description: Backoffice → Payments & devices → Foody billing → Production ou Sandbox. Admin → Mon abonnement Foody.
apps: foodyadmin
tags:
  - account
  - foody-billing-sandbox
updatedAt: '2027-01-02'
featureId: foody-billing-sandbox
audience: internal
releaseStatus: local-release-unverified
---
Backoffice → Payments & devices → Foody billing → Production ou Sandbox. Admin → Mon abonnement Foody.

> **Disponibilité à confirmer**
> Cette application existe dans les sources. Ce guide ne confirme ni sa distribution publique ni sa disponibilité dans votre version installée.

## Disponibilité et accès

Un superadmin configure le marchand de Foody. Seul le propriétaire autorisé accepte le paiement. L’onglet Production est réservé à l’API de production. Les deux environnements conservent chacun leurs accès, offres, mandats et documents. Publier des tarifs dans Plans & modules ne démarre aucun paiement.

<span id="production-merchant" />

## Configurer le marchand de production

Dans **Foody billing → Production**, saisissez les valeurs de production EMEA de Foody dans **Verifone user ID**, **API key**, **Foody merchant entity ID** et **Hosted Checkout / CVV contract ID**. Pour les renouvellements, ajoutez le contrat distinct **Recurring / No-CVV contract ID** et **Reuse token scope ID**. Un champ vide conserve uniquement la valeur enregistrée dans cet environnement.

Choisissez **Foody** pour gérer les documents en interne. Réservez Invoice4U aux contrats actifs. Cochez **Allow owners to start paid subscriptions**, puis **Enable monthly and annual automatic payments** pour les essais avec carte et les renouvellements. Cliquez sur **Save production settings**. La sauvegarde ne vérifie pas le contrat. Contrôlez séparément la première vente et sa pièce.

<span id="production-routing" />

## Vérifier les souscriptions et les échéances réelles

Les dossiers de test CST restent isolés. Vérifiez l’environnement, les contrats actifs et les paiements en attente avant toute intervention. Pour interrompre les nouvelles souscriptions, désactivez leur autorisation. Les renouvellements ont leur propre interrupteur. Ne relancez jamais une vente pour obtenir la facture. Consultez la transaction chez Verifone et la file des documents de son émetteur.

<span id="merchant" />

## Configurer le marchand Verifone de Foody

Dans **Foody billing → Sandbox**, saisissez l’identifiant utilisateur CST de Foody, la clé API, l’entité et le contrat Checkout. Pour les paiements récurrents, ajoutez le contrat sans CVV et le token scope. Activez les paiements de test et les renouvellements mensuels et annuels, puis enregistrez. Sur le site de production, choisissez un seul **CST test restaurant** sans inscription à la facturation modulaire. **None** désactive le test. Avant de changer de restaurant, vérifiez tout paiement en attente et arrêtez le renouvellement actif dans l’Admin du restaurant sélectionné. Un champ d’identification laissé vide conserve sa valeur.

<span id="offer" />

## Publier un plan ou une offre sur mesure

**Plans & modules** gère les tarifs, licences et fonctionnalités du catalogue commun. Sur la fiche **Restaurants → Billing & modules → Publish a private offer**, sélectionnez **Published plan**, **Finalized quote** ou **Custom offer**. Choisissez la base dans **Access after payment** pour un devis ou une offre personnalisée. Dans cette dernière, cochez ou retirez les fonctionnalités, vérifiez les dépendances et ajustez les licences. Complétez le tarif mensuel, le tarif annuel facultatif, la TVA, la date et les conditions. Vérifiez le récapitulatif et choisissez **Publish offer**. Cette version remplace le choix public pour ce restaurant seul et conserve ses accès actuels jusqu’au paiement. Copiez le lien du propriétaire. Le titulaire se connecte avec son compte dans Admin.

<span id="pay" />

## Payer et vérifier en sandbox

En tant que propriétaire, ouvrez **Mon abonnement Foody**. Choisissez l’offre et vérifiez le total TTC. En mensuel, autorisez le débit mensuel affiché. En annuel, cochez l’autorisation séparée pour renouveler à ce montant tous les 12 mois, ou laissez-la vide pour payer une seule année. Acceptez les conditions, continuez vers Verifone avec une carte de test CST, puis vérifiez le paiement au retour. La facturation affiche la date et le montant du prochain débit pour un mandat confirmé. **Arrêter le renouvellement automatique** permet d’arrêter les prélèvements futurs.

Le paiement hébergé utilise le marchand CST de Foody pour les tests d’abonnement. En production, ouvrez la facturation du restaurant de test sélectionné dans le Backoffice. Si la page de paiement ne s’ouvre pas, la tentative peut apparaître comme non aboutie. Vérifiez si un paiement est confirmé ou en attente de vérification avant de recommencer.

<span id="registered-card" />

## Vérifier le premier paiement récurrent

Sur les nouveaux liens CST, le premier paiement porte sur tout le montant TTC. Un éventuel contrôle de carte ne doit rien encaisser. Les indications suivantes concernent uniquement les anciens liens de mandat de test.

Pour un abonnement renouvelable, retrouvez dans Verifone Central le `SIGNUP` à 0,01 ₪ et son mandat récurrent. Dans **Facturation → Abonnement**, vérifiez le montant TTC et la date sous **Mandat de test validé**. Une nouvelle souscription mensuelle dont le récapitulatif indique la première échéance à la validation déclenche la première `CHARGE` ce jour-là. Les échéances suivantes sont mensuelles. Pour un mandat en cours, vérifiez la date prévue dans **Abonnement**. Pour l’annuel renouvelable, Foody soumet le paiement de l’année d’avance après la validation, puis renouvelle tous les douze mois. La première vente au montant TTC utilise la référence du mandat suivie de `-P1`. Vérifiez le montant encaissé avant de contrôler la période payée ou la facture. Avant ce débit, le propriétaire peut annuler le mandat. Pour un ancien lien de vérification, **Carte de test vérifiée** peut encore proposer le règlement séparé à confirmer.

L’échéance mensuelle suit le jour d’origine en heure d’Israël. Si le mois suivant est plus court, elle tombe le dernier jour de ce mois. Si la vente est toujours en cours de vérification, recherchez d’abord sa référence `-P1` dans Verifone Central.

<span id="renewal" />

## Tester le premier renouvellement mensuel

Après confirmation du premier paiement et du mandat, ouvrez **Restaurants → restaurant choisi → Billing & modules**. Selon la formule acceptée, cliquez sur **Test first monthly renewal** ou **Tester le premier renouvellement annuel**. Vérifiez le montant CST et la date de début de la prochaine période, puis confirmez. Un renouvellement accepté ajoute un mois ou douze mois à partir de la fin de la période payée. Le test anticipé est disponible une fois par mandat. Si le résultat est en attente ou incertain, utilisez **Verify payment**.

<span id="measure" />

## Lire l’usage mesuré

Ouvrez **Facturation → Utilisation** pour consulter les demandes de vérification SMS, les messages de commande WhatsApp et l’activité OpenAI et Claude prise en charge pour le mois UTC. Les lectures de bons en flux apparaissent dans les compteurs de jetons d’entrée et de sortie du fournisseur utilisé, OpenAI ou Claude. Le relevé de consommation du fournisseur indique la dépense réelle.

Pour le détail par fonctionnalité et par compte payeur, ouvrez **Platform → AI providers → AI usage and costs**. Les anciens compteurs et cette vue peuvent couvrir les mêmes appels. Ne les additionnez pas. Ce suivi reste indépendant de la facturation de test.

<span id="modular-provisioning" />

## Inviter un nouveau restaurant en sandbox

Dans le Backoffice de développement, ouvrez **Restaurants → Onboard New**. Renseignez le nom du restaurant, l’e-mail du propriétaire, la langue du menu et la devise du restaurant. Choisissez **Public catalogue** ou **Custom offer**. Le catalogue reprend les tarifs logiciels de Foody Landing en shekels par établissement et par mois, hors TVA. L’offre personnalisée enregistre les modules, les licences supplémentaires selon l’offre (postes actifs pour la nouvelle grille), le prix mensuel, le prix annuel facultatif, le traitement de la TVA et les conditions. Activez l’essai, indiquez au moins 14 jours et choisissez les modules testables, ou désactivez l’essai pour un règlement à l’inscription. Envoyez l’invitation. En cas d’échec de remise, choisissez **Resend invitation**.

<span id="modular-owner" />

## Activer l’essai ou payer depuis l’invitation

Suivez l’invitation pour confirmer le compte et ouvrir Facturation pour le restaurant concerné. Avec le catalogue public, choisissez les modules et vérifiez le montant mensuel. Avec une offre personnalisée, vérifiez les conditions convenues. Choisissez **Démarrer mon essai** si proposé. La date de fin est calculée à cette confirmation et reste la même après une nouvelle tentative. Facturation reste accessible après expiration. Sans essai, confirmez la périodicité disponible et les conditions pour ouvrir le paiement hébergé en sandbox. L’application active les modules payés après vérification serveur. Si un règlement est en attente, utilisez l’action de vérification. Le paiement mensuel requiert le contrat récurrent du marchand sandbox. Les nouveaux abonnements publics incluent la mise en service et la formation. Le matériel reste en supplément.

Le tarif standard mensuel est sans engagement minimum. Le prépaiement annuel couvre 12 mois au prix de 11 pour les modules et formules logicielles : l’abonnement Restaurant à 490 ₪ HT par mois revient à 5 390 ₪ HT par an, soit 490 ₪ économisés. Les licences supplémentaires, matériels, options et services de paiement ne bénéficient pas de cette remise. Les offres déjà acceptées, invitations enregistrées et prix négociés gardent leurs conditions.

L’e-mail suit la langue du restaurant. Un nouveau propriétaire choisit Configurer mon compte. Un propriétaire avec un compte actif choisit Me connecter pour ouvrir Facturation.

<span id="modular-access" />

## Vérifier les accès par module

Les modules de départ suivent la grille publique : Restaurant pour la caisse et la salle, Commandes pour le site et la livraison, Cuisine pour les stocks et la préparation. Pour une offre versionnée, la composition publiée puis acceptée fixe précisément les fonctionnalités et quotas accessibles. Les droits du rôle restent nécessaires. Une page verrouillée dans Admin explique quelle offre inclut la fonctionnalité et invite le propriétaire à ouvrir Facturation. Une modification du catalogue ne réécrit pas les droits acceptés. Les restaurants sans inscription au catalogue versionné gardent leur contrat et leurs contrôles existants.

<span id="commercial-licences" />

## Configurer les deux quotas et les offres personnalisées

Dans la grille révisée, **Active POS devices** compte les postes autorisés à prendre des commandes : iPad ou terminal exécutant la caisse. Restaurant et Restaurant + Online comprennent 2 postes, Intégral 3. Chaque employé garde son compte personnel ; cocher **Personal POS accounts without a per-employee charge** supprime le quota caisse nominatif et son supplément, sans supprimer les quotas chef, KDS ou les permissions. Un Mini utilisé uniquement pour le paiement ne consomme pas un poste caisse ; son service EMV reste facturé séparément. Cuisine comprend 1 accès chef et 1 KDS. Dans **Custom offer**, un plan ou une sélection automatique reprend ses quantités ; les licences ajoutées font partie du prix personnalisé saisi. Les comptes totaux et postes restent distincts : une limite vide signifie illimité, zéro signifie aucun. Les essais et contrats déjà enregistrés gardent leurs droits ; aucune migration automatique.

Le catalogue affiche aussi un aperçu annuel calculé sur 11 mois pour chaque module ou formule. Modifier le tarif mensuel met à jour cet aperçu ; la règle annuelle n’est pas un second tarif à saisir. Dans une offre personnalisée, renseignez explicitement les montants convenus : aucune offre privée existante n’est recalculée.

<span id="invoice4u-qa" />

## Vérifier l’émission Invoice4U et la remise

Pour le pilote CST, configurez dans le service API le dossier QA Invoice4U de Foody, un client fictif de ce dossier et une boîte de test contrôlée. Dans l’Admin du restaurant test, le propriétaire active la remise par e-mail. Vérifiez une échéance mensuelle ou annuelle encaissée, son montant et son PDF dans **Factures d’abonnement**, puis le message dans la boîte de test. Une vérification de carte ou un refus ne crée aucune pièce. Si la réponse d’émission se perd, le serveur recherche la référence d’origine dans Invoice4U. Un état **À vérifier par Foody** demande une vérification comptable du document. En cas d’incertitude sur l’e-mail, vérifiez la boîte avant de demander un renvoi.

Pour tester l’émission via Verifone, sélectionnez le restaurant de développement et configurez sa boîte de test autorisée. Vérifiez que l’organisation du marchand Foody possède un contrat de reçus Invoice4U. Foody demande une facture-reçu sur le premier prélèvement au prix TTC du mois ou de l’année. Le `SIGNUP` à 0,01 ₪ valide le mandat et apparaît séparément dans Central. Chaque renouvellement demande sa propre facture-reçu. L’Admin affiche la demande jusqu’au rapprochement avec l’original. Vérifiez le type fiscal, la référence de vente, le restaurant, le numéro, la TVA, le TTC et la réception dans la boîte autorisée. Si l’original manque, recherchez la vente existante avant toute intervention comptable. Si Foody emails est disponible dans le Backoffice, vérifiez le modèle Souscription à un plan Foody dans la boîte de test. Contrôlez les données de paiement et le PDF dès qu’il est prêt. La boîte du restaurant n’envoie pas cet avis.

<span id="manage-trial" />

## Gérer l’essai et réinitialiser la facturation de test

En Backoffice dev, ouvrez **Restaurants → le restaurant → Billing & modules → Trial management**. Pour démarrer un essai, indiquez au moins 14 jours et cliquez sur **Start a new trial**. Si demandé, choisissez les modules inclus. Pendant un essai, saisissez le nombre de jours à ajouter et cliquez sur **Extend trial**. **End trial now** demande confirmation et met fin immédiatement à l’accès d’essai. Le propriétaire garde accès à Facturation. Un abonnement payé ou un paiement en cours peut limiter ces actions. Après confirmation, **Reset sandbox billing** archive l’offre et arrête son renouvellement. Les dates d’essai restent celles enregistrées. Le propriétaire conserve son historique de paiements et de factures et peut choisir dans le catalogue publié. L’opérateur peut vérifier une tentative archivée avec l’identifiant de la transaction correspondante dans Verifone Central. Cette vérification met à jour le paiement historique indépendamment de l’abonnement en cours.

<span id="demo-acquiring" />

## Préparer une démo et traiter la demande d’acquisition

Dans la fiche du restaurant éligible sans abonnement payé ni offre en attente, ouvrez **Prepared demo · 14-day trial** puis **Prepare demo for this owner**. Partagez le lien propriétaire sans recréer le restaurant ou le menu. Les 14 jours commencent quand le propriétaire active les trois modules dans Admin. Les inscriptions du site utilisent le même parcours après l’invitation. Vérifiez **Foody billing → Card acquiring requests**, puis ouvrez le restaurant pour traiter la demande ou vérifier le numéro de fournisseur. La configuration du contrat du restaurant reste distincte du paiement de son abonnement.

<span id="offline-payments" />

## Reprendre un paiement déjà reçu

Dans **Billing & modules → Payments & documents**, vérifiez les règlements existants. Ouvrez **Record a payment** et indiquez moyen, montant TTC, référence interne unique et date réelle de réception. Ne saisissez aucune donnée bancaire. Pour un chèque, renseignez l’échéance et suivez dépôt, encaissement ou rejet. Confirmez le crédit seulement après vérification bancaire. Ventilez le montant par période, premier et dernier jours inclus. Pour un acompte, conservez le prix total convenu et affectez la part reçue. Vérifiez solde et prochaine échéance. En cas de conflit avec un mandat ou une période existante, rapprochez les écritures avant tout nouveau paiement. L’enregistrement ne change pas les accès.

<span id="paper-documents" />

## Préparer les documents papier Foody

Dans **Foody billing → Foody paper documents**, renseignez l’émetteur pour l’environnement choisi. Gardez l’aperçu seul jusqu’à validation des obligations comptables, de la numérotation, de l’archivage et de la remise. Consultez **Payments to confirm or document** puis ouvrez le paiement. Vérifiez les pièces antérieures, le destinataire, le taux de TVA, les détails et le numéro d’attribution si nécessaire. Choisissez facture fiscale, reçu ou facture-reçu selon la situation. Téléchargez et contrôlez le brouillon. Après validation, confirmez l’émission une seule fois. Imprimez et signez l’original, puis remettez-le au client. La date d’émission reste celle du jour. Admin fournit une copie. Utilisez un avoir ou une annulation de reçu lié pour corriger une pièce.

## En cas d’échec

Si un paiement est à vérifier, recherchez sa référence dans Verifone Central. Pour un renouvellement incertain, le Backoffice peut vérifier l’identifiant de la transaction correspondante. La vérification ne lance aucun débit. Après un refus ou une expiration confirmés, un nouveau paiement peut être lancé quand l’offre est payable.
