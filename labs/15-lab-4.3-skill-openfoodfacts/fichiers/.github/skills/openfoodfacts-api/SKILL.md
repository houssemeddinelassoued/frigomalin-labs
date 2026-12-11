---
name: openfoodfacts-api
description: [QUAND utiliser l'API Open Food Facts et le scan de code-barres ? QUOI fournit ce skill ?]
---

# Open Food Facts : fiche produit à partir d'un code-barres

## Point d'accès

`GET https://world.openfoodfacts.org/api/v2/product/{code}.json` (pas de clé d'API)

## Exemples réels (réduits aux champs utiles)

- Produit trouvé : `examples/[…].json`
- Produit inconnu : `examples/[…].json`

## Règles

- [cas : trouvé / inconnu (statut 0) / hors ligne / lent]
- [délai maximal, `res.ok`, https, aucun innerHTML…]
- [détection : BarcodeDetector ou bibliothèque, repli en saisie manuelle]
- [principe « hors ligne d'abord »]
- [tests : fetch simulé, jamais le réseau]
