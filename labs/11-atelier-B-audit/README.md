# Atelier B · Audit du code généré

> **Module 3 · Limites et précautions** · ⏱ 30 min · Jour 1 · après-midi · Défi : **Audit individuel** · Tous profils  
> Livrable : Aucun fichier : votre grille d’audit

## Dans ce dépôt

- Matériel : [`off.genere.ts`](off.genere.ts)
- À remplir pendant le lab : [`grille-audit.md`](grille-audit.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Repérer les défauts d’un code **généré en une seule requête**, qui « marche » en démo, puis écrire le prompt qui les aurait évités.

## Point de départ

Combien de défauts trouvez-vous dans cette fonction ?

```ts
// src/data/off.ts : généré par IA
const API_KEY = "sk_live_9f3c2a71b8e4";
export async function fetchProduct(code) {
  const url = "http://world.openfoodfacts.org/api/v2/product/"
    + code + ".json?key=" + API_KEY;
  const res = await fetch(url);
  const data = await res.json();
  document.getElementById("card").innerHTML =
    "<h2>" + data.product.product_name + "</h2>";
  localStorage.setItem("last", JSON.stringify(data));
  return data.product;
}
```

## Étapes

1. **5 min, seul.** Relisez le code ligne par ligne et notez chaque défaut sans le classer.
2. **10 min : classez** vos trouvailles par catégorie : bug · performance · sécurité · lisibilité · conformité (aux ADR, aux règles).
3. **5 min : priorisez** : impact × probabilité. Quels sont vos trois correctifs en premier ?
4. **10 min : corrigez.** Écrivez le **prompt amélioré** qui aurait évité ces défauts, puis le code corrigé, commenté.
5. **Restitution** : deux ou trois volontaires présentent leur top 3 ; les autres comparent avec leur liste.

## Coup de pouce

_Dans l’ordre : n’ouvrez le suivant qu’après avoir cherché._

<details>
<summary>Coup de pouce 1</summary>

La constante `API_KEY` : une clé dans une page publiée est… publique. L’API en demande-t-elle une ?

</details>

<details>
<summary>Coup de pouce 2</summary>

Le paramètre `code` et le début de l’URL : que se passe-t-il si `code` n’est pas un code-barres ? Et le protocole ?

</details>

<details>
<summary>Coup de pouce 3</summary>

L’appel `fetch` et la lecture de `data.product` : que se passe-t-il si le réseau échoue, ou si le produit est inconnu ?

</details>

<details>
<summary>Coup de pouce 4</summary>

`innerHTML` et `localStorage` : que fait `innerHTML` avec un nom de produit contenant du HTML ? Que dit votre ADR 0001 du stockage ?

</details>

## Critères de réussite

- [ ] Une liste classée par catégorie
- [ ] Un top 3 argumenté (impact × probabilité)
- [ ] Un prompt amélioré avec des interdits explicites
- [ ] La checklist de validation (8 points) appliquée à votre code

## Astuces

- Faites tourner la **checklist de validation** du module : en dessous de six points sur huit, pas de merge.
- Un bon prompt de correction cite l’**ADR**, impose les **cas d’échec** (délai, `res.ok`, produit inconnu, hors ligne) et les **tests d’abord**.
- Les défauts « de sécurité » sont souvent aussi des défauts de **conformité** à vos propres décisions.

## Pièges à éviter

- Se contenter de « ça marche en démo » : le cas nominal n’est qu’un cas sur sept.
- Chercher seulement la **sécurité** : le code a aussi un défaut de conformité à un ADR et un cas « inconnu » ignoré.
- Corriger à la main : le but est le **prompt** qui produit la bonne version du premier coup.

---

[← Lab 3.2](../10-lab-3.2-copilotignore/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 4.1 →](../12-lab-4.1-stitch/README.md)
