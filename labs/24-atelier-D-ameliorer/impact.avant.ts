// La fonction qui calcule les kilos et les euros sauvés. Elle marche sur l'exemple de la démo.
// À copier dans src/domain/impact.ts pour l'atelier (ce fichier est hors de src/ : ni compilé ni linté).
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
