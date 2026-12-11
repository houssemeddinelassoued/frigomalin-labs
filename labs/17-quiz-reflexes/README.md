# Quiz 5.4–7.3 · Les mini-labs : quiz éclair et démo

> **Modules 4, 5 et 6** · ⏱ 5 min chacun · Jour 2 · matin et après-midi · Défi : **QCM corrigés + démo** · Tous profils  
> Livrable : Aucun fichier : on vote, puis on lit la correction

## Dans ce dépôt

- À remplir pendant le lab : [`reflexes.md`](reflexes.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Fixer en quelques minutes les **réflexes** qui reviennent dans tous les labs : le bon niveau d’assistance, le contexte, le coût. Chaque quiz se joue à voix haute : on vote, le formateur clique, la correction s’affiche.

## Point de départ

Quatre moments courts dans la journée :

- **Quiz 5.4** · micro-tâches : six situations, six choix du bon outil.
- **Démo 7.1** · le formateur ouvre la **Chat Debug View** et montre ce qui part vraiment au modèle.
- **Quiz 7.2** · garder le contexte petit.
- **Quiz 7.3** · alléger la facture.

## Étapes

1. Avant chaque quiz, notez votre réponse **avant** le vote.
2. Pendant la **démo 7.1**, repérez : le prompt système, le contexte joint, les réponses d’outils, les tokens.
3. Ouvrez la **Chat Debug View** sur votre propre session et comparez.
4. Après chaque correction, notez **un** réflexe à adopter lundi.

## Critères de réussite

- [ ] Vos réponses notées avant le vote
- [ ] Un réflexe retenu par quiz
- [ ] Vous savez ouvrir la Chat Debug View

## Astuces

- **Ordre de réflexe** : outil de l’éditeur (renommer, `F2`) → complétion ou suggestion d’édition → chat inline → session agent (Plan, puis Agent). On monte d’un cran **seulement** si le précédent ne suffit pas.
- **Une tâche, une session** : la technique la plus rentable pour garder le contexte petit.
- Contexte : deux ou trois fichiers **nommés avec `#`**, un skill réduit aux lignes utiles, `/compact` au bon moment, `/fork` pour une variante.
- Coût : le **bon modèle pour le bon rôle**, les outils inutiles désactivés, un **script** plutôt qu’une boucle dans le chat. Comparez des **tâches réussies**, pas le prix au token.
- Détail des réflexes : annexe D.

## Pièges à éviter

- Lancer une **session agent** pour un simple renommage : instructions, outils et historique embarqués, coût et latence sans valeur.
- **Modifier les instructions ou changer de modèle** en cours de session : cela casse le cache de prompt.
- Croire que le coût vient des instructions : le premier poste est souvent les **sorties d’outils**.

---

[← Lab 5.2](../16-lab-5.2-que-cuisiner-tdd/README.md) · [Tous les labs](../../README.md#les-labs) · [Atelier C →](../18-atelier-C-incident/README.md)
