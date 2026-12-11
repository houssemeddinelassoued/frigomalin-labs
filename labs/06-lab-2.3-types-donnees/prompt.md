# Lab 2.3 · Rétro-prompt

## Le résultat attendu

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
// + src/data/db.ts (Dexie) · src/data/seed.ts (40 produits de test)
```

Dexie et `fake-indexeddb` (pour les tests) sont **déjà installés**.
Astuce : des noms de produits qui reprennent les ingrédients de `src/data/recipes.json` rendront le lab 5.2 parlant.

## Ce que le prompt doit dire (lisez le résultat comme un cahier des charges)

-

## Mon prompt

```

```
