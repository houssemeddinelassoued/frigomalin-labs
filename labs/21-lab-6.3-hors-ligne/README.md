# Lab 6.3 · Orchestration : le mode hors ligne

> **Sprint 6 · Agents & orchestration** · ⏱ 20 min · Jour 2 · après-midi · Défi : **Prompt à construire** · Tech Leads · Développeurs  
> Livrable : Aucun nouvel agent · code dans `src/` et `public/` · rapport `docs/reports/pwa-hors-ligne.md`

## Dans ce dépôt

- Icônes fournies : `public/icons/icon-192.png`, `icon-512.png`, `icon-maskable-512.png`.
- Dossier des rapports : `docs/reports/`.
- À remplir pendant le lab : [`prompt.md`](prompt.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Confier une **vraie feature** au feature-lead et le laisser orchestrer : plan validé, délégations, décisions sur les comptes rendus, rapport final.

## Point de départ

Écrivez le prompt confié au `feature-lead` : la feature (**PWA installable et hors ligne**), le périmètre (manifeste, service worker, icônes, bannière), le **hors périmètre**, les principes, le critère de fin, le rapport attendu.

## Étapes

1. Rédigez le prompt : **QUOI** et **QUAND c’est fini**. Le **COMMENT** est déjà dans l’agent.
2. Lancez-le. **Validez le plan** avant toute délégation.
3. Observez les **sous-agents** dans la vue Chat pendant qu’ils tournent.
4. Lisez le **rapport** : combien de tâches, combien de retours au `developer`, quelle décision du lead vous auriez prise autrement.
5. Testez : l’application est installable et se recharge **hors ligne**.

## Critères de réussite

- [ ] Plan validé avant toute délégation
- [ ] Aucun fichier modifié hors `docs/reports/` par le lead
- [ ] Décisions et raisons dans le rapport
- [ ] Installable, se recharge hors ligne

Contrôle automatique des critères vérifiables :

```bash
npm run verifier 6.3
```

## Astuces

- Si vous **redictez les étapes** dans le prompt, c’est que votre lead est mal écrit : corrigez l’agent, pas le prompt.
- Mettez le **critère de fin** en commandes : `npm test` et le build passent, installable, rechargeable hors ligne.
- Nommez explicitement le **hors périmètre** : synchronisation, notifications push.

## Pièges à éviter

- **Le piège classique** : le service worker ignore le chemin `/frigomalin/` de GitHub Pages. Si l’équipe ne l’a pas vu, c’est à **vous** de le voir.
- Lancer sans valider le plan : vous découvrez la dérive à la fin.
- Un bundle qui dépasse le budget de poids fixé dans vos principes.

## Bonus

**Bonus 6.4** : `qa-explorer`, un agent qui teste l’appli comme un humain, avec le **MCP Playwright**.

---

[← Lab 6.2](../20-lab-6.2-feature-lead/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 8.1 →](../22-lab-8.1-hook/README.md)
