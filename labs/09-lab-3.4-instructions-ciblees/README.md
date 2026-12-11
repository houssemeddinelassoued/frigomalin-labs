# Lab 3.4 · Instructions ciblées (applyTo)

> **Sprint 3 · Workspace & context engineering** · ⏱ 15 min · Jour 1 · après-midi · Défi : **Fichier à compléter** · Développeurs  
> Livrable : `.github/instructions/` : `tests`, `ui`, `domain` + `.instructions.md`

## Dans ce dépôt

```bash
npm run lab 3.4
```

installe les fichiers de départ, **sans rien écraser** :

- `.github/instructions/domain.instructions.md`
- `.github/instructions/tests.instructions.md`
- `.github/instructions/ui.instructions.md`


## Objectif

Découper les règles **par type de fichier** (tests, interface, domaine) pour qu’elles ne soient chargées qu’au besoin.

## Point de départ

Complétez les trois fichiers : un en-tête + 3 à 5 règles chacun.

```
---
applyTo: "[motif des fichiers de test]"
description: …
---
[3 à 5 règles]

// puis ui.instructions.md (applyTo ?) et domain.instructions.md : à vous
```

## Étapes

1. Pour chacun des trois fichiers, choisissez le motif `applyTo` **le plus étroit possible** : où vivent vraiment ces fichiers ?
2. Rédigez 3 à 5 règles **vérifiables** par fichier, sans répéter ce qui est déjà dans le fichier global.
3. Demandez à Copilot de modifier un fichier de test, puis un fichier de l’interface.
4. Dans les **Références** de chaque réponse, vérifiez que **seul le bon fichier** d’instructions a été chargé.
5. Corrigez le motif si un fichier ne se charge pas, ou se charge partout.

## Critères de réussite

- [ ] 3 fichiers avec un `applyTo` précis
- [ ] Aucune règle dupliquée avec le fichier global

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 3.4
```

## Astuces

- Pour les tests : **figer la date** du jour, un `describe` par règle, pas de mock du domaine.
- Pour le domaine : fonctions **pures**, la date « d’aujourd’hui » reçue en **paramètre**.
- Pour l’interface : couleurs via les jetons, accessibilité AA, aucune logique métier.

## Pièges à éviter

- Un `applyTo: "**"` : la règle « ciblée » recharge tout, tout le temps. C’est l’erreur la plus fréquente.
- Une faute dans le motif (`test/**` au lieu de `tests/**`) : le fichier n’est **jamais** appliqué, sans aucun message.
- Dupliquer une règle du fichier global : double coût, risque de contradiction.

## Coincé ?

Le fichier n’apparaît pas dans les Références ? Ouvrez un fichier qui correspond au motif, relancez la demande, relisez les guillemets autour du motif.

---

[← Lab 3.3](../08-lab-3.3-copilot-instructions/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 3.2 →](../10-lab-3.2-copilotignore/README.md)
