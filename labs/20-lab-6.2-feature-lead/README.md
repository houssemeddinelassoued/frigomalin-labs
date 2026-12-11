# Lab 6.2 · Le feature-lead

> **Sprint 6 · Agents & orchestration** · ⏱ 15 min · Jour 2 · après-midi · Défi : **Fichier à compléter** · Tech Leads  
> Livrable : `.github/agents/feature-lead.agent.md` · rapports dans `docs/reports/`

## Dans ce dépôt

```bash
npm run lab 6.2
```

installe les fichiers de départ, **sans rien écraser** :

- `.github/agents/feature-lead.agent.md`


## Objectif

Créer le **lead** : il planifie, délègue chaque tâche aux spécialistes en **sous-agents**, décide sur leurs comptes rendus et rédige un rapport. **Il ne touche jamais au code.**

## Point de départ

Complétez l’en-tête et les règles de décision. Que décide le lead pour chaque statut ? Quand rend-il la main ?

```
tools: ['read', 'search', 'todo', [sous-agents], [rapport]]
agents: [lesquels ?]
model: [type]

Statut OK : …
Statut KO (tests rouges) : …
Statut BLOQUÉ (audit) : …
[au bout de combien d’échecs rends-tu la main ?]
Tu ne fais jamais : …
```

## Étapes

1. Listez dans l’en-tête **uniquement** vos quatre spécialistes sous `agents:`.
2. Décrivez le **déroulé** : planifier en tâches courtes, **présenter le plan et attendre votre validation**, déléguer dans l’ordre développeur → testeur → refactorer → reviewer de sécurité, en ne transmettant que la tâche.
3. Écrivez la décision pour **chaque statut** : OK, KO (tests rouges), BLOQUÉ (audit).
4. Fixez le **nombre d’échecs** après lequel le lead s’arrête et vous demande.
5. Limitez son écriture à `docs/reports/` : le rapport, rien d’autre.

## Critères de réussite

- [ ] N’appelle que les 4 spécialistes
- [ ] Décision écrite pour OK, KO, BLOQUÉ
- [ ] N’écrit que dans `docs/reports/`

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 6.2
```

## Astuces

- Pas de refactoring tant que les tests sont rouges : écrivez-le comme règle du lead.
- Sur BLOQUÉ, le lead renvoie au `developer` **les seuls points bloquants**, puis re-teste et re-audite.
- Option : les **handoffs** pour valider chaque relais à la main.

## Pièges à éviter

- Un lead qui **peut éditer** : il finit par coder à la place de l’équipe.
- Aucune règle d’**arrêt** : il boucle indéfiniment sur le même échec (et la facture avec).
- Une liste `agents:` trop large : le lead appelle ce qu’il ne devrait pas.

---

[← Lab 6.1](../19-lab-6.1-specialistes/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 6.3 →](../21-lab-6.3-hors-ligne/README.md)
