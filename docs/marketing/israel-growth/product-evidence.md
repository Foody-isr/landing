# Preuves produit et démonstrations

Les images `public/assets/product/{food-cost-fr,food-cost-he-dark,kitchen-fr,kitchen-he-dark}.png`
proviennent de Foody-isr/admin, `docs/foodyadmin-redesign/evidence/`, version
`fe74c937ead44aa74c321aaaa4553dfab5a73052` du 4 octobre 2026. Les pixels sont
identiques aux sources. Voir `product-assets.json` pour les dimensions et hashes.

Inspection visuelle des quatre images : restaurant fictif Atelier Foody, catalogue
de démonstration, aucune donnée client/contact. Les fixtures et captures de tests
sont dans `tests/redesign/calibration.spec.ts` et ses fixtures synthétiques côté
Admin. Le food cost est lié à une recette et la marge matière n’est pas présentée
comme bénéfice net. Le Compagnon montre préparation, service et bilan, sans prétendre
que l’image démontre une action ou une prévision renseignée qui n’y figure pas.

Revue fonctionnelle le 1er novembre avec les procédures publiques `kitchen/food-cost`
et `kitchen/daily-operations`, et les sources Admin déjà gelées dans l’inventaire
`ab567d1da10bd273ed2ca672a2a3e4b0047cd5de`. Les captures ne sont pas recapturées
le 1er novembre et ne certifient pas la version installée chez un client.

Le français utilise les captures FR ; l’hébreu les captures HE/RTL/sombre. L’anglais
signale explicitement que les captures sont en français et renvoie aux procédures
en anglais. Les agrandissements ouvrent les fichiers complets ; rien n’est recadré
ou fabriqué. Les illustrations interactives du comparatif restent identifiées
comme illustrations, distinctes de ces captures réelles de l’interface.

Pour des vidéos nouvelles : enregistrer dans un environnement de démonstration,
avec les mêmes scénarios synthétiques, sans accéder aux dossiers clients réels.
Préparer quatre clips en hébreu : langues caisse/back-office ; vente liée à une
recette et journal d’ingrédients ; réception avec quantité différente ; journée
Compagnon avant/pendant/après service. Relever version, modules, prérequis et date,
puis sous-titrer FR/EN. Aucune vidéo ou témoignage inexistant n’est annoncé publié.

La comparaison ne reçoit aucune nouvelle affirmation négative sur Tabit : les
absences restent attribuées à l’évaluation du propriétaire, indépendamment non
confirmées. Vérifier une configuration locale datée avant de les qualifier de
preuves concurrentes indépendantes.

## Captures anglaises du 15 décembre 2026

Les quatre fichiers anglais sont de nouvelles captures du même instantané Admin du 4 octobre. Le scénario de calibration en anglais utilise des données de démonstration traduites, sur une instance isolée sans compte ni serveur réel. Les pixels proviennent directement du navigateur. La fiche de coût est celle de la salade, le suivi des réceptions utilise une commande fictive et les écrans de la journée et du stock utilisent les scénarios de test correspondants. Cette série remplace les écrans en français pour la version anglaise du site.

## Pages commerciales du 17 décembre 2026

Les 27 captures de `public/assets/product/features/` proviennent des écrans
de Foody Admin (révision 3298fcbd) rendus localement dans Chromium à 1296 × 810,
en hébreu, français et anglais. Les réponses API de démonstration reprennent
les fixtures de test de l’application et des exemples fictifs du Café Flora.
Les identités, montants, horaires, codes et avantages illustrent le produit.
Aucun paiement, envoi de facture ou message n’a été effectué.

Les vues montrent les codes QR des tables, le solde d’une réception, les actions
de partage de facture, le fichier clients, le programme de fidélité, les remises,
les stocks, les employés et le rapport de service. Les pages KDS et recettes
réutilisent les captures localisées des tickets et du coût matière déjà publiées.
