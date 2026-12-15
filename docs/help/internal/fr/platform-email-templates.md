---
title: Gérer les modèles d’e-mails Foody
description: 'Dans le Backoffice, ouvrez Platform → Email templates avec un compte superadministrateur Foody.'
apps: both
tags:
  - internal
  - platform-email-templates
updatedAt: '2026-12-15'
featureId: platform-email-templates
audience: internal
releaseStatus: local-release-unverified
---
Dans le Backoffice, ouvrez Platform → Foody emails avec un compte superadministrateur Foody.

> **Disponibilité à confirmer**
> Cette application existe dans les sources. Ce guide ne confirme ni sa distribution publique ni sa disponibilité dans votre version installée.

<span id="scope" />

## Choisir une communication Foody

Choisissez la langue du mail et recherchez un modèle ou un déclencheur. La publication concerne uniquement les communications de Foody. Les newsletters et modèles libres appartiennent à cette bibliothèque.

<span id="triggers" />

## Retrouver le déclencheur

Dans Déclencheurs, repérez la ligne correspondant à l’action de Foody et sa langue. Sélectionnez Personnaliser ou Modifier. Distinguez l’activation d’un propriétaire, l’ouverture d’une succursale avec invitation du responsable et l’accès à une offre avec un compte existant. Le formulaire de contact du site prévient le service commercial en anglais.

<span id="platform-events" />

## Sécurité des comptes Foody

Les modèles d’inscription et de récupération du compte client hors boutique concernent le parcours global de Foody. La connexion par code et la vérification d’adresse après commande restent communes au compte. Le lien de réinitialisation du personnel et les codes clients globaux utilisent l’anglais. Pour la double authentification, distinguez configuration et connexion. Vous pouvez modifier le libellé du bouton. Foody fournit le lien et le code.

<span id="subscription-documents" />

## Distinguer les avis et les pièces jointes

Un avis de souscription, de changement d’offre ou de renouvellement peut précéder la facture. Si le PDF est joint, utilisez Facture d’abonnement ou Renvoi de facture. Le numéro et le fichier dépendent de la présence du document. Sans modèle spécifique, Souscription à un plan Foody sert de référence. La publication conserve les destinataires autorisés, le consentement, le PDF et les mentions de test du pilote.

<span id="design" />

## Composer un e-mail

Recherchez un modèle ou un déclencheur. Partez d’un modèle de départ, dupliquez un modèle existant ou choisissez **Créer un modèle**, le type et la langue avant d’ouvrir l’éditeur. Dans **Message**, saisissez le nom interne, l’objet et le texte d’aperçu. Insérez les variables proposées. Dans **Style**, choisissez les polices, les couleurs et l’arrondi des boutons. Ajoutez un titre, du texte, une signature, un séparateur, une image ou un logo PNG ou JPEG de 800 Ko maximum. Précisez le texte alternatif. Sélectionnez un bloc dans l’aperçu pour le modifier. Utilisez les flèches pour le déplacer ou faites-le glisser dans **Structure** sur ordinateur. Les blocs marqués d’un cadenas sont obligatoires.

<span id="variables" />

## Insérer une variable dans le texte

Placez le curseur dans l’objet, le texte d’aperçu ou un bloc de texte. Ouvrez Insérer une variable et choisissez un champ disponible. Pour une souscription, essayez `Paiement de {{montant}} pour {{offre}}`. Les données de l’aperçu sont fictives.

Dans la notification de contact du site, utilisez {{offre_demandee}} pour l’offre choisie et {{langue_site}} pour la langue du formulaire (he, fr, en). Vérifiez le numéro de rappel même sans adresse e-mail. Si le modèle omet ces informations, la notification les ajoute quand elles sont disponibles.

<span id="missing-data" />

## Prévoir les données manquantes

Vous pouvez prévoir une solution de remplacement comme `{{renouvellement|aucun renouvellement prévu}}`. Le numéro et le nom du fichier sont proposés pour les e-mails avec facture jointe. Les fichiers, codes et liens sécurisés sont générés par Foody.

<span id="test-publish" />

## Tester et publier

Vérifiez les exemples sur ordinateur, sur mobile et en texte brut. Choisissez **M’envoyer un test** et vérifiez l’expéditeur, le destinataire et l’objet. **Envoyer le test** adresse un exemple uniquement à votre adresse de connexion. Vérifiez le contenu dans votre boîte. Un brouillon laisse la version active en place. Publier remplace le modèle actif du même type dans la langue sélectionnée. Pour revenir à une version antérieure, ouvrez le modèle, choisissez-la dans Versions publiées puis publiez le brouillon restauré. Les modèles libres et les newsletters ne déclenchent aucune campagne.
