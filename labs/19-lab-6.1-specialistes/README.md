# Lab 6.1 · Les spécialistes

> **Sprint 6 · Agents & orchestration** · ⏱ 20 min · Jour 2 · après-midi · Défi : **Prompt à construire** · Tech Leads · Développeurs  
> Livrable : `.github/agents/` : `developer`, `tester`, `refactorer`, `security-reviewer` + `.agent.md`

## Dans ce dépôt

```bash
npm run lab 6.1
```

installe les fichiers de départ, **sans rien écraser** :

- `.github/agents/developer.agent.md`
- `.github/agents/refactorer.agent.md`
- `.github/agents/security-reviewer.agent.md`
- `.github/agents/tester.agent.md`

- À remplir pendant le lab : [`conception.md`](conception.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Créer **4 agents spécialisés**, chacun avec ses outils et son modèle, qui terminent tous par **le même compte rendu court**.

## Point de départ

Remplissez d’abord le **tableau de conception** et le format du compte rendu, **relisez-les** avec la liste des critères, puis écrivez les 4 fichiers et testez **chaque agent seul**.

```
Agent | Rôle | Outils | Modèle | JAMAIS
developer | … | … | … | …
tester | … | … | … | …
refactorer | … | … | … | …
security-reviewer | … | … | … | …
Compte rendu commun : …
```

## Étapes

1. **Concevez avant d’écrire** : pour chaque agent, rôle en une phrase, outils **strictement nécessaires**, modèle adapté, interdits.
2. Définissez le **compte rendu commun** : un statut (**OK / KO / BLOQUÉ**), les fichiers touchés, les tests, les points ouverts, une recommandation.
3. Écrivez les quatre fichiers. Chacun a une section **« Tu ne fais jamais »**.
4. Le `security-reviewer` n’a **aucun outil d’édition** : lecture et recherche uniquement.
5. **Testez chaque agent seul** sur une petite tâche. Vérifiez le compte rendu.

## Coup de pouce

_Dans l’ordre : n’ouvrez le suivant qu’après avoir cherché._

<details>
<summary>Coup de pouce 1</summary>

Le `tester` ne doit modifier **que** les fichiers de test. Le `refactorer` ne doit jamais changer un test ni le comportement.

</details>

<details>
<summary>Coup de pouce 2</summary>

Le `refactorer` exige d’abord des **tests verts** : sinon, il s’arrête.

</details>

<details>
<summary>Coup de pouce 3</summary>

Le `security-reviewer` rend un tableau gravité / fichier / risque / correctif, et passe en **BLOQUÉ** dès qu’un point est bloquant.

</details>

## Critères de réussite

- [ ] 4 agents sélectionnables
- [ ] Le `security-reviewer` ne peut rien modifier
- [ ] Section « Tu ne fais jamais » partout

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 6.1
```

## Astuces

- Un format de compte rendu **identique** pour les quatre rend l’orchestration du lab 6.2 trivial.
- Donnez au `security-reviewer` une **checklist propre à FrigoMalin** : `innerHTML` sur données externes, import JSON validé, aucun secret, dépendances auditées.
- Un modèle de **raisonnement** pour l’audit, un modèle **économique** pour l’exécution.

## Pièges à éviter

- Un agent qui peut **tout faire** : il fera tout, y compris ce qu’on ne lui demandait pas.
- Un `security-reviewer` qui peut **éditer** : il corrigera lui-même au lieu de signaler.
- Des comptes rendus de formats différents : le lead ne saura pas les comparer.

## Coincé ?

Un agent ne respecte pas son rôle ? Retirez l’outil plutôt que de répéter l’interdit dans le texte.

---

[← Atelier C](../18-atelier-C-incident/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 6.2 →](../20-lab-6.2-feature-lead/README.md)
