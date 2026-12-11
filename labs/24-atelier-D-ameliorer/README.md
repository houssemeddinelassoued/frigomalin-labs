# Atelier D · Améliorer un code produit par IA

> **Module 6 · Qualité et maintenabilité** · ⏱ 30 min · Jour 2 · après-midi · Défi : **Refactoring guidé** · Développeurs  
> Livrable : Aucun fichier imposé : votre version améliorée

## Dans ce dépôt

- Matériel : [`impact.avant.ts`](impact.avant.ts)
- À remplir pendant le lab : [`journal.md`](journal.md) (vos prompts et vos notes, versionnés avec le reste)

## Objectif

Améliorer un code généré de façon **outillée et testée**, puis capitaliser sous forme de **règle**, de **skill** ou de **checklist**.

## Point de départ

La fonction qui calcule les **kilos et les euros sauvés** : elle marche sur l’exemple de la démo.

```ts
export function computeImpact(items: any[]) {
  let kg = 0, euros = 0;
  for (let i = 0; i < items.length; i++) {
    for (let j = 0; j < items.length; j++)
      if (i != j && items[i].id == items[j].id) items.splice(j, 1);
    const it = items[i];
    if (it.status == 'consommé' && new Date(it.expiresOn) >= new Date()) {
      kg += it.unit == 'g' ? it.quantity / 1000 : it.quantity;
      euros += it.quantity * 0.0035;
    }
  }
  return { kg: Math.round(kg * 100) / 100, euros: euros.toFixed(2) };
}
```

## Étapes

1. **Caractériser** : écrivez des tests qui **figent le comportement actuel**, même les bugs, pour ne rien casser sans le savoir.
2. **Analyser** : lint strict, types, analyse statique. Listez ce que vous trouvez.
3. **Refactorer avec l’IA**, à petits pas, tests au vert à chaque pas.
4. **Rétro-prompt** : écrivez le prompt qui aurait produit la bonne version du premier coup.
5. **Capitaliser** : une règle pour vos instructions, un skill ou votre checklist de revue.
6. **Restitution** : deux ou trois volontaires, 5 minutes en tout. Le formateur affiche ensuite la version « Après » pour comparer.

## Coup de pouce

_Dans l’ordre : n’ouvrez le suivant qu’après avoir cherché._

<details>
<summary>Coup de pouce 1</summary>

Cherchez ce que fait la boucle quand on retire un élément **pendant** qu’on la parcourt.

</details>

<details>
<summary>Coup de pouce 2</summary>

Que vaut `new Date('2026-10-11')` à Paris ? Et que fait `new Date()` dans une fonction du domaine ?

</details>

<details>
<summary>Coup de pouce 3</summary>

Un yaourt en « pièce », un litre en « L » : que comptent-ils dans les « kg » ?

</details>

<details>
<summary>Coup de pouce 4</summary>

Regardez le `0.0035` et le type du champ `euros` renvoyé.

</details>

## Critères de réussite

- [ ] Des tests de caractérisation écrits **avant** de refactorer
- [ ] La fonction est pure, sans mutation, avec la date en paramètre
- [ ] Un prompt rétro-ingénieré avec les cas de fuseau
- [ ] Une règle ou un skill ajouté à votre dépôt

Contrôle automatique des critères vérifiables :

```bash
npm run verifier D
```

## Astuces

- Un bon prompt de refactoring cite les **fichiers de types et de dates**, impose « fonction pure, `today` en paramètre, aucune mutation », liste toutes les unités et demande les tests **d’abord**.
- Remplacez les nombres magiques par des **constantes nommées**.
- Gardez un **arrondi** unique, utilisé partout.

## Pièges à éviter

- Refactorer **sans tests** : vous ne saurez jamais ce que vous avez cassé.
- Corriger tout d’un coup : un seul pas à la fois.
- Compter des **millilitres, litres ou pièces comme des kilos** : « 4 yaourts = 4 kg ».

---

[← Lab 8.2](../23-lab-8.2-tests/README.md) · [Tous les labs](../../README.md#les-labs) · [Lab 9.1 →](../25-lab-9.1-deploiement/README.md)
