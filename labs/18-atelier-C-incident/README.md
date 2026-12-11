# Atelier C · Analyse d’un incident lié à l’IA

> **Module 5 · Sécurité et conformité** · ⏱ 17 min · Jour 2 · fin de matinée · Défi : **Analyse individuelle** · Tous profils  
> Livrable : Aucun fichier : vos réponses aux 5 questions

## Dans ce dépôt

- À remplir pendant le lab : [`analyse.md`](analyse.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Analyser **un incident réel** (2023 à 2026) pour en tirer le contrôle qui l’aurait évité, et vous demander honnêtement si le même scénario est possible **chez vous**.

## Point de départ

Le formateur vous attribue **un incident** parmi les six du support : **Samsung**, **Replit**, **Amazon Q**, **Nx**, **CamoLeak**, **Clinejection**. Vous travaillez seul, sans regarder l’analyse des autres avant la restitution.

## Étapes

1. Lisez la fiche de **votre** incident dans les onglets du support.
2. Répondez aux **cinq questions** par écrit :
   - Que s’est-il passé ?
   - Quelle est la **cause racine**, technique **et** organisationnelle ?
   - Quelle **catégorie OWASP** (Top 10 des applications LLM) ?
   - Quel **contrôle** l’aurait évité ou détecté ?
   - Le même scénario est-il **possible chez nous** ?
3. **15 minutes** d’analyse, puis **2 minutes** de restitution pour deux ou trois volontaires.
4. Ajoutez le contrôle retenu à votre **charte d’usage** personnelle.

## Critères de réussite

- [ ] Les cinq questions ont une réponse écrite
- [ ] La cause racine n’est pas « une erreur de l’IA » seule
- [ ] Le contrôle retenu est **concret** (outil, règle, hook, revue)
- [ ] Votre réponse à « chez nous ? » est honnête

## Astuces

- Cherchez toujours **deux causes** : une technique et une organisationnelle (droits trop larges, absence de revue, consigne au lieu de contrôle).
- Reliez le contrôle aux briques du programme : `.copilotignore`, hook, permissions manuelles, revue de PR, analyse de dépendances.
- Un gel exprimé en **consigne** n’est pas un contrôle : seul un mécanisme déterministe (hook, permission) l’est.

## Pièges à éviter

- S’arrêter à « l’IA a halluciné » : la vraie question est **pourquoi rien ne l’a arrêtée**.
- Répondre « chez nous, c’est impossible » sans avoir cherché : c’est la réponse qui fait le moins progresser.
- Révéler l’analyse avant la restitution : les autres perdent l’exercice.

---

[← Quiz 5.4–7.3](../17-quiz-reflexes/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 6.1 →](../19-lab-6.1-specialistes/README.md)
