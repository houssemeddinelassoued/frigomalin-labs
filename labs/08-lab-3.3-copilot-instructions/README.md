# Lab 3.3 · copilot-instructions.md : l’essentiel

> **Sprint 3 · Workspace & context engineering** · ⏱ 20 min · Jour 1 · après-midi · Défi : **Prompt à améliorer** · Tech Leads · Développeurs  
> Livrable : `.github/copilot-instructions.md` (dans `.github/`, pas à la racine)

## Dans ce dépôt

- À remplir pendant le lab : [`premier-jet.md`](premier-jet.md) (vos prompts et vos notes, versionnés avec le reste)
- À remplir pendant le lab : [`prompt.md`](prompt.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Écrire un `copilot-instructions.md` de **moins de 60 lignes**, chargé à **chaque** requête : chaque ligne doit changer le comportement du modèle.

## Point de départ

Ce premier jet, typique d’un fichier généré, est trop long et flou. Réécrivez-le, ou écrivez le prompt qui le fait réécrire.

```
# Instructions
Tu es un assistant très compétent et bienveillant. Écris toujours du code propre,
lisible, maintenable, performant et sécurisé. Respecte les bonnes pratiques.
Utilise TypeScript. Commente bien le code. Fais attention aux erreurs.
Pense à l’accessibilité.
Le projet est une application qui s’appelle FrigoMalin et qui aide les gens
à ne pas gaspiller…
[… 150 lignes de ce style …]
```

## Étapes

1. Surlignez chaque ligne du premier jet et posez la question : **« quel comportement change-t-elle ? »** Supprimez celles qui n’en changent aucun.
2. Posez le squelette : renvois (PRODUCT.md, ADR) · stack · **commandes** · structure des dossiers · principes non négociables · règles du projet · interdits.
3. Rendez chaque principe **vérifiable** : un seuil, une commande, un fichier (pas « sécurisé » mais « aucun secret dans le dépôt »).
4. Ajoutez au moins **trois interdits** propres au projet.
5. Comptez : moins de 60 lignes. Testez avec une demande réelle et vérifiez dans les **Références** que le fichier est chargé.

## Critères de réussite

- [ ] Moins de 60 lignes
- [ ] Commandes et structure présentes
- [ ] Au moins 3 interdits propres au projet
- [ ] Principes non négociables vérifiables

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 3.3
```

## Astuces

- Les commandes du projet (`npm test`, `npm run lint`) sont **la** ligne la plus utile : l’agent les lance seul.
- **Renvoyez** vers `PRODUCT.md` et `docs/adr/` au lieu de recopier leur contenu.
- Variante : `AGENTS.md`. Choisissez l’un ou l’autre.

## Pièges à éviter

- « Écris du code propre » : ça ne change **rien** au comportement. Supprimez.
- Le fichier posé à la racine au lieu de `.github/`.
- **Deux fichiers qui se contredisent** (`copilot-instructions.md` et `AGENTS.md`) : le modèle tranche au hasard.
- Y mettre les règles de test ou d’UI : elles iront dans des fichiers ciblés (lab 3.4).

---

[← Lab 3.1](../07-lab-3.1-configuration/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 3.4 →](../09-lab-3.4-instructions-ciblees/README.md)
