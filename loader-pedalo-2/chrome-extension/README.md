# Extension Chrome - Pedalo Mangrove Loading

## 📦 Installation

1. Ouvre Chrome et va sur `chrome://extensions/`
2. Active le **Mode développeur** (toggle en haut à droite)
3. Clique sur **Charger l'extension non empaquetée**
4. Sélectionne le dossier `chrome-extension`

## ✨ Fonctionnement

L'extension affiche automatiquement ton animation de pédalo dans un cercle avec effet mangrove lors du chargement de chaque page.

- **Apparition** : Dès que tu navigues vers une nouvelle page
- **Animation** : Les roues tournent et le pédalo bouge de façon aléatoire
- **Disparition** : Automatiquement après le chargement complet (avec fade out)
- **Effet mangrove** : Dégradé vert/sableux dans la moitié basse du cercle

## 🎨 Personnalisation

Tu peux modifier :
- `overlay.css` : Les styles, couleurs du gradient mangrove
- `content.js` : Le comportement, timing et animations
- `manifest.json` : Les permissions et configurations

## 📝 Notes

- L'overlay ne s'affiche pas sur les pages d'extension Chrome
- L'animation s'affiche aussi au moment de quitter une page (beforeunload)
- Tous les SVG sont inclus dans l'extension
- Design circulaire avec effet d'eau mangrove en bas

Profite de ton loader avec l'ambiance mangrove ! 🌿🚴‍♂️
