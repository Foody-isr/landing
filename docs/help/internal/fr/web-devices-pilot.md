---
title: Pilote des écrans cuisine Windows
description: 'Dans FoodyAdmin de développement, choisissez le restaurant puis ouvrez Paramètres → Systèmes d’affichage en cuisine.'
apps: foodyadmin
tags:
  - settings
  - web-devices-pilot
updatedAt: '2026-11-29'
featureId: web-devices-pilot
audience: internal
releaseStatus: local-release-unverified
---
Dans FoodyAdmin de développement, choisissez le restaurant puis ouvrez Paramètres → Systèmes d’affichage en cuisine.

> **Disponibilité à confirmer**
> Cette application existe dans les sources. Ce guide ne confirme ni sa distribution publique ni sa disponibilité dans votre version installée.

## Disponibilité et accès

La configuration demande un compte propriétaire ou gestionnaire avec la permission settings.edit, une API de développement compatible et un écran Windows provisionné pour le pilote.

<span id="pair-windows-kitchen-display" />

## Associer un écran cuisine Windows

Dans **Écran cuisine Windows**, activez le pilote du restaurant de développement et ajoutez l’appareil. Enregistrez son profil Préparation ou Passe avec les sources, types de service et catégories voulus. Sélectionnez l’appareil, définissez s’il peut terminer et rappeler des tickets puis générez le code. Saisissez-le dans les dix minutes sur l’écran Windows préparé. Vérifiez le nom du poste, une commande de test correctement routée et **Dernier contact**. Pour retirer un écran du service, utilisez **Révoquer l’accès**. Un nouveau code remplace également l’identité précédente.

<span id="work-on-the-windows-board" />

## Travailler sur le tableau cuisine Windows

Ouvrez **En cours** pour suivre les tickets actifs ou **Terminés** pour consulter les tickets terminés. Utilisez les flèches quand les tickets occupent plusieurs pages. Le panneau **À préparer** indique les quantités par article. Le profil du poste règle l’affichage des tickets en attente et le comptage séparé des quantités en attente. Touchez un article ou **Terminer le ticket** pour enregistrer sa préparation. Le Passe peut rendre un ticket actif prioritaire et, selon son profil, choisir les postes concernés avec **Rappeler le ticket**.

<span id="restore-kitchen-display" />

## Reprendre le tableau cuisine

Si le tableau signale une coupure, lisez l’ancienneté du dernier état et poursuivez sur le poste disponible. Après rétablissement du réseau, attendez l’actualisation. Si une complétion ou un rappel a perdu sa réponse, vérifiez le ticket avant de réessayer. Testez la relance Edge par l’accès affecté et la reprise de la même identité par le certificat Windows après fermeture du navigateur ou remise sous tension.

## En cas d’échec

Si le tableau est ancien, poursuivez le service sur un autre poste. Attendez l’actualisation, puis vérifiez le ticket avant de reprendre une action interrompue.
