# Lab 2.2 · Trois décisions d’architecture (ADR)

> **Sprint 2 · Architecture 100 % navigateur** · ⏱ 15 min · Jour 1 · début d’après-midi · Défi : **Prompt à construire** · Architectes · Tech Leads  
> Livrable : `docs/adr/0001-stockage.md`, `0002-framework.md`, `0003-routage.md`

## Dans ce dépôt

```bash
npm run lab 2.2
```

installe les fichiers de départ, **sans rien écraser** :

- `docs/adr/0000-modele-madr.md`

- À remplir pendant le lab : [`prompt.md`](prompt.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Documenter **3 ADR** : IndexedDB ou localStorage, choix du framework, routage par hash ou repli `404.html`.

## Point de départ

Construisez le prompt à partir des ingrédients. Un prompt pour les trois ADR, ou un prompt réutilisable pour **un ADR à la fois** : à vous de choisir et de justifier.

| Ingrédient | À utiliser |
|---|---|
| Rôle | l’agent `architect` du lab 2.1 |
| Contexte | `#PRODUCT.md` et `#docs/mvp.md` |
| Format | MADR : contexte · options · décision · conséquences |
| Critère | un critère de comparaison **chiffré** par option |
| Où écrire | le dossier `docs/adr/` (numérotation `0001-…`) |

## Étapes

1. Décidez : un prompt pour trois ADR, ou un par ADR ? Écrivez votre justification en une ligne.
2. Rédigez le prompt avec l’agent `architect`. Pour chaque option, demandez des critères mesurables : limite de stockage, requêtes, poids ajouté au bundle, facilité de test.
3. Exigez la **décision**, ses conséquences **positives et négatives**, et ce qui vous ferait **revenir** sur ce choix.
4. Relisez chaque ADR : l’option rejetée est-elle comparée honnêtement ?
5. Gardez le prompt qui a marché : un prompt réutilisable est un futur skill.

## Coup de pouce

_Dans l’ordre : n’ouvrez le suivant qu’après avoir cherché._

<details>
<summary>Coup de pouce 1</summary>

Le routage a une contrainte propre à GitHub Pages : il ne réécrit pas les URL.

</details>

<details>
<summary>Coup de pouce 2</summary>

Pour le stockage, comparez au moins localStorage et IndexedDB, avec et sans bibliothèque.

</details>

<details>
<summary>Coup de pouce 3</summary>

Une conséquence négative honnête du stockage local : les données restent sur un seul appareil.

</details>

## Critères de réussite

- [ ] 3 fichiers `docs/adr/000X-*.md`
- [ ] Au moins 2 options comparées par ADR
- [ ] Conséquences négatives explicites

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 2.2
```

## Astuces

- **Un ADR par requête** donne des réponses courtes, relisibles, avec un contexte léger.
- Ajoutez « ne rédige que cet ADR » : sans cela, l’agent anticipe les suivants.
- Demandez le critère de **retour en arrière** : il rend la décision réversible.

## Pièges à éviter

- Un ADR qui ne compare **qu’une option** : c’est une justification, pas une décision.
- Des conséquences uniquement positives : un ADR sans coût n’est pas crédible.
- Oublier que la décision de routage doit être **cohérente avec le workflow de déploiement** du lab 9.1.

---

[← Lab 2.1](../04-lab-2.1-agent-architect/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 2.3 →](../06-lab-2.3-types-donnees/README.md)
