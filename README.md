# 🏠 Application Immobilière - ImmoLoc

Une application web moderne de location immobilière développée avec React et Node.js, permettant aux utilisateurs de rechercher, publier et gérer des propriétés immobilières.

## 📋 Table des matières

- [Fonctionnalités](#fonctionnalités)
- [Technologies utilisées](#technologies-utilisées)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Configuration](#configuration)
- [Démarrage](#démarrage)
- [Structure du projet](#structure-du-projet)
- [API Endpoints](#api-endpoints)
- [Contribuer](#contribuer)

## ✨ Fonctionnalités

### Pour les utilisateurs (Voyageurs)
- 🔍 Recherche avancée de propriétés avec filtres multiples
- 📍 Filtrage par localisation, prix, type de bien, équipements
- 📅 Système de réservation en ligne
- 💬 Messagerie intégrée pour contacter les propriétaires
- ⭐ Système d'avis et de notes
- 👤 Gestion du profil utilisateur

### Pour les propriétaires (Hôtes)
- ➕ Publication de propriétés avec photos
- 📊 Tableau de bord pour gérer les propriétés
- 💰 Suivi des réservations et revenus
- 📨 Communication avec les locataires

### Pour les administrateurs
- 👥 Gestion des utilisateurs
- 🏢 Gestion de toutes les propriétés
- 📈 Statistiques et analytics
- 🔧 Configuration de la plateforme

## 🛠 Technologies utilisées

### Frontend
- **React 19** - Bibliothèque UI
- **React Router DOM** - Navigation
- **Axios** - Requêtes HTTP
- **Socket.io Client** - Communication temps réel
- **React Icons** - Icônes
- **React Toastify** - Notifications

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **MongoDB** - Base de données NoSQL
- **Mongoose** - ODM pour MongoDB
- **Socket.io** - WebSocket pour temps réel
- **JWT** - Authentification
- **Bcrypt** - Hachage des mots de passe
- **Cloudinary** - Stockage d'images
- **Nodemailer** - Envoi d'emails

## 📦 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** (version 16 ou supérieure)
- **npm** ou **yarn**
- **MongoDB** (local ou Atlas)
- **Git**

## 🚀 Installation

### 1. Cloner le projet

```bash
git clone https://github.com/votre-username/immobilier-app.git
cd immobilier-app
```

### 2. Installer les dépendances du serveur

```bash
cd server
npm install
```

### 3. Installer les dépendances du client

```bash
cd ../client
npm install
```

## ⚙️ Configuration

### Configuration du serveur

1. Créez un fichier `.env` dans le dossier `server/` :

```bash
cd server
touch .env
```

2. Ajoutez les variables d'environnement suivantes :

```env
# Configuration du serveur
PORT=5000
NODE_ENV=development

# Base de données MongoDB
MONGODB_URI=mongodb://localhost:27017/immobilier-app
# OU pour MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/immobilier-app

# JWT Secret (IMPORTANT: Changez cette valeur en production)
JWT_SECRET=votre_secret_jwt_super_securise_changez_moi
JWT_EXPIRE=30d

# URL du client
CLIENT_URL=http://localhost:3000

# Configuration Cloudinary (pour le stockage des images)
# Créez un compte sur https://cloudinary.com
CLOUDINARY_CLOUD_NAME=votre_cloud_name
CLOUDINARY_API_KEY=votre_api_key
CLOUDINARY_API_SECRET=votre_api_secret

# Configuration Email (Nodemailer avec Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=votre_email@gmail.com
EMAIL_PASSWORD=votre_mot_de_passe_application
EMAIL_FROM=noreply@immobilier-app.com
```

### Configuration du client

1. Créez un fichier `.env` dans le dossier `client/` :

```bash
cd ../client
touch .env
```

2. Ajoutez les variables d'environnement suivantes :

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
REACT_APP_NAME=ImmoLoc
```

### Configuration MongoDB

#### Option 1 : MongoDB Local

1. Installez MongoDB sur votre machine
2. Démarrez MongoDB :

```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

#### Option 2 : MongoDB Atlas (Cloud)

1. Créez un compte sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Créez un nouveau cluster
3. Configurez l'accès réseau (IP Whitelist)
4. Créez un utilisateur de base de données
5. Copiez la chaîne de connexion dans votre fichier `.env`

### Configuration Cloudinary (pour les images)

1. Créez un compte sur [Cloudinary](https://cloudinary.com/)
2. Récupérez vos identifiants dans le Dashboard
3. Ajoutez-les dans votre fichier `.env`

## 🎯 Démarrage

### Démarrer le serveur backend

```bash
cd server
npm run dev
```

Le serveur démarre sur `http://localhost:5000`

### Démarrer le client React

Dans un nouveau terminal :

```bash
cd client
npm start
```

L'application s'ouvre sur `http://localhost:3000`

### Démarrer les deux simultanément

Vous pouvez aussi installer `concurrently` à la racine du projet :

```bash
# À la racine du projet
npm install concurrently --save-dev
```

Ajoutez dans `package.json` à la racine :

```json
{
  "scripts": {
    "dev": "concurrently \"npm run server\" \"npm run client\"",
    "server": "cd server && npm run dev",
    "client": "cd client && npm start"
  }
}
```

Puis lancez :

```bash
npm run dev
```

## 📁 Structure du projet

```
immobilier-app/
├── client/                     # Application React (Frontend)
│   ├── public/
│   └── src/
│       ├── components/         # Composants réutilisables
│       │   ├── auth/          # Composants d'authentification
│       │   ├── chat/          # Composants de messagerie
│       │   ├── common/        # Composants communs
│       │   ├── filters/       # Composants de filtrage
│       │   └── property/      # Composants de propriétés
│       ├── context/           # Contextes React
│       ├── hooks/             # Custom hooks
│       ├── pages/             # Pages de l'application
│       │   └── admin/        # Pages d'administration
│       ├── services/          # Services API
│       ├── styles/            # Styles globaux
│       └── utils/             # Utilitaires
│
├── server/                    # API Node.js (Backend)
│   └── src/
│       ├── config/           # Configuration
│       ├── controllers/      # Contrôleurs
│       ├── middleware/       # Middlewares
│       ├── models/          # Modèles MongoDB
│       ├── routes/          # Routes API
│       ├── services/        # Services
│       ├── socket/          # Handlers Socket.io
│       └── utils/           # Utilitaires
│
└── README.md
```

## 🔌 API Endpoints

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/me` - Profil utilisateur
- `PUT /api/auth/update-profile` - Mise à jour du profil

### Propriétés
- `GET /api/properties` - Liste des propriétés (avec filtres)
- `GET /api/properties/:id` - Détails d'une propriété
- `POST /api/properties` - Créer une propriété (hôte)
- `PUT /api/properties/:id` - Modifier une propriété
- `DELETE /api/properties/:id` - Supprimer une propriété

### Réservations
- `GET /api/bookings` - Mes réservations
- `POST /api/bookings` - Créer une réservation
- `PUT /api/bookings/:id` - Modifier une réservation
- `DELETE /api/bookings/:id` - Annuler une réservation

### Messagerie
- `GET /api/chat/conversations` - Liste des conversations
- `GET /api/chat/messages/:conversationId` - Messages d'une conversation
- `POST /api/chat/messages` - Envoyer un message
- `POST /api/chat/conversations` - Créer une conversation

### Administration
- `GET /api/admin/users` - Liste des utilisateurs
- `GET /api/admin/properties` - Toutes les propriétés
- `GET /api/admin/stats` - Statistiques
- `PUT /api/admin/users/:id` - Modifier un utilisateur
- `DELETE /api/admin/users/:id` - Supprimer un utilisateur

## 🎨 Rôles utilisateurs

L'application supporte 3 rôles :

1. **voyageur** - Peut rechercher et réserver des propriétés
2. **hote** - Peut publier et gérer des propriétés + fonctionnalités voyageur
3. **superadmin** - Accès complet à l'administration

## 🔐 Sécurité

- Authentification JWT
- Mots de passe hashés avec bcrypt
- Protection CORS
- Validation des données entrantes
- Protection contre les injections
- Gestion des sessions

## 🧪 Tests

```bash
# Tests du serveur
cd server
npm test

# Tests du client
cd client
npm test
```

## 📱 Responsive Design

L'application est entièrement responsive et optimisée pour :
- 📱 Mobile (320px - 768px)
- 💻 Tablette (768px - 1024px)
- 🖥 Desktop (1024px+)

## 🚧 Prochaines fonctionnalités

- [ ] Système de paiement intégré (Stripe)
- [ ] Notifications push
- [ ] Calendrier de disponibilité avancé
- [ ] Système de parrainage
- [ ] Application mobile (React Native)
- [ ] Système de recommandations IA

## 🐛 Résolution des problèmes

### Erreur de connexion MongoDB

```bash
# Vérifiez que MongoDB est démarré
mongod --version

# Ou vérifiez votre chaîne de connexion Atlas
```

### Port déjà utilisé

```bash
# Trouvez et tuez le processus sur le port 5000
lsof -ti:5000 | xargs kill -9

# Ou changez le port dans le fichier .env
```

### Erreur CORS

Vérifiez que `CLIENT_URL` dans le `.env` du serveur correspond à l'URL du client.

## 🤝 Contribuer

Les contributions sont les bienvenues ! Pour contribuer :

1. Forkez le projet
2. Créez une branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Poussez vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

**Votre Nom**
- Email: votre.email@example.com
- GitHub: [@votre-username](https://github.com/votre-username)

## 🙏 Remerciements

- React Documentation
- Express.js
- MongoDB
- Cloudinary
- React Icons
- Tous les contributeurs open source

---

⭐ N'oubliez pas de mettre une étoile si ce projet vous a aidé !


