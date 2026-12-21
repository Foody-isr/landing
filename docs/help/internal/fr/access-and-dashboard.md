---
title: Accès interne et tableau de bord
description: Opérateurs internes Foody uniquement. Ouvrez Backoffice dans le bon environnement et utilisez un compte autorisé.
apps: both
tags:
  - internal
  - backoffice-access
updatedAt: '2026-12-21'
featureId: backoffice-access
audience: internal
releaseStatus: available
---
Opérateurs internes Foody uniquement. Ouvrez Backoffice dans le bon environnement et utilisez un compte autorisé.

<span id="access" />

## Vérifier le périmètre opérateur

Vérifiez environnement et rôle avant accès aux restaurants. Un propriétaire n’est pas implicitement superadmin. Déconnectez les appareils partagés et ne copiez identifiants ni données client dans le catalogue. Reconnectez-vous après la mise à jour des sessions. Autorisez les cookies du Backoffice et de l’API Foody, saisissez le second facteur demandé et déconnectez-vous en fin de session. Un autre environnement demande une authentification distincte.

<span id="dashboard" />

## Lire les indicateurs plateforme

Consultez totaux puis dossier restaurant/utilisateur pour enquête. Les agrégats sont des observations opérationnelles, pas des témoignages ni une preuve de règlement individuel. Si le relevé des abonnements en retard ne se charge pas, cliquez sur **Retry subscriptions**.

<span id="related-service-controls" />

## Accès aux nouveaux réglages

Usage and quotas ouvre la comparaison des consommations par service et par restaurant. Review allocation et le lien de la fiche restaurant ouvrent les plafonds mensuels ; leur enregistrement exige un motif et conserve tous les compteurs. Ces contrôles sont réservés au superadmin, distincts du choix de connexion du site.

Les superadmins Foody gèrent les identifiants utilisés par FoodyPOS dans **Terminal fleet → Terminal settings**. Ouvrez la fiche du terminal du restaurant, saisissez le numéro SHVA attribué et cliquez sur **Save**.

Pour une question d’abonnement, ouvrez **Plans & modules** dans le menu pour consulter le catalogue logiciel public. Ouvrez la fiche d’un restaurant pour accéder à **Billing & modules** et **Features & access**.

<span id="navigation" />

## Retrouver un outil du Backoffice

Vérifiez le libellé de l’API sous Foody Backoffice. Ouvrez **Management** pour les restaurants et utilisateurs, **Payments & devices** pour les tests de facturation, le parc de terminaux et Cibus, **POS content** pour les icônes d’ingrédients et l’écran de connexion POS, ou **Platform** pour les quotas, les opérations, les serveurs et la copie de données. Sur petit écran, choisissez **Open navigation**. Les tableaux larges défilent horizontalement. Pour une démonstration de commande financée par Foody, ouvrez Platform → AI providers et choisissez le compte de la plateforme. Dans Restaurants → établissement → AI account, autorisez la démo et vérifiez qui paie. La même page AI providers sélectionne aussi le compte Foody pour l’aide publique et la bibliothèque d’icônes.

Dans **Platform → AI providers**, consultez les coûts mensuels de tous les établissements. Dans **Restaurants → établissement → AI account**, le suivi porte uniquement sur le restaurant ouvert. Aucune modification des clés n’est nécessaire.

Dans **AI account**, sélectionnez le mois UTC actuel pour consulter la simulation. Vérifiez le taux de change enregistré, les coûts, les marges par fonctionnalité et les jetons par modèle. Le total exclut les appels sans tarif connu et la marge moyenne reste alors indisponible. Les réglages se font dans **Platform → AI providers → AI pricing and included tokens**.

<span id="connection-security" />

## Application et journal de connexion

Après activation coordonnée, les superadministrateurs doivent confirmer l’application pour le Backoffice et pour la connexion distincte à l’environnement de développement lors d’un clonage. Account security permet un remplacement après une connexion récente et confirmation du mot de passe. Le journal exige une session superadministrateur avec MFA, une période maximale de 31 jours et au plus 1 000 entrées ; réduisez la période si demandé. La consultation est elle-même journalisée. Les données sont déchiffrées uniquement pour cet affichage autorisé ; ne les copiez pas dans le support. La conservation est d’au moins 12 mois calendaires. Les clés, sauvegardes et alertes de production doivent être configurées et testées avant de déclarer la conformité opérationnelle.

<span id="assist-restaurant" />

## Assister un restaurant avec son compte nominatif

Connectez-vous avec votre compte superadmin Foody et votre application d’authentification. Backoffice → Restaurants ouvre la fiche interne. Pour intervenir dans FoodyAdmin, connectez-vous avec ce même compte Foody, choisissez le restaurant dans le sélecteur et vérifiez son nom. Changer de restaurant reste disponible dans le menu du compte. Toutes les actions utilisent votre propre identité. Pour observer ce que voit un employé, demandez-lui un partage d’écran. Le propriétaire conserve son mot de passe et ses codes.
