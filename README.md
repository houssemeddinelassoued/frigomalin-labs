# FrigoMalin · le projet des labs

**FrigoMalin** est une application anti-gaspillage pour le foyer : on scanne un produit, l’application récupère sa fiche sur [Open Food Facts](https://world.openfoodfacts.org) (base ouverte, sans clé d’API), suit les dates (DLC et DDM), propose « Que cuisiner ? » avec ce qui expire bientôt, et chiffre le gaspillage évité.

C’est une **PWA 100 % navigateur**, publiée sur GitHub Pages : pas de backend, pas de base serveur, pas de compte.

Ce dépôt est votre **point de départ** pour les deux jours de formation. L’application tourne déjà (une coquille à quatre écrans), les outils sont installés, et chaque lab a son dossier : énoncé, fichiers à compléter, vérification automatique. Vous passez votre temps sur ce qui compte : **écrire le bon prompt** et configurer Copilot pour votre équipe.

## Démarrer (10 minutes, avant le premier lab)

1. En haut de cette page : **Use this template → Create a new repository**.
   Nom : **`frigomalin`** · visibilité **Public** (nécessaire pour GitHub Pages avec un compte gratuit).
2. Clonez **votre** dépôt et ouvrez-le dans VS Code (acceptez **Workspace Trust**).
3. Dans le terminal :

   ```bash
   npm install
   npm run dev
   ```

   La coquille FrigoMalin s’affiche avec ses quatre onglets : c’est prêt.

Prérequis : VS Code à jour avec **GitHub Copilot** connecté · **Node.js 22 LTS** ou plus (`node -v`) · **Git** configuré · un compte **Google** pour Google Stitch (lab 4.1) · un **téléphone** pour tester la PWA et le scan.

> Vous avez nommé le dépôt autrement que `frigomalin` ? Aucun souci : utilisez ce nom partout où les labs écrivent `/frigomalin/` (`base` de Vite au lab 3.1, `playwright.config.ts`).

## Comment se déroule un lab

```bash
npm run lab            # la liste des labs, dans l’ordre de la formation
npm run lab 2.1        # installe les fichiers de départ du lab 2.1 (sans rien écraser)
npm run verifier 2.1   # contrôle les critères vérifiables du lab 2.1
npm run verifier       # tableau de bord : où en êtes-vous ?
```

1. **Lisez** l’énoncé (`labs/<dossier>/README.md`) : l’objectif et les critères **avant** d’écrire le moindre prompt.
2. **Installez** les fichiers de départ avec `npm run lab <n>`, puis complétez les `[trous]`.
3. **Écrivez** votre prompt dans le fichier `prompt.md` du lab : vos prompts sont versionnés avec le reste. Un prompt réutilisable est un futur skill.
4. **Lancez**, puis lisez la réponse et les **Références** : quels fichiers Copilot a-t-il chargés ?
5. **Prouvez** : tests, lint, puis `npm run verifier <n>`.
6. **Relisez le diff**, committez, passez à la suite.

Il n’y a **pas de prompt à copier** : c’est voulu. Les coups de pouce de chaque énoncé sont repliés, dans l’ordre : n’ouvrez le suivant qu’après avoir cherché. Le formateur détient les corrigés : ils arrivent **après** votre essai.

## Règles du jeu

- **Chacun sur son poste** : tous les labs sont individuels.
- **Bloqué plus de 5 minutes ?** Dites-le au micro ou dans le Chat.
- **Un lot, une preuve, un commit.** Pas d’étape suivante sans test ni relecture.
- **Permissions manuelles** : vous approuvez chaque commande de l’agent. Lisez-la avant de cliquer.
- **Aucune donnée réelle** dans un prompt : ni code client, ni secret, ni donnée personnelle.
- **Tout va dans le dépôt**, jamais dans votre profil VS Code : instructions, skills, agents et hooks sont relus en PR et partagés avec l’équipe.
- **En retard ?** Passez au lab suivant avec ce que vous avez : la méthode compte plus que l’exhaustivité.

## Les labs

<!-- labs:debut -->
| | Lab | Durée | Défi | Ce que vous produisez | Démarrer |
|---|---|---|---|---|---|
| J1 | [Lab 1.1 · Problème, personas & PRODUCT.md](labs/01-lab-1.1-product-md/README.md) | 15 min | Prompt à améliorer | `PRODUCT.md` à la racine du dépôt | — |
| J1 | [Atelier A · Même prompt, deux outils](labs/02-atelier-A-deux-outils/README.md) | 10 min | Comparaison à grille | Aucun fichier : votre grille de notes | — |
| J1 | [Lab 1.2 · Périmètre du MVP & critères de succès](labs/03-lab-1.2-mvp/README.md) | 15 min | Prompt à trous | `docs/mvp.md` (créez le dossier `docs/`) | — |
| J1 | [Lab 2.1 · Un agent architecte en lecture seule](labs/04-lab-2.1-agent-architect/README.md) | 10 min | Fichier à compléter | `.github/agents/architect.agent.md` | `npm run lab 2.1` |
| J1 | [Lab 2.2 · Trois décisions d’architecture (ADR)](labs/05-lab-2.2-adr/README.md) | 15 min | Prompt à construire | `docs/adr/0001-stockage.md`, `0002-framework.md`, `0003-routage.md` | `npm run lab 2.2` |
| J1 | [Lab 2.3 · Modèle de données & types TypeScript](labs/06-lab-2.3-types-donnees/README.md) | 15 min | Rétro-prompt | `src/domain/types.ts`, `src/data/db.ts`, `src/data/seed.ts` | — |
| J1 | [Lab 3.1 · Configurer le projet, exclure ce qui pollue](labs/07-lab-3.1-configuration/README.md) | 15 min | Prompt à trous | `package.json`, `vite.config.ts`, `.gitignore`, `.vscode/settings.json` | — |
| J1 | [Lab 3.3 · copilot-instructions.md : l’essentiel](labs/08-lab-3.3-copilot-instructions/README.md) | 20 min | Prompt à améliorer | `.github/copilot-instructions.md` (dans `.github/`, pas à la racine) | — |
| J1 | [Lab 3.4 · Instructions ciblées (applyTo)](labs/09-lab-3.4-instructions-ciblees/README.md) | 15 min | Fichier à compléter | `.github/instructions/` : `tests`, `ui`, `domain` + `.instructions.md` | `npm run lab 3.4` |
| J1 | [Lab 3.2 · .copilotignore & ce que Copilot ne doit pas voir](labs/10-lab-3.2-copilotignore/README.md) | 15 min | Fichier à compléter | `.copilotignore` à la racine, au niveau de `.gitignore` | `npm run lab 3.2` |
| J1 | [Atelier B · Audit du code généré](labs/11-atelier-B-audit/README.md) | 30 min | Audit individuel | Aucun fichier : votre grille d’audit | — |
| J2 | [Lab 4.1 · Google Stitch : maquettes web + mobile](labs/12-lab-4.1-stitch/README.md) | 40 min | Prompt à construire | `design/stitch/mobile/`, `design/stitch/web/`, `src/ui/tokens.css` | — |
| J2 | [Lab 4.2 · Skill create-component](labs/13-lab-4.2-skill-create-component/README.md) | 15 min | Fichier à compléter | `.github/skills/create-component/` : `SKILL.md` + `template/` + `check.mjs` | `npm run lab 4.2` |
| J2 | [Lab 5.1 · Inventaire : de l’issue au code](labs/14-lab-5.1-inventaire/README.md) | 25 min | Prompt à construire | `src/domain/`, `src/data/`, `src/ui/Inventory/` | — |
| J2 | [Lab 4.3 · Skill openfoodfacts-api → scan](labs/15-lab-4.3-skill-openfoodfacts/README.md) | 15 min | Prompt à construire | `.github/skills/openfoodfacts-api/` · code dans `src/data/off.ts` | `npm run lab 4.3` |
| J2 | [Lab 5.2 · « Que cuisiner ? » en TDD](labs/16-lab-5.2-que-cuisiner-tdd/README.md) | 15 min | Prompt à trous | `src/domain/recipes.test.ts` puis `src/domain/recipes.ts` | — |
| J2 | [Quiz 5.4–7.3 · Les mini-labs : quiz éclair et démo](labs/17-quiz-reflexes/README.md) | 5 min chacun | QCM corrigés + démo | Aucun fichier : on vote, puis on lit la correction | — |
| J2 | [Atelier C · Analyse d’un incident lié à l’IA](labs/18-atelier-C-incident/README.md) | 17 min | Analyse individuelle | Aucun fichier : vos réponses aux 5 questions | — |
| J2 | [Lab 6.1 · Les spécialistes](labs/19-lab-6.1-specialistes/README.md) | 20 min | Prompt à construire | `.github/agents/` : `developer`, `tester`, `refactorer`, `security-reviewer` + `.agent.md` | `npm run lab 6.1` |
| J2 | [Lab 6.2 · Le feature-lead](labs/20-lab-6.2-feature-lead/README.md) | 15 min | Fichier à compléter | `.github/agents/feature-lead.agent.md` · rapports dans `docs/reports/` | `npm run lab 6.2` |
| J2 | [Lab 6.3 · Orchestration : le mode hors ligne](labs/21-lab-6.3-hors-ligne/README.md) | 20 min | Prompt à construire | Aucun nouvel agent · code dans `src/` et `public/` · rapport `docs/reports/pwa-hors-ligne.md` | — |
| J2 | [Lab 8.1 · Un hook : lint et formatage](labs/22-lab-8.1-hook/README.md) | 10 min | Fichier à compléter | `.github/hooks/quality.json` | `npm run lab 8.1` |
| J2 | [Lab 8.2 · Tests unitaires & E2E par l’agent tester](labs/23-lab-8.2-tests/README.md) | 15 min | Prompt à trous | `src/domain/*.test.ts` · `tests/e2e/` | — |
| J2 | [Atelier D · Améliorer un code produit par IA](labs/24-atelier-D-ameliorer/README.md) | 30 min | Refactoring guidé | Aucun fichier imposé : votre version améliorée | — |
| J2 | [Lab 9.1 · Le workflow de déploiement](labs/25-lab-9.1-deploiement/README.md) | 12 min | Rétro-prompt | `.github/workflows/deploy-pages.yml` · puis Settings → Pages → Source : GitHub Actions | — |
<!-- labs:fin -->

## Ce que contient le dépôt

```
frigomalin/
├── src/
│   ├── App.tsx                 la coquille : 4 écrans à remplir au fil des labs
│   ├── domain/                 le métier (types, dates, recettes, impact) · labs 2.3, 5.x, atelier D
│   ├── data/recipes.json       12 recettes pour « Que cuisiner ? » · lab 5.2
│   ├── ui/tokens.css           jetons de design provisoires · lab 4.1
│   └── test/setup.ts           IndexedDB simulé pour les tests (fake-indexeddb)
├── public/icons/               icônes de la PWA · lab 6.3
├── design/stitch/              vos maquettes Mobile et Web · lab 4.1
├── docs/adr/ · docs/reports/   décisions (lab 2.2) et rapports du feature-lead (lab 6.3)
├── tests/e2e/                  tests Playwright · lab 8.2
├── labs/                       un dossier par lab : énoncé, fichiers de départ, vos prompts
├── scripts/                    npm run lab · npm run verifier
├── eslint.config.js · .prettierrc.json · playwright.config.ts   déjà configurés
└── vite.config.ts · .gitignore · .vscode/settings.json          à compléter au lab 3.1
```

**Stack** : React 19 + TypeScript (Vite) · IndexedDB (Dexie) · Vitest + Testing Library · Playwright · ESLint + Prettier.

À la fin du jour 2, vous aurez ajouté `PRODUCT.md`, `docs/mvp.md`, `.copilotignore` et, dans `.github/`, vos instructions, skills, agents, hook et workflow de déploiement. FrigoMalin sera en ligne sur `https://<votre-compte>.github.io/frigomalin/`, installable sur votre téléphone.

## Commandes du projet

| Commande | Rôle | Disponible |
|---|---|---|
| `npm run dev` | serveur de développement | dès le départ |
| `npm run build` | vérification des types + build de production | dès le départ |
| `npm run preview` | sert le build localement | dès le départ |
| `npm run lab` · `npm run verifier` | outils des labs | dès le départ |
| `npm run lint` · `format` · `test` · `test:e2e` | qualité | vous les ajoutez au **lab 3.1** |
