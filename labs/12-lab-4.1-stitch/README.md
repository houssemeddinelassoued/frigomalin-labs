# Lab 4.1 · Google Stitch : maquettes web + mobile

> **Sprint 4 · De l’idée à l’interface** · ⏱ 40 min · Jour 2 · matin · Défi : **Prompt à construire** · Développeurs + PO  
> Livrable : `design/stitch/mobile/`, `design/stitch/web/`, `src/ui/tokens.css`

## Dans ce dépôt

- `src/ui/tokens.css` contient des jetons **provisoires** : remplacez-les par les vôtres.
- Dossiers prêts : `design/stitch/mobile/` et `design/stitch/web/`.
- À remplir pendant le lab : [`prompt-stitch.md`](prompt-stitch.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Générer les écrans clés en **Mobile** puis en **Web** avec Google Stitch, puis en tirer des **jetons de design** et un premier composant dans VS Code, **sans copier-coller le HTML brut**.

## Point de départ

Compte Google, accès à Stitch, dépôt `frigomalin` ouvert. Pas de prompt fourni : vous le construisez.

## Étapes

1. **Dans Stitch**, construisez votre prompt de design : l’application et son public · les **4 écrans** (Inventaire, Ajout/scan, « Que cuisiner ? », Impact) · le style · les contraintes (contraste AA, mobile 360 px, états vides et d’erreur).
2. Générez **Mobile d’abord**, puis le **Web**, avec la **même charte**.
3. Exportez le **HTML et les captures** dans `design/stitch/mobile/` et `design/stitch/web/`.
4. **Dans VS Code**, joignez les captures au chat et demandez des **jetons de design** : couleurs, espacements, rayons, typographie, dans `src/ui/tokens.css`.
5. Demandez un premier composant, la **carte produit**, qui n’utilise **que** ces jetons.
6. Option avancée : le **serveur MCP de Stitch**.

## Critères de réussite

- [ ] 4 écrans Mobile et Web dans `design/stitch/`
- [ ] `tokens.css` existe, aucune couleur en dur
- [ ] La carte produit respecte la maquette (AA)

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 4.1
```

## Astuces

- Donnez à Stitch les **mêmes contraintes** que celles de l’appli : mobile d’abord, états vides, contrastes.
- Joignez les **captures** plutôt que le HTML : Copilot en tire des jetons, pas du balisage.
- Excluez `design/stitch/**/*.html` du contexte (`.copilotignore`, lab 3.2).

## Pièges à éviter

- **Copier le HTML brut de Stitch dans `src/`** : lourd, et il ignore vos conventions.
- Une couleur « en dur » dans la carte produit : vérifiez avec une recherche de `#` et de `rgb(`.
- Des écrans Mobile et Web qui n’ont pas la **même charte** : générez le second à partir du premier.

---

[← Atelier B](../11-atelier-B-audit/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 4.2 →](../13-lab-4.2-skill-create-component/README.md)
