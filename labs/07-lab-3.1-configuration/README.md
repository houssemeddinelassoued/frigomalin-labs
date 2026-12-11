# Lab 3.1 · Configurer le projet, exclure ce qui pollue

> **Sprint 3 · Workspace & context engineering** · ⏱ 15 min · Jour 1 · après-midi · Défi : **Prompt à trous** · Développeurs  
> Livrable : `package.json`, `vite.config.ts`, `.gitignore`, `.vscode/settings.json`

## Dans ce dépôt

- Déjà en place, à compléter : `vite.config.ts` (`base`), `.gitignore`, `.vscode/settings.json`, les scripts de `package.json`.
- Déjà configurés : `eslint.config.js`, `.prettierrc.json`, Vitest (dans `vite.config.ts`), `playwright.config.ts`.
- À remplir pendant le lab : [`prompt.md`](prompt.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Le projet **Vite + React + TypeScript** du dépôt modèle est déjà créé, outils qualité installés et configurés. En mode Agent, branchez les **scripts**, réglez la publication sur **GitHub Pages** et excluez les dossiers générés de l’index et des recherches de Copilot.

## Point de départ

Complétez le prompt. Vérifiez ensuite que l’agent n’a rien recréé ni réinstallé, et qu’il n’est pas resté bloqué sur une commande interactive.

```
Le projet FrigoMalin (Vite + React + TS) existe déjà : ne recrée rien.
Ajoute dans package.json les scripts npm : [liste],
avec [outils qualité déjà configurés].
Configure Vite pour GitHub Pages : [réglage].
Mets à jour .gitignore et .vscode/settings.json pour exclure
[dossiers] de [Git / l’explorateur / les recherches].
Utilise uniquement des commandes [...].
```

## Étapes

1. Repérez ce qui est **déjà là** : `eslint.config.js`, `.prettierrc.json`, Vitest dans `vite.config.ts`, `playwright.config.ts`. Votre prompt doit le dire, sinon l’agent réinstalle tout.
2. Décidez chaque trou : les scripts `lint`, `format`, `test`, `test:e2e` (les scripts `dev`, `build` et `preview` existent) et l’outil derrière chacun.
3. Pour GitHub Pages, la **base** de Vite doit refléter le nom du dépôt. Écrivez le réglage dans le prompt.
4. Lancez en mode **Agent**, avec validation de chaque commande. Lisez-les avant d’approuver.
5. Vérifiez `npm run dev`, `npm run lint`, `npm test`, puis que **aucune recherche** ne renvoie de fichier de `dist/`. Terminez par `npm run verifier 3.1`.

## Critères de réussite

- [ ] `npm run dev` affiche la page
- [ ] Scripts `lint`, `test` et `test:e2e` présents, `lint` et `test` passent
- [ ] Aucune recherche ne renvoie `dist/`

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 3.1
```

## Astuces

- Écrivez « **ne recrée rien, n’installe rien** » : c’est le garde-fou d’un projet existant.
- `files.exclude` **masque** aussi dans l’explorateur ; `search.exclude` laisse visible mais hors des recherches. Choisissez selon le dossier.
- Ajoutez `node_modules` à `search.exclude` en plus des dossiers générés.

## Pièges à éviter

- **Piège n° 1** : un outil de création ou d’initialisation (`npm create`, `npm init @eslint/config`) pose des questions au clavier, et l’agent reste bloqué indéfiniment.
- **Sans `base: '/frigomalin/'`**, page blanche garantie une fois publié sur Pages.
- Exclure `dist/` dans `.gitignore` mais **pas** dans les recherches de VS Code : Copilot continue d’y puiser du contexte.

## Coincé ?

Le terminal attend une réponse ? Appuyez sur `Ctrl+C`, puis relancez avec : « commandes non interactives uniquement, avec `--yes` ».

---

[← Lab 2.3](../06-lab-2.3-types-donnees/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 3.3 →](../08-lab-3.3-copilot-instructions/README.md)
