# GuineeNew - Application mobile d'actualites

## 1. Presentation du projet

**GuineeNew** est une application mobile developpee avec **Expo** et **React Native**. Elle permet aux utilisateurs de consulter des actualites guineennes, africaines et internationales depuis une interface simple, moderne et adaptee au mobile.

Le projet a ete concu comme une application de flux d'actualites complete. Il integre les principales fonctionnalites attendues dans une application professionnelle : affichage des articles, recherche, categories, favoris, page de detail, mode sombre et gestion des donnees.

L'application fonctionne actuellement avec un fichier JSON local contenant des articles d'exemple. Cependant, son architecture a ete preparee pour pouvoir etre connectee plus tard a une vraie API d'actualites comme **NewsAPI** ou **GNews**.

## 2. Objectif du projet

L'objectif principal du projet est de creer une application mobile capable de centraliser et presenter des informations sous forme d'articles.

Les objectifs fonctionnels sont les suivants :

- afficher une liste d'actualites recentes ;
- permettre la recherche d'articles ;
- filtrer les actualites par categorie ;
- consulter le detail complet d'un article ;
- ajouter ou retirer des articles des favoris ;
- conserver les favoris meme apres fermeture de l'application ;
- proposer une interface claire et sombre ;
- preparer le projet pour une future connexion a une API reelle.

Ce projet permet aussi de mettre en pratique plusieurs notions importantes du developpement mobile moderne : composants reutilisables, navigation, gestion d'etat, persistance locale, services de donnees et organisation modulaire du code.

## 3. Technologies utilisees

Le projet utilise les technologies suivantes :

| Technologie | Role dans le projet |
| --- | --- |
| Expo | Environnement de developpement React Native |
| React Native | Creation de l'interface mobile |
| React Navigation | Navigation entre les differents ecrans |
| Zustand | Gestion globale de l'etat de l'application |
| AsyncStorage | Sauvegarde locale des favoris et du theme |
| Axios | Preparation des appels vers des API externes |
| expo-image | Affichage optimise des images |
| JavaScript | Langage principal du projet |

## 4. Fonctionnalites principales

### 4.1 Fil d'actualites

L'ecran d'accueil affiche les articles sous forme de cartes. Chaque carte contient :

- une image ;
- un titre ;
- une description ;
- la source ;
- l'auteur ;
- la date de publication ;
- un bouton pour ajouter l'article aux favoris.

Le premier article de la liste est mis en avant dans une section **A la une**.

### 4.2 Recherche d'articles

L'application possede une barre de recherche permettant de filtrer les articles selon les mots saisis par l'utilisateur.

La recherche utilise un systeme de delai appele **debounce**. Cela evite de relancer le filtrage a chaque frappe immediate et rend l'application plus fluide.

### 4.3 Categories

Les articles peuvent etre filtres par categorie. Les categories disponibles sont :

- Toutes ;
- Guinee ;
- Afrique ;
- Monde ;
- Politique ;
- Economie ;
- Sport ;
- Technologie ;
- Sante.

Un ecran dedie permet aussi de consulter les categories et de selectionner directement une rubrique.

### 4.4 Page de detail

Lorsqu'un utilisateur selectionne un article, il accede a une page de detail contenant :

- l'image principale ;
- la categorie ;
- la date ;
- le titre ;
- la description ;
- la source ;
- l'auteur ;
- le contenu complet ;
- les actions pour ajouter aux favoris ou partager l'article ;
- un lien vers la source originale si l'URL existe.

### 4.5 Favoris persistants

L'utilisateur peut enregistrer ses articles preferes dans une liste de favoris.

Les favoris sont stockes localement avec **AsyncStorage**, ce qui signifie qu'ils restent disponibles meme apres la fermeture puis la reouverture de l'application.

### 4.6 Mode clair et mode sombre

L'application propose un theme clair et un theme sombre. Le choix du theme est egalement sauvegarde localement.

Cette fonctionnalite ameliore le confort d'utilisation et montre que le projet prend en compte l'experience utilisateur.

### 4.7 Actualisation et pagination

L'ecran d'accueil integre :

- le **pull to refresh** pour recharger les articles ;
- une pagination locale ;
- un chargement progressif lorsque l'utilisateur arrive en bas de la liste.

Ces elements rendent l'application plus proche d'une application mobile professionnelle.

## 5. Architecture du projet

Le projet est organise de maniere modulaire dans le dossier `src/`.

```txt
src/
|-- components/
|   |-- ArticleModal.js
|   |-- BreakingTicker.js
|   |-- CategoryChip.js
|   |-- CategoryTabs.js
|   |-- EmptyState.js
|   |-- ErrorState.js
|   |-- Loader.js
|   |-- NewsCard.js
|   |-- SearchBar.js
|   |-- TopStory.js
|
|-- context/
|   |-- ThemeContext.js
|
|-- data/
|   |-- news.json
|
|-- navigation/
|   |-- AppNavigator.js
|   |-- BottomTabs.js
|
|-- screens/
|   |-- CategoriesScreen.js
|   |-- DetailsScreen.js
|   |-- FavoritesScreen.js
|   |-- HomeScreen.js
|   |-- SettingsScreen.js
|
|-- services/
|   |-- api.js
|   |-- newsService.js
|
|-- store/
|   |-- useNewsStore.js
|
|-- utils/
    |-- constants.js
    |-- formatDate.js
```

Cette organisation separe clairement les responsabilites :

- les composants gerent l'affichage reutilisable ;
- les ecrans representent les pages de l'application ;
- les services gerent l'acces aux donnees ;
- le store centralise l'etat global ;
- le contexte gere le theme ;
- les utilitaires regroupent les constantes et fonctions communes.

## 6. Explication des fichiers importants

### `App.js`

Ce fichier est le point d'entree principal de l'application. Il place l'application dans le `ThemeProvider`, configure le theme de navigation et affiche le navigateur principal.

### `src/navigation/AppNavigator.js`

Ce fichier configure la navigation globale avec une pile de navigation. Il contient :

- l'ecran principal avec les onglets ;
- l'ecran de detail d'un article.

### `src/navigation/BottomTabs.js`

Ce fichier configure la navigation par onglets. Les onglets disponibles sont :

- Accueil ;
- Categories ;
- Favoris ;
- Reglages.

### `src/screens/HomeScreen.js`

Cet ecran est le coeur de l'application. Il affiche le fil d'actualites, la barre de recherche, les categories, l'article a la une et la liste des derniers articles.

Il gere aussi :

- le chargement initial ;
- le rechargement des donnees ;
- la pagination ;
- les erreurs ;
- l'ouverture d'un article ;
- l'ajout aux favoris.

### `src/screens/DetailsScreen.js`

Cet ecran affiche toutes les informations d'un article. Il permet aussi de partager l'article, de l'ajouter aux favoris et d'ouvrir la source originale.

### `src/screens/FavoritesScreen.js`

Cet ecran affiche tous les articles sauvegardes par l'utilisateur. Si aucun favori n'existe, un message vide est affiche.

### `src/screens/CategoriesScreen.js`

Cet ecran liste toutes les categories disponibles. Lorsqu'une categorie est selectionnee, l'utilisateur est redirige vers l'accueil avec le filtre applique.

### `src/screens/SettingsScreen.js`

Cet ecran contient les parametres de l'application. Il permet notamment d'activer ou desactiver le mode sombre. Il affiche aussi quelques statistiques comme le nombre d'articles charges et le nombre de favoris.

### `src/store/useNewsStore.js`

Ce fichier gere l'etat global avec Zustand. Il contient :

- la liste des articles ;
- les favoris ;
- l'etat de chargement ;
- les erreurs ;
- la categorie selectionnee ;
- la recherche ;
- la pagination ;
- le theme.

Il utilise aussi `persist` avec AsyncStorage afin de conserver les favoris et le theme.

### `src/services/api.js`

Ce fichier isole la logique d'acces aux donnees. Il permet actuellement de charger les articles depuis le fichier local `news.json`.

Il contient aussi une preparation pour utiliser :

- NewsAPI ;
- GNews.

Cela permet de faire evoluer facilement l'application sans modifier directement les ecrans.

### `src/data/news.json`

Ce fichier contient les articles d'exemple utilises par l'application en mode local. Chaque article possede un identifiant, un titre, une description, un contenu, une image, une categorie, un auteur, une source et une date.

## 7. Gestion des donnees

L'application utilise actuellement une source locale de donnees. Le fichier `api.js` contient une constante `API_MODE`.

Par defaut :

```js
const API_MODE = API_MODES.LOCAL;
```

Cela signifie que l'application charge les articles depuis `src/data/news.json`.

Pour passer a une API reelle, il faudra modifier le mode :

```js
const API_MODE = API_MODES.NEWS_API;
```

ou :

```js
const API_MODE = API_MODES.GNEWS;
```

Il faudra ensuite renseigner une vraie cle API dans les constantes prevues pour cela.

## 8. Installation et lancement

### 8.1 Installer les dependances

Depuis le dossier du projet :

```bash
cd mobile-app
npm install
```

### 8.2 Lancer l'application

```bash
npm start
```

### 8.3 Lancer en mode web

```bash
npm run start:web
```

### 8.4 Lancer sur Android

```bash
npm run android
```

### 8.5 Lancer sur iOS

```bash
npm run ios
```

## 9. Scripts disponibles

Le fichier `package.json` contient plusieurs scripts utiles :

| Script | Description |
| --- | --- |
| `npm start` | Lance le serveur Expo |
| `npm run start:web` | Lance l'application en mode web |
| `npm run start:lan` | Lance Expo en mode reseau local |
| `npm run start:tunnel` | Lance Expo avec tunnel |
| `npm run android` | Lance l'application pour Android |
| `npm run ios` | Lance l'application pour iOS |
| `npm run export:web` | Genere une version web statique |
| `npm run deploy:cloudflare` | Deploie le dossier `dist` sur Cloudflare Pages |

## 10. Points forts du projet

Le projet presente plusieurs points forts :

- architecture claire et modulaire ;
- separation entre interface, navigation, et donnees ;
- composants reutilisables ;
- gestion globale de l'etat avec Zustand ;
- persistance locale avec AsyncStorage ;
- interface responsive et adaptee au mobile ;
- mode sombre integre ;
- preparation pour connexion a une API reelle ;
- code lisible et facile a maintenir ;
- fonctionnalites proches d'une application mobile professionnelle.

## 11. Limites actuelles

Le projet fonctionne correctement comme application mobile de demonstration, mais certaines limites existent :

- les donnees sont encore locales ;
- les cles API ne sont pas encore configurees ;
- il n'existe pas encore de backend propre au projet ;
- il n'y a pas de systeme d'authentification ;
- les favoris sont locaux et non lies a un compte utilisateur ;
- aucun test automatise n'est encore ajoute ;
- les notifications push ne sont pas encore implementees.

## 12. Ameliorations possibles

Pour faire evoluer le projet, les ameliorations suivantes peuvent etre ajoutees :

- connecter l'application a une vraie API d'actualites ;
- creer un backend avec Node.js, Express et MongoDB ;
- ajouter une authentification utilisateur ;
- sauvegarder les favoris dans une base de donnees ;
- ajouter des notifications push avec Expo ;
- ajouter des icones dans la navigation ;
- ajouter des tests unitaires et des tests d'integration ;
- ajouter un systeme de cache avec expiration ;
- ajouter une gestion des sources d'information ;
- ameliorer le partage social des articles.

## 13. Exemple d'explication orale pour la presentation

Voici une explication simple que l'on peut utiliser devant un professeur :

> Mon projet s'appelle GuineeNew. C'est une application mobile d'actualites developpee avec Expo et React Native. Elle permet de consulter des articles classes par categories, de rechercher des informations, de lire le detail d'un article et d'ajouter des articles aux favoris.
>
> J'ai organise le projet de maniere modulaire. Les composants reutilisables sont dans le dossier `components`, les pages sont dans `screens`, la navigation est dans `navigation`, la gestion des donnees est dans `services`, et l'etat global est gere avec Zustand dans le dossier `store`.
>
> Pour le moment, les donnees viennent d'un fichier JSON local, mais j'ai prepare un service API qui permettra de connecter facilement l'application a NewsAPI ou GNews. Les favoris et le theme sont sauvegardes localement avec AsyncStorage, donc ils restent disponibles meme apres fermeture de l'application.
>
> Le projet montre donc plusieurs competences importantes : la creation d'interfaces mobiles, la navigation entre ecrans, la gestion d'etat, la sauvegarde locale, le filtrage des donnees et la preparation d'une architecture evolutive.

## 14. Conclusion

GuineeNew est une application mobile complete et bien structuree pour consulter des actualites. Elle montre une bonne maitrise des bases du developpement mobile avec React Native et Expo.

Le projet est fonctionnel avec des donnees locales, tout en etant prepare pour une evolution vers une application plus professionnelle connectee a une vraie API et a un backend. Il constitue donc une base solide pour presenter un travail academique et pour continuer vers une version plus avancee.
