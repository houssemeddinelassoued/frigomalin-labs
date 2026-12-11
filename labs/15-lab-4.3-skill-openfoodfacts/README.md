# Lab 4.3 · Skill openfoodfacts-api → scan

> **Sprint 4 · Skills & features** · ⏱ 15 min · Jour 2 · matin · Défi : **Prompt à construire** · Développeurs  
> Livrable : `.github/skills/openfoodfacts-api/` · code dans `src/data/off.ts`

## Dans ce dépôt

```bash
npm run lab 4.3
```

installe les fichiers de départ, **sans rien écraser** :

- `.github/skills/openfoodfacts-api/examples/README.md`
- `.github/skills/openfoodfacts-api/SKILL.md`

- À remplir pendant le lab : [`prompt.md`](prompt.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Créer un skill qui **embarque la documentation utile** de l’API Open Food Facts, puis l’utiliser pour implémenter le **scan** et la **fiche produit**.

## Point de départ

Construisez le skill (structure + description), puis le prompt d’implémentation. **Récupérez vous-même** un exemple de réponse réelle de l’API. Souvenez-vous de l’audit d’hier !

```
URL : https://world.openfoodfacts.org/api/v2/product/{code}.json
Ingrédients :
• une réponse réelle, réduite aux champs utiles
• cas : trouvé / inconnu / hors ligne / lent
• détection : BarcodeDetector ou bibliothèque
• principe « hors ligne d’abord »
```

## Étapes

1. Créez le skill : `SKILL.md` (description : **quand** utiliser l’API et le scan) et un dossier d’exemples.
2. Appelez l’API sur un code-barres réel, **réduisez** la réponse aux champs utiles (code, nom, marque, quantité, image) et enregistrez-la en exemple. Faites de même pour un produit **inconnu**.
3. Écrivez le prompt d’implémentation : fonction d’accès aux données, détection du code-barres, repli en **saisie manuelle**.
4. Imposez les leçons de l’audit : `https`, **délai maximal**, `res.ok`, produit inconnu, hors ligne, aucun `innerHTML`.
5. Les tests utilisent un **fetch simulé**, jamais le réseau. Testez le scan avec un vrai produit, sur téléphone si possible.

## Critères de réussite

- [ ] Scan réussi sur un produit réel
- [ ] Inconnu ou hors ligne → saisie manuelle
- [ ] Les tests n’appellent jamais le réseau

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 4.3
```

## Astuces

- Une **vraie réponse réduite** dans le skill vaut mieux qu’une longue documentation : moins de tokens, moins d’invention.
- Ce lab vient **après** l’écran d’ajout du lab 5.1.
- Si le navigateur n’a pas de détection native, prévoyez une **bibliothèque** en repli.

## Pièges à éviter

- Documenter l’API **de mémoire** : l’agent invente des champs. Partez d’un exemple réel.
- Des tests qui **appellent le vrai réseau** : ils échouent hors ligne et ralentissent la CI.
- Oublier le **statut 0** (produit inconnu) : l’appli plante au lieu de proposer la saisie manuelle.

---

[← Lab 5.1](../14-lab-5.1-inventaire/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 5.2 →](../16-lab-5.2-que-cuisiner-tdd/README.md)
