---
title: Création interne de restaurants et utilisateurs
description: Backoffice → Management → Restaurants ou Users. Lancez Onboard New depuis Restaurants.
apps: both
tags:
  - internal
  - backoffice-onboarding
updatedAt: '2027-01-02'
featureId: backoffice-onboarding
audience: internal
releaseStatus: available
---
Backoffice → Management → Restaurants ou Users. Lancez Onboard New depuis Restaurants.

<span id="create" />

## Préparer une création de restaurant

Vérifiez invitation ou création manuelle, identité, langue, devise et propriétaire avant envoi. Répétez en dev. Création et invitations prod sont des mutations réelles soumises à autorisation humaine applicable. Dans le pilote de développement, ce même assistant publie l’offre sandbox et ses réglages d’essai avant l’invitation. Consultez la procédure interne de facturation sandbox.

Le propriétaire et le nouveau responsable d’établissement reçoivent leur invitation dans la langue par défaut du restaurant concerné. Vérifiez l’établissement et la langue du message avant de tester l’activation.

Avec le marchand de production activé, **Subscription offer** permet de proposer le catalogue public ou une offre privée avec les modules, les licences et l’essai convenus. Vérifiez le badge **Production** avant l’invitation. Le règlement reste à la charge du propriétaire dans Facturation.

<span id="users" />

## Gérer les utilisateurs autorisés

Retrouvez l’utilisateur, vérifiez restaurant/rôle et appliquez uniquement le changement demandé. Les mots de passe passent par formulaires protégés, jamais logs ni guides. Vérifiez sauvegarde et préservez les autres accès.

<span id="related-service-controls" />

## Accès aux nouveaux réglages

Usage and quotas ouvre la comparaison des consommations par service et par restaurant. Review allocation et le lien de la fiche restaurant ouvrent les plafonds mensuels ; leur enregistrement exige un motif et conserve tous les compteurs. Ces contrôles sont réservés au superadmin, distincts du choix de connexion du site.

Le parc global permet de déclarer un terminal en réparation ou retourné et de renseigner ses identifiants commerciaux. Cela ne réaffecte pas l’appareil et ne configure pas un nouveau prestataire de paiement ; suivez la procédure régionale confirmée avec Verifone avant sa remise en service.

<span id="search" />

## Rechercher des restaurants et des utilisateurs

Dans Restaurants, recherchez par nom ou par slug. Dans Users, recherchez par nom, e-mail ou téléphone et choisissez un rôle si nécessaire. Utilisez **Clear search** ou **Clear filters** pour retrouver la liste complète. En cas d’échec, **Retry** relance la dernière recherche.

<span id="versioned-commercial-access" />

## Accès commercial en développement

Pour un restaurant inscrit au catalogue versionné de développement, cette fonction doit être incluse dans son offre ou dans son essai actif, en plus des autorisations du rôle. Une fonctionnalité retirée est refusée côté serveur. Consultez Facturation pour voir les modules et les licences, puis faites examiner un ajout par le propriétaire. Les quotas de comptes et de postes POS sont distincts ; un dépassement nécessite les licences correspondantes. Les contrats historiques ne sont pas modifiés automatiquement.

<span id="send-owner-password-link" />

## Envoyer un lien de mot de passe au propriétaire

Dans le Backoffice, ouvre **Restaurants → le restaurant → Features & access → Owner**. Vérifie l’adresse enregistrée. Pour la modifier, saisis la nouvelle adresse de connexion et clique sur **Save**. Clique sur **Envoyer le lien** pour envoyer à l’adresse enregistrée un lien à usage unique valable 24 h. Le même bouton permet un renvoi. Le message de succès confirme la prise en charge par le service e-mail. Si l’envoi reste incertain, vérifie l’adresse et réessaie. Si l’adresse a changé dans un autre onglet, recharge d’abord la fiche. Pour assister le restaurant, connecte-toi à FoodyAdmin avec ton propre compte superadmin et ton application d’authentification, puis sélectionne le restaurant s’il est rattaché à ton compte.

<span id="demo-acquiring" />

## Préparer une démo et traiter la demande d’acquisition

Dans la fiche du restaurant éligible sans abonnement payé ni offre en attente, ouvrez **Prepared demo · 14-day trial** puis **Prepare demo for this owner**. Partagez le lien propriétaire sans recréer le restaurant ou le menu. Les 14 jours commencent quand le propriétaire active les trois modules dans Admin. Les inscriptions du site utilisent le même parcours après l’invitation. Vérifiez **Foody billing → Card acquiring requests**, puis ouvrez le restaurant pour traiter la demande ou vérifier le numéro de fournisseur. La configuration du contrat du restaurant reste distincte du paiement de son abonnement.
