# Exemples de réponses réelles

Récupérez-les **vous-même** (c'est l'exercice) : documenter l'API de mémoire, c'est laisser l'agent inventer des champs.

```bash
# Produit trouvé : remplacez par le code-barres d'un produit de votre cuisine
curl -s "https://world.openfoodfacts.org/api/v2/product/<code>.json?fields=code,product_name,brands,quantity,image_front_small_url" > trouve.json

# Produit inconnu
curl -s "https://world.openfoodfacts.org/api/v2/product/0000000000000.json" > inconnu.json
```

Sous Windows PowerShell : `Invoke-RestMethod "<url>" | ConvertTo-Json -Depth 5 > trouve.json`

Gardez uniquement les champs utiles (code, nom, marque, quantité, image) et le `status`.
