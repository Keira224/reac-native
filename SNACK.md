# Version compatible Expo Snack

Le projet local utilise Expo SDK 54. Le fichier `package.snack.json` reprend les dependances directes du projet pour faciliter un import manuel dans Expo Snack.

## Etapes

1. Ouvrir https://snack.expo.dev/
2. Creer un nouveau Snack
3. Remplacer les dependances du Snack par celles de `package.snack.json`.
4. Reproduire l'arborescence de `App.js` et du dossier `src/` dans Snack.
5. Copier les ressources du dossier `assets/` si Snack les demande.
6. Relancer le Snack.

## Important

Ne remplacez pas le `package.json` local par `package.snack.json`. Ce fichier sert uniquement de reference pour Snack.
