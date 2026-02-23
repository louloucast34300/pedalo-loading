# Extension Chrome - Pedalo Loading

## 📦 Installation

1. Ouvre Chrome et va sur `chrome://extensions/`
2. Active le **Mode développeur** (toggle en haut à droite)
3. Clique sur **Charger l'extension non empaquetée**
4. Sélectionne le dossier `chrome-extension`

## ✨ Fonctionnement

L'extension affiche automatiquement ton animation de pédalo au centre de chaque page web lors du chargement.

- **Apparition** : Dès que tu navigues vers une nouvelle page
- **Disparition** : Automatiquement après le chargement complet (avec fade out)
- **Responsive** : S'adapte à toutes les tailles d'écran

## 🎨 Personnalisation

Tu peux modifier :
- `overlay.css` : Les styles et couleurs
- `content.js` : Le comportement et le timing
- `manifest.json` : Les permissions et configurations

## 📝 Notes

- L'overlay ne s'affiche pas sur les pages d'extension Chrome
- Toutes les images sont incluses dans l'extension
- L'animation utilise le même code que ton projet original

## 🔧 Icônes

Pour le moment, l'extension n'a pas d'icônes personnalisées. Tu peux en ajouter en :
1. Créant des images `icon16.png`, `icon48.png`, `icon128.png`
2. Les plaçant dans le dossier `chrome-extension`
