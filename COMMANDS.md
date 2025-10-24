# 📟 Commandes Utiles - ImmoLoc

## 🚀 Installation & Démarrage

### Installation Initiale

```bash
# Cloner le projet
git clone https://github.com/votre-username/immobilier-app.git
cd immobilier-app

# Installer toutes les dépendances (client + serveur)
npm run install-all

# OU installer séparément
cd server && npm install
cd ../client && npm install
```

### Démarrage Rapide

```bash
# Démarrer serveur ET client en même temps (Recommandé)
npm run dev

# Serveur uniquement (port 5000)
npm run server

# Client uniquement (port 3000)
npm run client

# Production
npm start
```

---

## 💾 MongoDB

### Démarrage/Arrêt

```bash
# macOS (Homebrew)
brew services start mongodb-community
brew services stop mongodb-community
brew services restart mongodb-community

# Linux (systemd)
sudo systemctl start mongod
sudo systemctl stop mongod
sudo systemctl restart mongod

# Windows
net start MongoDB
net stop MongoDB

# Vérifier le statut
brew services list  # macOS
sudo systemctl status mongod  # Linux
```

### MongoDB Shell

```bash
# Se connecter à MongoDB
mongosh

# Utiliser la base de données
use immobilier-app

# Lister les collections
show collections

# Voir tous les utilisateurs
db.users.find().pretty()

# Compter les propriétés
db.properties.countDocuments()

# Supprimer toutes les données
db.users.deleteMany({})
db.properties.deleteMany({})
db.bookings.deleteMany({})

# Quitter
exit
```

### Initialiser avec des Données de Test

```bash
# Aller dans le dossier serveur
cd server

# Exécuter le script de seed
npm run seed

# Retour à la racine
cd ..
```

---

## 📦 Gestion des Packages

### Installation de nouveaux packages

```bash
# Backend
cd server
npm install nom-du-package
npm install --save-dev nom-du-package  # Dev dependency

# Frontend
cd client
npm install nom-du-package
```

### Mise à jour des packages

```bash
# Vérifier les mises à jour disponibles
npm outdated

# Mettre à jour un package spécifique
npm update nom-du-package

# Mettre à jour tous les packages
npm update

# Mettre à jour npm lui-même
npm install -g npm@latest
```

### Nettoyage

```bash
# Supprimer node_modules et réinstaller
rm -rf node_modules package-lock.json
npm install

# Nettoyer le cache npm
npm cache clean --force
```

---

## 🔧 Git

### Commits

```bash
# Voir le statut
git status

# Ajouter des fichiers
git add .
git add fichier.js

# Commit
git commit -m "Description du changement"

# Push
git push origin main

# Pull (récupérer les derniers changements)
git pull origin main
```

### Branches

```bash
# Créer une nouvelle branche
git checkout -b feature/nom-feature

# Changer de branche
git checkout main

# Lister les branches
git branch

# Fusionner une branche
git checkout main
git merge feature/nom-feature

# Supprimer une branche
git branch -d feature/nom-feature
```

### Annuler des Changements

```bash
# Annuler les modifications d'un fichier
git checkout -- fichier.js

# Annuler le dernier commit (garder les changements)
git reset --soft HEAD~1

# Voir l'historique
git log --oneline
```

---

## 🐛 Debugging & Tests

### Logs du Serveur

```bash
# Démarrer avec logs détaillés
DEBUG=* npm run dev

# Avec nodemon pour auto-reload
npm run dev
```

### Tests

```bash
# Tester le backend
cd server
npm test

# Tester le frontend
cd client
npm test

# Tests avec coverage
npm test -- --coverage
```

### Vérifier les Ports

```bash
# Voir ce qui tourne sur le port 5000
lsof -i :5000

# Voir ce qui tourne sur le port 3000
lsof -i :3000

# Tuer un processus sur un port
lsof -ti:5000 | xargs kill -9
```

---

## 🏗 Build & Production

### Build du Frontend

```bash
cd client
npm run build

# Le build est créé dans client/build/
```

### Servir le Build en Production

```bash
# Depuis la racine
npm start

# OU depuis server/
cd server
NODE_ENV=production npm start
```

---

## 🔍 Utilitaires

### Trouver et Remplacer dans les Fichiers

```bash
# Trouver un texte dans tous les fichiers
grep -r "texte à chercher" .

# Exclure node_modules
grep -r "texte à chercher" . --exclude-dir=node_modules

# Compter les lignes de code
find . -name '*.js' -not -path './node_modules/*' | xargs wc -l
```

### Taille du Projet

```bash
# Taille totale
du -sh .

# Taille avec node_modules
du -sh . node_modules

# Taille sans node_modules
du -sh --exclude=node_modules .
```

### Vérifier les Variables d'Environnement

```bash
# Serveur
cd server
node -e "require('dotenv').config(); console.log(process.env)"

# Client
cd client
node -e "require('dotenv').config(); console.log(process.env)"
```

---

## 📊 Monitoring & Performance

### Analyser les Bundles (Frontend)

```bash
cd client
npm run build
npx source-map-explorer 'build/static/js/*.js'
```

### Vérifier la Mémoire Utilisée

```bash
# Processus Node.js
ps aux | grep node

# Avec top (appuyez 'q' pour quitter)
top
```

---

## 🌐 API Testing

### Avec cURL

```bash
# Test de connexion
curl http://localhost:5000

# Login (POST)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@immoloc.com","motDePasse":"password123"}'

# Get avec token
curl http://localhost:5000/api/properties \
  -H "Authorization: Bearer VOTRE_TOKEN"
```

### Avec HTTPie (plus lisible)

```bash
# Installer httpie
brew install httpie  # macOS
pip install httpie   # Python

# Exemples
http GET http://localhost:5000
http POST http://localhost:5000/api/auth/login email=admin@immoloc.com motDePasse=password123
```

---

## 🎨 Formatage & Linting

### ESLint (si configuré)

```bash
# Vérifier le code
npm run lint

# Corriger automatiquement
npm run lint -- --fix
```

### Prettier (si configuré)

```bash
# Formater tout le code
npx prettier --write "src/**/*.{js,jsx,json,css}"
```

---

## 📱 React Native (pour version mobile future)

```bash
# Initialiser React Native
npx react-native init ImmoLocMobile

# Démarrer sur iOS
npx react-native run-ios

# Démarrer sur Android
npx react-native run-android
```

---

## 🚨 Urgences

### Le serveur ne démarre pas

```bash
# 1. Vérifier MongoDB
brew services list
mongosh  # Doit se connecter

# 2. Vérifier le .env
cat server/.env

# 3. Réinstaller les dépendances
cd server
rm -rf node_modules package-lock.json
npm install
```

### Le client ne démarre pas

```bash
cd client
rm -rf node_modules package-lock.json
npm install
npm start
```

### Tout réinitialiser

```bash
# Arrêter tous les processus Node
killall node

# Supprimer tous les node_modules
find . -name "node_modules" -type d -prune -exec rm -rf '{}' +

# Réinstaller
npm run install-all

# Redémarrer MongoDB
brew services restart mongodb-community

# Relancer l'app
npm run dev
```

---

## 📚 Ressources

### Documentation

- [Node.js](https://nodejs.org/docs/)
- [Express](https://expressjs.com/)
- [React](https://react.dev/)
- [MongoDB](https://docs.mongodb.com/)
- [Socket.io](https://socket.io/docs/)

### Outils Recommandés

- **MongoDB Compass** - Interface graphique MongoDB
- **Postman** - Tester les API
- **VS Code** - Éditeur de code
- **React Developer Tools** - Extension navigateur
- **Redux DevTools** - Si Redux utilisé

---

## 💡 Astuces

### Raccourcis npm

Ajoutez dans votre `.bashrc` ou `.zshrc` :

```bash
alias nr="npm run"
alias nrd="npm run dev"
alias nrs="npm run server"
alias nrc="npm run client"
alias ni="npm install"
alias nid="npm install --save-dev"
```

Puis utilisez :
```bash
nrd  # au lieu de npm run dev
ni express  # au lieu de npm install express
```

### Surveiller les Changements de Fichiers

```bash
# Backend avec nodemon (déjà inclus)
npm run dev

# Frontend
cd client
npm start  # Hot reload automatique
```

---

**🎯 Commandes les plus utilisées au quotidien :**

```bash
npm run dev          # Lancer l'application
cd server && npm run seed  # Réinitialiser les données
git add . && git commit -m "message" && git push  # Sauvegarder
```

---

**📞 Besoin d'aide ?** Consultez [README.md](./README.md) ou [QUICK_START.md](./QUICK_START.md)


