# Lab 2.3 · Modèle de données & types TypeScript

> **Sprint 2 · Architecture 100 % navigateur** · ⏱ 15 min · Jour 1 · après-midi · Défi : **Rétro-prompt** · Développeurs  
> Livrable : `src/domain/types.ts`, `src/data/db.ts`, `src/data/seed.ts`

## Dans ce dépôt

- Dexie (IndexedDB) et `fake-indexeddb` (pour les tests) sont déjà installés.
- Le catalogue `src/data/recipes.json` donne des noms d’ingrédients à reprendre dans vos produits de test.
- À remplir pendant le lab : [`prompt.md`](prompt.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Produire les **types du domaine**, le **schéma de base Dexie** et un **générateur de 40 produits de test** réalistes.

## Point de départ

Vous avez le **résultat** : écrivez le prompt qui le produit du premier coup.

```ts
// src/domain/types.ts (extrait attendu)
export type DateKind = 'DLC' | 'DDM';
export interface StockItem {
  id: string; name: string; barcode?: string;
  quantity: number; unit: 'pièce' | 'g' | 'kg' | 'ml' | 'L';
  expiresOn: string; // ISO 8601
  dateKind: DateKind; location: 'frigo' | 'congélateur' | 'placard';
  status: 'en-stock' | 'consommé' | 'jeté';
}
// + db.ts (Dexie) · seed.ts (40 produits de test)
```

## Étapes

1. Lisez l’extrait attendu et listez ce qu’un prompt doit **dire** pour l’obtenir : types, unions littérales, interdits.
2. Écrivez le prompt : un rôle, du contexte ciblé (`#PRODUCT.md`, `#docs/adr/0001-stockage.md`), trois livrables numérotés (types, base, jeu de test), l’interdit de créer de l’interface.
3. Précisez le **jeu de test** : combien de produits, quelles proportions de dates dépassées, du jour, à venir.
4. Lancez en mode **Agent**, puis `npm run build` : le projet doit compiler.
5. Cherchez les `any` (une recherche suffit) et corrigez par un nouveau prompt, pas à la main.

## Critères de réussite

- [ ] `npm run build` compile sans erreur
- [ ] Produits périmés, du jour et à venir
- [ ] Aucun type `any`

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 2.3
```

## Astuces

- Un rétro-prompt se prépare en **lisant le résultat comme un cahier des charges** : chaque champ est une exigence.
- Les types deviennent le contexte de tous vos agents : soignez-les maintenant.
- Dites « ne crée **aucun** composant d’interface » : sinon l’agent en ajoute.

## Pièges à éviter

- **Dates figées** dans le générateur : la démo casse dans une semaine. Utilisez des dates **relatives** à aujourd’hui.
- Confondre **DLC dépassée** (à jeter) et **DDM dépassée** (encore consommable).
- Accepter un `any` « temporaire » : il ne l’est jamais.

---

[← Lab 2.2](../05-lab-2.2-adr/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 3.1 →](../07-lab-3.1-configuration/README.md)
