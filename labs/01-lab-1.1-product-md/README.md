# Lab 1.1 · Problème, personas & PRODUCT.md

> **Sprint 1 · De l’idée au produit** · ⏱ 15 min · Jour 1 · matin · Défi : **Prompt à améliorer** · Tous profils (PO en tête)  
> Livrable : `PRODUCT.md` à la racine du dépôt

## Dans ce dépôt

- À remplir pendant le lab : [`prompt.md`](prompt.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Rédiger un **PRODUCT.md** de 2 pages maximum : le problème, les personas et la proposition de valeur de FrigoMalin. Ce fichier deviendra le **contexte permanent de tous vos agents**.

## Point de départ

Ce prompt produit un texte marketing générique. Réécrivez-le pour obtenir un PRODUCT.md exploitable par des développeurs **et** par Copilot.

```
Écris la description de mon application anti-gaspillage FrigoMalin.
```

Dépôt `frigomalin` ouvert dans VS Code, Chat Copilot en mode **Ask**.

## Étapes

1. Lancez le prompt tel quel. Lisez le résultat et notez ce qui est générique, ce qui est inventé, ce qui manque.
2. Listez en trois lignes ce qu’un développeur doit trouver dans un PRODUCT.md : problème, qui, pour quoi faire, ce qu’on ne fait pas.
3. Réécrivez le prompt avec les cinq ingrédients : un **rôle**, un **contexte** (PWA 100 % navigateur sur GitHub Pages, sans backend ni compte), une **tâche** bornée, un **format** imposé (sections, 2 pages, ton factuel), un **critère de fin**.
4. Demandez à Copilot de vous **poser d’abord ses questions**. Répondez, puis laissez-le rédiger.
5. Créez `PRODUCT.md` à la racine. Relisez chaque chiffre : sourcé, ou marqué « à vérifier ».
6. **Gardez votre prompt final** : il sert à l’atelier comparatif juste après.

## Coup de pouce

_Dans l’ordre : n’ouvrez le suivant qu’après avoir cherché._

<details>
<summary>Coup de pouce 1</summary>

Et si Copilot vous posait d’abord ses questions ?

</details>

<details>
<summary>Coup de pouce 2</summary>

Imposez la structure : problème, personas (objectif, frustration, moment d’usage), proposition de valeur en une phrase, parcours, hors périmètre.

</details>

<details>
<summary>Coup de pouce 3</summary>

Demandez un petit glossaire DLC / DDM : vos agents en auront besoin.

</details>

## Critères de réussite

- [ ] Le problème est chiffré (ou marqué « à vérifier »)
- [ ] Chaque persona a un objectif et une frustration
- [ ] Une section « Hors périmètre » existe

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 1.1
```

## Astuces

- Interdisez le style publicitaire : « factuel, sans slogan, sans adjectif marketing ».
- Imposez la **longueur** : 2 pages maximum. Ce fichier sera joint à des dizaines de requêtes.
- Faites écrire « à vérifier » à côté de tout chiffre non sourcé, **dans le fichier**.

## Pièges à éviter

- Garder un chiffre de gaspillage **inventé** : beaucoup de participants en ont un, rarement sourcé.
- Mélanger **problème** et **solution** : le problème décrit la douleur, pas l’application.
- Un PRODUCT.md de 8 pages : relu à chaque requête, il dilue le contexte et coûte des tokens.
- Poser le fichier ailleurs qu’à la racine : `#PRODUCT.md` ne le trouvera pas.

## Coincé ?

Copilot n’a posé aucune question ? Écrivez : « Avant d’écrire, pose-moi au plus 5 questions et attends mes réponses. »

---

[Tous les labs](../../README.md#les-labs) · [Atelier A →](../02-atelier-A-deux-outils/README.md)
