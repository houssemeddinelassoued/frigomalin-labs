# Lab 8.1 · Un hook : lint et formatage

> **Sprint 8 · Garde-fous** · ⏱ 10 min · Jour 2 · après-midi · Défi : **Fichier à compléter** · Tech Leads · Développeurs  
> Livrable : `.github/hooks/quality.json`

## Dans ce dépôt

```bash
npm run lab 8.1
```

installe les fichiers de départ, **sans rien écraser** :

- `.github/hooks/quality.json`


## Objectif

Créer un **hook** qui lance le lint et le formatage **automatiquement** chaque fois que l’agent modifie un fichier.

## Point de départ

Complétez, puis demandez une modification **volontairement mal formatée** pour vérifier le déclenchement.

```json
{
  "version": …,
  "hooks": {
    "[événement APRÈS un outil]": [{
      "type": "command", "matcher": [quels outils ?],
      "bash": …, "powershell": …,
      "timeoutSec": …
    }]
  }
}
```

## Étapes

1. Un hook, c’est une **commande exécutée par l’outil à un moment précis**, quoi que pense le modèle. Choisissez l’événement : **après** un outil d’édition.
2. Réglez le `matcher` sur les outils qui **modifient** des fichiers.
3. Écrivez la commande en **deux versions** : `bash` (Linux, macOS) et `powershell` (Windows). Lint avec correction automatique, puis formatage.
4. Fixez un `timeoutSec` raisonnable.
5. Demandez à l’agent d’ajouter une fonction **mal indentée** : le fichier doit ressortir corrigé, sans que vous le demandiez.

## Critères de réussite

- [ ] Se déclenche après une édition
- [ ] Fonctionne sous Windows et Linux
- [ ] Un fichier mal formaté est corrigé seul

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 8.1
```

## Astuces

- **Consigne** (« pense à lancer le lint ») : probabiliste. **Hook** : déterministe.
- Un hook doit être **rapide** : dix hooks lents ralentissent chaque édition.
- Pour renvoyer les erreurs restantes au modèle, le hook peut écrire un JSON `additionalContext` sur sa sortie standard.

## Pièges à éviter

- Un `matcher` qui ne correspond à **aucun** outil : le hook ne se déclenche jamais. Le nom exact de l’outil d’édition dépend de la version : **vérifiez-le** dans les journaux de debug avant d’écrire le matcher.
- Ne fournir que la commande `bash` : le hook ne fait **rien** sous Windows.
- Un timeout trop court ou trop long : trop court, le hook est coupé ; trop long, l’agent attend.

---

[← Lab 6.3](../21-lab-6.3-hors-ligne/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 8.2 →](../23-lab-8.2-tests/README.md)
