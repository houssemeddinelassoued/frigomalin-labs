# Lab 1.2 · Périmètre du MVP & critères de succès

> **Sprint 1 · De l’idée au produit** · ⏱ 15 min · Jour 1 · matin · Défi : **Prompt à trous** · Product Owners  
> Livrable : `docs/mvp.md` (créez le dossier `docs/`)

## Dans ce dépôt

- À remplir pendant le lab : [`prompt.md`](prompt.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Prioriser les fonctionnalités avec **MoSCoW** et définir des **critères de succès mesurables** pour le POC.

## Point de départ

Complétez les trous, puis lancez le prompt avec l’agent **Plan**, en joignant `PRODUCT.md`.

```
Agis comme [rôle].
À partir de #PRODUCT.md, propose le périmètre du POC FrigoMalin
avec la méthode [priorisation].
Contraintes : [3 contraintes techniques non négociables].
Pour chaque « Must », donne [critère de réussite].
Format : [format], enregistré dans docs/mvp.md.
```

## Étapes

1. Pour chaque trou, écrivez d’abord votre décision **sur papier** : rôle, méthode, trois contraintes, critère, format.
2. Complétez le prompt, joignez `#PRODUCT.md`, lancez-le avec l’agent **Plan** (aucun code attendu).
3. Relisez le tableau : 5 à 7 « Must » au maximum. Chaque « Must » a-t-il un critère **mesurable** ?
4. Cherchez ce qui exige un serveur : si une fonctionnalité en a besoin, où doit-elle atterrir ?
5. Enregistrez le résultat dans `docs/mvp.md`.

## Coup de pouce

_Dans l’ordre : n’ouvrez le suivant qu’après avoir cherché._

<details>
<summary>Coup de pouce 1</summary>

Un critère mesurable contient un **nombre** : un temps, un taux, un seuil.

</details>

<details>
<summary>Coup de pouce 2</summary>

Rappelez les contraintes d’architecture : tout est statique, sur GitHub Pages, sans compte.

</details>

<details>
<summary>Coup de pouce 3</summary>

Relisez la liste des « Won’t » : qu’est-ce qui, dans votre périmètre, suppose un backend ?

</details>

## Critères de réussite

- [ ] 5 à 7 « Must » maximum
- [ ] Chaque « Must » a un critère mesurable
- [ ] Le partage familial est en « Won’t » (il exige un backend)

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 1.2
```

## Astuces

- Un bon critère se lit comme un test : « ajout d’un produit en moins de 10 secondes ».
- Écrivez les contraintes **dans le prompt** : sans elles, l’agent imagine un backend.
- Demandez un tableau Markdown Must / Should / Could / Won’t : facile à relire et à versionner.

## Pièges à éviter

- Tout mettre en « Must » : un MVP qui contient tout n’est pas un MVP.
- Un critère **flou** (« rapide », « fiable ») : impossible à vérifier, donc à tester.
- Laisser passer le **partage familial** en Must : il n’est pas compatible avec une appli sans backend.

## Bonus

Créez le backlog en **GitHub Issues** via le serveur MCP GitHub (`.mcp.json`), critères au format **Gherkin** inclus. Il faut que la politique MCP soit activée sur votre licence Business.

---

[← Atelier A](../02-atelier-A-deux-outils/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 2.1 →](../04-lab-2.1-agent-architect/README.md)
