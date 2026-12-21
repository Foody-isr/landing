---
title: 'Opérations, infrastructure et clonage internes'
description: 'Backoffice → Platform → Operations, Servers ou Clone data. Consultez l’état des services avant toute intervention.'
apps: both
tags:
  - internal
  - backoffice-operations
updatedAt: '2026-12-21'
featureId: backoffice-operations
audience: internal
releaseStatus: available
---
Backoffice → Platform → Operations, Servers ou Clone data. Consultez l’état des services avant toute intervention.

<span id="status" />

## Examiner les statuts

Choisissez dev/prod et examinez horodatage, état opérationnel/dégradé/indisponible et erreurs. Actualiser ne déploie ni ne répare. Un ancien succès ne prouve pas la santé actuelle. Si le contrôle échoue, le récapitulatif affiche **Status checks unavailable**. Utilisez **Check now** pour relancer le contrôle.

<span id="infra" />

## Vérifier les contrôles d’infrastructure

Lisez état, mode automatique/toujours actif, horaires, traduction et coûts avant démarrage/arrêt ou planning approuvé. Une action prod peut interrompre le service et exige autorisation humaine. Vérifiez résultat et signalez tout échec.

<span id="clone" />

## Prévisualiser un clonage avant import

Choisissez source/cible et groupes autorisés, exportez ce périmètre puis prévisualisez fichier et rapport. Examinez conflits et effets destructifs avant validation explicite. Gardez données exportées hors du dépôt d’aide ; aucun clonage prod pour tester le guide.

<span id="refresh-development-data" />

## Restaurer un instantané de production validé en développement

Faites préparer un instantané anonymisé de production compatible avec le schéma de développement. Connectez-vous au Backoffice dev avec un compte superadmin et la MFA. Dans Clone data, repérez la section Refresh all development data, choisissez Refresh status et vérifiez la date de capture ainsi que les nombres de restaurants, commandes, paiements et sites. Saisissez REPLACE DEVELOPMENT DATA et cliquez sur Replace development database. La demande est mise en file d’attente et l’API dev peut être brièvement indisponible pendant la bascule. Rouvrez Clone data et attendez la réussite de la restauration et du contrôle de l’API avant de reproduire le bug. Si le service de restauration est désactivé ou qu’aucun instantané n’est prêt, contactez l’équipe qui administre dev. La base dev précédente est conservée pour la récupération.

<span id="check-development-google-delivery" />

## Vérifier Google Maps pour la livraison en développement

Après l’activation de la configuration Google du serveur dev, utilisez une adresse fictive dans un restaurant de test. Vérifiez les suggestions, la sélection d’une adresse complète, un trajet court et la carte de livraison. Pour le parcours client, publiez l’autocomplétion d’adresse sur le site dev et vérifiez une suggestion avant toute commande de test. Si les suggestions ou la carte sont indisponibles, faites vérifier les restrictions d’API et les quotas associés aux identifiants dev.

<span id="ordering-ai-demo" />

## Choisir le fournisseur IA de Foody et autoriser une démo

Dans Platform → AI providers, choisissez OpenAI ou Claude (Anthropic) pour le compte Foody. Saisissez les deux clés ou cochez Use existing Foody server keys for empty slots pour importer les clés déjà présentes dans cet environnement. Cliquez sur Save AI account. Le fournisseur choisi traite le texte et les documents, y compris les questions posées à l’aide publique. Les icônes du catalogue global utilisent la clé OpenAI de Foody. Pour financer une démonstration, cochez Allow Foody to fund approved restaurant demos. Dans Restaurants → établissement → AI account, autorisez la démo du restaurant puis enregistrez. Vérifiez le payeur et le fournisseur affichés. La clé choisie par un restaurant reste prioritaire. Si son fournisseur refuse une requête, le restaurant conserve la charge de ses appels. Les photos et l’audio nécessitent une clé OpenAI du compte payeur. Le clonage et le rafraîchissement de la base de développement excluent les clés et les autorisations de démo.

<span id="monitor-ai-usage" />

## Comparer les coûts IA par établissement

Avec un compte superadmin, ouvrez **Platform → AI providers → AI usage and costs**. Choisissez le mois UTC puis recherchez un nom ou un identifiant. Les totaux en haut couvrent tout le mois, même pendant une recherche. Ouvrez un établissement pour vérifier les fonctionnalités, les fournisseurs, les modèles et les comptes payeurs. **Foody platform** regroupe l’aide publique et les icônes partagées. Pour isoler un restaurant, ouvrez **Restaurants → établissement → AI account**.

Les montants en USD appliquent les tarifs publics aux quantités enregistrées depuis l’activation. Les appels sans tarif ou mesure complète restent visibles et sont exclus des coûts. Consultez les relevés des fournisseurs pour les remises, quotas et coûts définitifs. Ce rapport ne modifie aucun abonnement et ne déclenche aucun paiement. Utilisez **Refresh** après un appel ou **Retry** si la lecture échoue.

<span id="simulate-ai-pricing" />

## Configurer les tarifs IA et les jetons inclus par abonnement

Avec un compte superadmin, ouvrez **Platform → AI providers → AI pricing and included tokens**. Saisissez le nombre entier de jetons Foody inclus chaque mois par restaurant. 100 jetons valent 1 ₪ HT. Une formule groupée a son propre quota. Les modules achetés séparément additionnent leurs quotas. Les essais actifs utilisent **Trial**. La remise à zéro est mensuelle en UTC, même avec un abonnement annuel.\n\nDans **Feature rates**, choisissez une unité mesurée pour chaque fonctionnalité et son prix en ₪ HT. Un prix nul laisse la fonctionnalité gratuite. Une action peut demander plusieurs appels réussis. Les minutes audio, les milliers de caractères ou les milliers de jetons techniques sont calculés au prorata. Seule la part financée par Foody entre dans la simulation. Les coûts des fournisseurs en USD restent inchangés.\n\nChoisissez une formule à simuler. Modifiez le volume et le coût API par unité pour tester un mois. **Try example** remplit six tarifs et 1 500 jetons pour la formule sélectionnée. **Reset** rétablit les valeurs enregistrées. Les volumes et coûts d’essai restent dans le navigateur. Vérifiez le dépassement et le solde après coût API.\n\nCochez **Show the monthly simulation to owners in Foody Admin** pour afficher la simulation aux propriétaires. **Save pricing** enregistre les prix, unités, quotas et la visibilité pour tous les restaurants. La dernière version recalcule le mois UTC en cours. Pour vérifier le résultat, ouvrez un restaurant puis **AI account**. Si une autre personne a modifié la grille, rechargez les derniers tarifs et reprenez vos changements. Aucun paiement, changement d’abonnement ni blocage.
