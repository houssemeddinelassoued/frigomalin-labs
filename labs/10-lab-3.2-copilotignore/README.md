# Lab 3.2 · .copilotignore & ce que Copilot ne doit pas voir

> **Module 3 · Limites et précautions** · ⏱ 15 min · Jour 1 · après-midi · Défi : **Fichier à compléter** · Développeurs · Tech Leads  
> Livrable : `.copilotignore` à la racine, au niveau de `.gitignore`

## Dans ce dépôt

```bash
npm run lab 3.2
```

installe les fichiers de départ, **sans rien écraser** :

- `.copilotignore`
- `exports/foyer-test.json`
- `.env.local`

- À remplir pendant le lab : [`conclusion.md`](conclusion.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Créer un `.copilotignore` pour les fichiers sensibles… et comprendre ce qu’il protège **réellement**, et ce qu’il ne protège **pas**.

## Point de départ

Complétez le fichier (syntaxe `.gitignore`), puis testez-le : ouvrez un fichier exclu et demandez à Copilot de le résumer, avec **Ask** puis en mode **Agent**. Notez les différences.

```
# 1. Secrets et configuration locale
…
# 2. Données réelles d’utilisateurs (exports de test)
…
# 3. Fichiers volumineux sans valeur pour l’IA
…
# À trancher : ce fichier suffit-il ?
```

## Étapes

1. Créez un faux `.env` et un faux export de données dans votre dépôt (valeurs bidon, jamais de vrai secret).
2. Complétez les trois sections : fichiers d’environnement et clés, exports et données réelles, fichiers lourds sans valeur (verrous de dépendances, HTML exporté).
3. Ouvrez le faux `.env`, demandez un résumé en **Ask**. Notez ce qui se passe.
4. Refaites la même demande en mode **Agent**. Notez ce qui change.
5. Concluez à voix haute ou par écrit : **ce fichier suffit-il ?** Citez deux autres protections.

## Critères de réussite

- [ ] Secrets, données réelles et gros fichiers couverts
- [ ] Test fait avec Ask puis en mode Agent
- [ ] Vous citez 2 autres protections

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 3.2
```

## Astuces

- Pas de négation `!` : on n’y **ré-inclut** rien.
- Exclure `package-lock.json` et le HTML exporté de Stitch **économise beaucoup de tokens**.
- Complétez par une **consigne** dans `copilot-instructions.md` : « ne lis jamais `.env*` ni `exports/` ».

## Pièges à éviter

- Croire que le fichier **protège tout** : l’exclusion officielle n’est elle-même **pas appliquée en mode Agent**.
- Compter sur lui à la place de `.gitignore`, d’une consigne **et** de la revue humaine : c’est la **défense en profondeur**, aucune couche ne suffit seule.
- Tester avec un **vrai** secret : utilisez toujours des valeurs factices.

---

[← Lab 3.4](../09-lab-3.4-instructions-ciblees/README.md) · [Tous les labs](../../README.md#les-labs) · [Atelier B →](../11-atelier-B-audit/README.md)
