<<<<<<< HEAD
# Blog Backend API

Une API backend développée en Node.js (Express) avec SQLite pour la gestion d'un blog simple.

## Prérequis
- [Node.js](https://nodejs.org/) (version 14 ou supérieure recommandée)
- npm (installé avec Node.js)

## Installation

1. Cloner le dépôt et ouvrir le terminal dans le dossier du projet.
2. Installer les dépendances avec la commande :
   ```bash
   npm install
   ```

## Démarrage du serveur

Pour lancer le serveur en développement (avec rechargement automatique) :
```bash
npm run dev
```

Pour lancer le serveur en production :
```bash
npm start
```

Le serveur démarrera sur `http://localhost:3000`.

## Base de données
La base de données SQLite `database.sqlite` sera créée automatiquement à la racine du projet lors du premier démarrage du serveur. La table `articles` s'y configurera toute seule.

# Blog Backend API

Une API backend développée en Node.js (Express) avec SQLite pour la gestion d'un blog simple.

## Prérequis
- [Node.js](https://nodejs.org/) (version 14 ou supérieure recommandée)
- npm (installé avec Node.js)

## Installation

1. Cloner le dépôt et ouvrir le terminal dans le dossier du projet.
2. Installer les dépendances avec la commande :
     ```bash
     npm install
     ```

## Démarrage du serveur

Pour lancer le serveur en développement (avec rechargement automatique) :
```bash
npm run dev
```

Pour lancer le serveur en production :
```bash
npm start
```

Le serveur démarrera sur `http://localhost:3000`.

## Base de données
La base de données SQLite `database.sqlite` sera créée automatiquement à la racine du projet
et lors du premier démarrage du serveur. La table `articles` s'y configurera toute seule.

## Documentation Swagger
Une fois le serveur démarré, la documentation interactive de l'API est accessible via l'URL :
[http://localhost:3000/api-docs](http://localhost:3000/api-docs)

Vous pouvez y tester tous les endpoints directement.

## Endpoints Principaux

### Articles
- **GET /api/articles** : Récupérer tous les articles (supporte les requêtes pour filtrer,
    par exemple `?categorie=Tech&date=2026-03-18`).
- **POST /api/articles** : Créer un nouvel article.
- **GET /api/articles/{id}** : Récupérer un article spécifique via son ID.
- **PUT /api/articles/{id}** : Modifier un article existant.
- **DELETE /api/articles/{id}** : Supprimer un article par ID.
- **GET /api/articles/search?query=texte** : Rechercher des articles contenant un texte
    spécifique dans le titre ou le contenu.

## Structure du Projet
```text
.
├── app.js                    # Point d'entrée de l'application
├── package.json              # Fichier de dépendances
├── README.md                 # Documentation du projet
├── swagger.yaml              # Définition OpenAPI pour Swagger
├── controllers/
│   └── articleController.js  # Logique métier et gestion des requêtes
├── models/
│   ├── articleModel.js       # Fonctions d'interaction avec la base de données
│   └── db.js                 # Configuration et connexion SQLite
└── routes/
        └── articleRoutes.js      # Définition des routes Express
```
