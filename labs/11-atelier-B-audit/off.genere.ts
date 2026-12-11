// src/data/off.ts : généré par IA, en UNE requête. « Ça marche en démo. »
// Combien de défauts trouvez-vous ? (Ce fichier est volontairement hors de src/ : il n'est ni compilé ni linté.)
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
