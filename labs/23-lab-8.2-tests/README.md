# Lab 8.2 · Tests unitaires & E2E par l’agent tester

> **Sprint 8 · Garde-fous** · ⏱ 15 min · Jour 2 · après-midi · Défi : **Prompt à trous** · Développeurs · QA  
> Livrable : `src/domain/*.test.ts` · `tests/e2e/`

## Dans ce dépôt

- `playwright.config.ts` est prêt : projets **mobile 360×800** et **bureau 1280×800**, fuseau Europe/Paris, serveur de prévisualisation.
- Avant le premier lancement E2E : `npx playwright install chromium`.
- À remplir pendant le lab : [`prompt.md`](prompt.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Compléter la couverture : **tests unitaires** des règles de dates et **3 tests E2E Playwright** des parcours critiques, en mobile et bureau.

## Point de départ

Complétez le prompt pour l’agent `tester`.

```
Écris les tests manquants pour [fichier(s)].
Cas limites de dates : [au moins 4].
Puis 3 tests Playwright : [parcours], en [résolution(s)].
Règles : [comment rendre les tests stables ?]
Termine par [...].
```

## Étapes

1. Nommez les fichiers de dates (`#src/domain/…`) : l’agent n’a pas à fouiller tout le projet.
2. Écrivez **quatre cas limites** de dates qui cassent souvent : ajout à 23 h 59 et consultation à 0 h 01, **changement d’heure** (mars, octobre), **fuseaux** Europe/Paris contre UTC, 29 février, DDM contre DLC dépassée.
3. Choisissez **trois parcours** : ajouter un produit puis le retrouver trié · marquer consommé puis voir l’impact · passer hors ligne puis recharger sans perte. En **360×800** et **1280×800**.
4. Écrivez les règles de **stabilité** : date figée, sélecteurs par rôle, aucune attente fixe, base vidée avant chaque test.
5. Terminez par `npm test` et `npm run test:e2e`, et un résumé en 3 lignes.

## Critères de réussite

- [ ] Les tests de dates passent à toute heure
- [ ] 3 tests E2E verts en local
- [ ] Aucun sélecteur CSS fragile

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 8.2
```

## Astuces

- Figez la date : `vi.setSystemTime` côté unitaire, `page.clock` côté Playwright.
- Les sélecteurs par **rôle** (`getByRole`, `getByLabel`) testent aussi l’**accessibilité**.
- Videz la base IndexedDB **avant chaque test** : chaque test part d’un état propre.

## Pièges à éviter

- Des tests qui passent **le matin et échouent le soir** : vraie date du jour dans les tests.
- `waitForTimeout` (attente fixe) : source numéro un de tests instables.
- Des sélecteurs CSS fragiles : le moindre changement de style casse le test.

## Bonus

**Bonus 8.3** : une revue de PR par Copilot, guidée par **vos** critères (dont la sécurité côté interface).

---

[← Lab 8.1](../22-lab-8.1-hook/README.md) · [Tous les labs](../../README.md#les-labs) · [Atelier D →](../24-atelier-D-ameliorer/README.md)
