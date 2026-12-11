# Lab 4.2 · Skill create-component

> **Sprint 4 · Skills & features** · ⏱ 15 min · Jour 2 · matin · Défi : **Fichier à compléter** · Développeurs · Tech Leads  
> Livrable : `.github/skills/create-component/` : `SKILL.md` + `template/` + `check.mjs`

## Dans ce dépôt

```bash
npm run lab 4.2
```

installe les fichiers de départ, **sans rien écraser** :

- `.github/skills/create-component/check.mjs`
- `.github/skills/create-component/SKILL.md`
- `.github/skills/create-component/template/Composant.test.tsx.tmpl`
- `.github/skills/create-component/template/Composant.tsx.tmpl`


## Objectif

Créer le skill **create-component**, avec des gabarits et un **script de vérification** (fichiers présents, aucune couleur en dur).

## Point de départ

Complétez `SKILL.md`. Soignez surtout la **description** : c’est elle qui déclenche (ou non) le skill.

```
---
name: …
description: QUOI + QUAND, 1024 caractères max
---
# titre
1. étapes
2. Utiliser les gabarits de …
3. Lancer … et corriger jusqu’à succès
```

## Étapes

1. Créez le dossier `.github/skills/create-component/` avec `SKILL.md`, un dossier `template/` (un composant et son test en gabarit) et `check.mjs`.
2. Écrivez la **description** : **ce que fait** le skill **et quand** l’utiliser, avec les mots qu’un développeur emploierait (« ajouter un composant »).
3. Dans les étapes : lire `tokens.css` et les instructions UI, copier les gabarits **sans recopier leur contenu dans la réponse**, nommer en PascalCase, lancer le script et corriger jusqu’à succès.
4. Écrivez `check.mjs` : il vérifie la présence des fichiers attendus et l’**absence de couleur en dur** (hexadécimal, `rgb()`).
5. **Test décisif** : « ajoute un composant BadgeUrgence », **sans nommer le skill**. Vérifiez dans les Références qu’il s’est chargé seul.

## Critères de réussite

- [ ] Il se déclenche sans être appelé
- [ ] Les gabarits sont utilisés
- [ ] Le script de vérification passe

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 4.2
```

## Astuces

- Un skill se **charge à la demande** : seule sa description est lue d’avance. C’est ce qui le distingue des instructions globales.
- Le script de vérification rend la **preuve** automatique : l’agent doit « corriger jusqu’à succès ».
- Mettez dans `template/` ce qui est répétitif ; dans `SKILL.md`, la méthode.

## Pièges à éviter

- Une **description vague** (« aide pour les composants ») : le skill ne se charge jamais, ou partout.
- Oublier le **QUAND** dans la description : le modèle ne sait pas quand l’appeler.
- Recopier le gabarit entier dans le prompt : vous perdez l’intérêt du skill et gonflez le contexte.

## Coincé ?

Le skill ne se charge pas ? Appelez-le à la main, puis réécrivez sa description avec les **mots de votre demande**.

---

[← Lab 4.1](../12-lab-4.1-stitch/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 5.1 →](../14-lab-5.1-inventaire/README.md)
