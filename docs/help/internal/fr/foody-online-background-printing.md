---
title: Pilote d’impression Foody Online en arrière-plan
description: >-
  Cette procédure est réservée aux opérateurs Foody en développement. L’API et la version signée de FoodyPOS doivent
  utiliser APNs Sandbox. Activez explicitement le restaurant de test sur l’API.
apps: foodypos
tags:
  - internal
  - pos-online-background-printing
updatedAt: '2026-12-02'
featureId: pos-online-background-printing
audience: internal
releaseStatus: local-release-unverified
---
Cette procédure est réservée aux opérateurs Foody en développement. L’API et la version signée de FoodyPOS doivent utiliser APNs Sandbox. Activez explicitement le restaurant de test sur l’API.

> **Disponibilité à confirmer**
> Cette application existe dans les sources. Ce guide ne confirme ni sa distribution publique ni sa disponibilité dans votre version installée.

<span id="prepare-ipad-print-profile" />

## Préparer l’iPad et l’imprimante

Ouvrez la version de développement signée de FoodyPOS et connectez-vous sur un iPad enrôlé avec accès aux réglages d’impression. Activez l’actualisation en arrière-plan, l’accès au réseau local, les bannières et les sons. Sur le même réseau local, attribuez un profil de bons de cuisine en ligne à l’Epson TM-m30III Ethernet de cet iPad. Sélectionnez la catégorie de la commande de test et une copie.

<span id="verify-server-wake-and-double-ding" />

## Vérifier le réveil serveur et le Double ding

Ouvrez Réglages en plein écran, puis passez une commande fictive à emporter ou en livraison dans Foody Online en dev par le parcours de paiement différé autorisé ou le paiement Sandbox. Laissez l’API envoyer les deux notifications. Observez le bon physique unique, la bannière et les deux coups de cloche sans toucher à l’iPad. Le son suit iPadOS et les préférences de nouvelles commandes du membre de l’équipe. Si le bon tarde, consultez l’historique avant toute réimpression. iPadOS planifie le réveil et FoodyPOS peut traiter les bons conservés quand on le rouvre. Rétablissez les réglages temporaires d’impression et d’encaissement.
