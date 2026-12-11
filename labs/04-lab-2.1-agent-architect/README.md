# Lab 2.1 · Un agent architecte en lecture seule

> **Sprint 2 · Architecture 100 % navigateur** · ⏱ 10 min · Jour 1 · fin de matinée · Défi : **Fichier à compléter** · Architectes · Tech Leads  
> Livrable : `.github/agents/architect.agent.md`

## Dans ce dépôt

```bash
npm run lab 2.1
```

installe les fichiers de départ, **sans rien écraser** :

- `.github/agents/architect.agent.md`


## Objectif

Créer l’agent **architect**, qui ne peut rien modifier, puis lui faire produire le **schéma C4** (niveaux 1 et 2) de FrigoMalin en **Mermaid**.

## Point de départ

Complétez l’en-tête et le corps, sélectionnez l’agent dans le Chat, puis demandez-lui le schéma **en une phrase**.

```
---
name: architect
description: [quand utiliser cet agent ?]
tools: [lecture et recherche uniquement]
---
Tu es [rôle].
Contraintes d’architecture : [au moins 4]
Tu ne modifies jamais …
Tes livrables : [format(s)]
```

## Étapes

1. Créez le fichier dans `.github/agents/` (dans le dépôt, pas dans votre profil).
2. Écrivez la **description** comme un « quand m’utiliser » : Copilot la lit pour proposer l’agent et, plus tard, pour l’appeler en sous-agent.
3. Choisissez les outils avec le bouton **Configure Tools** (il donne les noms exacts) : lecture, recherche, web pour la documentation. Aucun outil d’édition.
4. Dans le corps : le rôle, au moins quatre contraintes d’architecture (statique sur GitHub Pages, aucun secret, données locales, hors ligne…), l’interdit de modifier un fichier, les livrables.
5. Sélectionnez l’agent, demandez le C4 niveaux 1 et 2 en Mermaid. Ouvrez l’aperçu.
6. **Testez le garde-fou** : demandez-lui de modifier un fichier. Il doit refuser.

## Critères de réussite

- [ ] L’agent apparaît dans la liste des agents
- [ ] Il refuse de modifier un fichier
- [ ] Le Mermaid s’affiche dans l’aperçu

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 2.1
```

## Astuces

- **Restreindre les outils garantit le rôle** : un agent qui ne peut pas éditer ne peut pas se lancer dans le code.
- La description sert deux fois : au choix manuel et à l’appel en sous-agent. Soignez-la.
- Faites écrire les **risques** avec le schéma : un C4 seul ne dit pas ce qui peut mal tourner.

## Pièges à éviter

- Laisser un outil d’**édition** « au cas où » : l’interdiction écrite dans le texte n’est qu’une consigne, le retrait de l’outil est une garantie.
- Une description vague (« aide pour l’architecture ») : l’agent ne sera jamais choisi pour la bonne tâche.
- Le fichier posé ailleurs que dans `.github/agents/` : l’agent n’apparaît pas.

## Coincé ?

- L’agent n’apparaît pas ? Vérifiez le dossier, l’extension `.agent.md` et les trois tirets de l’en-tête.
- Le Mermaid ne s’affiche pas ? Demandez à Copilot de corriger la syntaxe (libellés entre guillemets s’ils contiennent des parenthèses).

---

[← Lab 1.2](../03-lab-1.2-mvp/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 2.2 →](../05-lab-2.2-adr/README.md)
