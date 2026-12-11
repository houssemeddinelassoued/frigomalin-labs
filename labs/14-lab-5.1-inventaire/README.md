# Lab 5.1 · Inventaire : de l’issue au code

> **Sprint 4 · Skills & features** · ⏱ 25 min · Jour 2 · matin · Défi : **Prompt à construire** · Développeurs  
> Livrable : `src/domain/`, `src/data/`, `src/ui/Inventory/`

## Dans ce dépôt

- La coquille `src/App.tsx` a déjà un écran « Inventaire » à remplacer.
- À remplir pendant le lab : [`prompt.md`](prompt.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Implémenter la fonctionnalité **« Inventaire et dates de péremption »** : un plan avec l’agent **Plan**, puis une implémentation **par lots** en mode Agent, **tests d’abord**.

## Point de départ

Votre stratégie en deux temps : le **prompt de planification**, puis les **prompts par lot**. Précisez quand vous relisez, committez, et ouvrez une nouvelle session.

| Ingrédient | À utiliser |
|---|---|
| Critères de la feature | les issues du bonus du lab 1.2, ou la ligne Inventaire de `#docs/mvp.md` |
| Contexte ciblé | `#PRODUCT.md` (glossaire) · `#docs/adr/0001-stockage.md` · `#src/domain/types.ts` |
| Principes et outils | les principes de `copilot-instructions.md` · le composant `StockItemCard` · le skill `create-component` |
| Garde-fous | `npm test`, `npm run lint` · un commit par lot · nouvelle session au besoin |

## Étapes

1. **Plan.** Avec l’agent Plan : « propose un plan en 3 à 5 lots de 1 à 3 fichiers, tests d’abord, sans écrire de code. »
2. **Validez le plan** : corrigez, ajoutez, retirez. C’est votre premier point de contrôle humain.
3. **Lot 1** en mode Agent : tests, code, `npm test` et `npm run lint`. Relisez le **diff**, committez.
4. Enchaînez les lots : règles de dates, accès aux données, écran Inventaire avec la carte produit, ajout et suppression.
5. Si le contexte enfle, **ouvrez une nouvelle session** (`Ctrl+N`) avant le lot suivant.
6. Ouvrez l’écran sur le navigateur : il fonctionne ?

## Critères de réussite

- [ ] Chaque scénario Gherkin a son test
- [ ] Au moins 3 commits relus, un par lot
- [ ] `npm test` et `lint` passent, l’écran marche

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 5.1
```

## Astuces

- **Pourquoi des lots ?** Un diff de 40 lignes se relit vraiment, un diff de 800 se valide les yeux fermés.
- **Pourquoi un commit par lot ?** Un lot raté se défait d’un geste.
- Faites écrire le **test avant le code** dans chaque lot : le test fixe le comportement métier.

## Pièges à éviter

- Demander « fais toute la feature » : un diff énorme, impossible à relire.
- **Ne pas relire** le diff avant de committer : le point de contrôle humain disparaît.
- Un lot qui touche plus de trois fichiers : redécoupez.
- Une session qui traîne sur toute la feature : le contexte se dilue et la facture grimpe.

## Coincé ?

L’agent s’égare ? Arrêtez la session, ouvrez-en une neuve, redonnez-lui **un seul lot** avec ses fichiers nommés.

---

[← Lab 4.2](../13-lab-4.2-skill-create-component/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 4.3 →](../15-lab-4.3-skill-openfoodfacts/README.md)
