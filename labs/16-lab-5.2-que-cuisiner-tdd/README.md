# Lab 5.2 · « Que cuisiner ? » en TDD

> **Sprint 4 · Skills & features** · ⏱ 15 min · Jour 2 · matin · Défi : **Prompt à trous** · Développeurs  
> Livrable : `src/domain/recipes.test.ts` puis `src/domain/recipes.ts`

## Dans ce dépôt

- `src/data/recipes.json` : 12 recettes, ingrédients avec quantité et unité.
- À remplir pendant le lab : [`prompt.md`](prompt.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Développer l’algorithme de **suggestion de recettes** (score selon les produits qui expirent), en écrivant les **tests d’abord**.

## Point de départ

Complétez le prompt de l’**étape 1** (tests uniquement). Écrivez vous-même celui de l’**étape 2**.

```
Dans src/domain/recipes.test.ts, écris les tests de
suggestRecipes([paramètres]) qui renvoie [...].
Règles du score : [au moins 3].
Cas limites : [au moins 4].
N’écris pas [...]. Lance les tests et montre-moi qu’ils [...].
```

## Étapes

1. **Définissez la règle** avant le prompt : qu’est-ce qui augmente le score d’une recette ? Qu’est-ce qui l’exclut ?
2. Complétez le prompt de l’étape 1 : au moins 3 règles de score, au moins 4 cas limites, **interdit d’écrire l’implémentation**.
3. Lancez : les tests doivent **échouer, pour la bonne raison** (fonction absente ou résultat faux), pas pour une faute de frappe.
4. Écrivez le prompt de l’étape 2 : implémenter **sans modifier le fichier de tests**, terminer par `npm test`.
5. Vérifiez l’**ordre stable** en cas d’égalité de score.

## Critères de réussite

- [ ] Les tests échouent d’abord, pour la bonne raison
- [ ] L’implémentation ne modifie pas les tests
- [ ] Ordre stable en cas d’égalité

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 5.2
```

## Astuces

- Pensez aux cas limites **métier** : stock vide, aucune recette réalisable, produit périmé, quantité insuffisante, égalité de score.
- Rappelez la différence **DLC / DDM** : l’une exclut, l’autre pas.
- `#testFailure` donne à l’agent le résultat du dernier test en échec : pratique pour la boucle de correction.

## Pièges à éviter

- Laisser l’agent **modifier les tests** pour qu’ils passent.
- Des tests qui échouent pour une mauvaise raison (import cassé) : ils ne prouvent rien.
- Un tri **instable** : deux recettes à égalité changent d’ordre d’un lancement à l’autre.

## Bonus

La **liste de courses** en autonomie : issue, plan, lots, vérification. Sans aucune amorce. Cas à traiter : « en stock mais expire avant les courses ».

---

[← Lab 4.3](../15-lab-4.3-skill-openfoodfacts/README.md) · [Tous les labs](../../README.md#les-labs) · [Quiz 5.4–7.3 →](../17-quiz-reflexes/README.md)
