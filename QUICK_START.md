# 🚀 Guide de Démarrage Rapide - ImmoLoc

## Installation Express (5 minutes)

### 1️⃣ Cloner et installer

```bash
# Cloner le projet
git clone https://github.com/votre-username/immobilier-app.git
cd immobilier-app

# Installer toutes les dépendances
npm run install-all
```

### 2️⃣ Configuration minimale

**Créer le fichier `.env` dans le dossier `server/` :**

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/immobilier-app
JWT_SECRET=mon_secret_super_securise_123456
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:3000
```

**Créer le fichier `.env` dans le dossier `client/` :**

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

### 3️⃣ Démarrer MongoDB

```bash
# macOS (avec Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

**OU** utiliser MongoDB Atlas (cloud - gratuit) :
1. Créez un compte sur https://www.mongodb.com/cloud/atlas
2. Créez un cluster gratuit
3. Copiez la chaîne de connexion dans `MONGODB_URI`

### 4️⃣ Lancer l'application

**Option A - Tout en une commande :**
```bash
npm run dev
```

**Option B - Séparer serveur et client :**

Terminal 1 (Serveur) :
```bash
npm run server
```

Terminal 2 (Client) :
```bash
npm run client
```

### 5️⃣ Accéder à l'application

- **Frontend:** http://localhost:3000
- **API:** http://localhost:5000
- **API Docs:** http://localhost:5000/api

---

## 🎯 Premiers pas

### Créer un compte

1. Allez sur http://localhost:3000
2. Cliquez sur "Inscription"
3. Remplissez le formulaire
4. Vous êtes automatiquement connecté !

### Devenir propriétaire (hôte)

Pour publier des propriétés, vous devez être "hôte" :

**Option 1 - Via MongoDB Compass :**
1. Ouvrez MongoDB Compass
2. Connectez-vous à `mongodb://localhost:27017`
3. Base de données : `immobilier-app`
4. Collection : `users`
5. Trouvez votre utilisateur et changez `role: "voyageur"` en `role: "hote"`

**Option 2 - Via MongoDB Shell :**
```bash
mongosh
use immobilier-app
db.users.updateOne(
  { email: "votre@email.com" },
  { $set: { role: "hote" } }
)
```

### Devenir administrateur

```bash
mongosh
use immobilier-app
db.users.updateOne(
  { email: "votre@email.com" },
  { $set: { role: "superadmin" } }
)
```

---

## 🔧 Dépannage Rapide

### Le serveur ne démarre pas

**Erreur MongoDB :**
```bash
# Vérifiez que MongoDB tourne
mongod --version

# Redémarrez MongoDB
brew services restart mongodb-community  # macOS
```

**Port 5000 déjà utilisé :**
```bash
# Trouvez le processus
lsof -ti:5000

# Tuez-le
lsof -ti:5000 | xargs kill -9

# Ou changez le port dans .env
PORT=5001
```

### Le client ne démarre pas

**Port 3000 déjà utilisé :**
- Tapez `y` quand on vous demande d'utiliser un autre port
- OU tuez le processus : `lsof -ti:3000 | xargs kill -9`

### Erreur CORS

Vérifiez que dans `server/.env` :
```env
CLIENT_URL=http://localhost:3000
```

### Les images ne s'uploadent pas

Pour le moment, l'upload d'images nécessite Cloudinary :
1. Créez un compte sur https://cloudinary.com (gratuit)
2. Ajoutez vos identifiants dans `server/.env` :
```env
CLOUDINARY_CLOUD_NAME=votre_cloud_name
CLOUDINARY_API_KEY=votre_api_key
CLOUDINARY_API_SECRET=votre_api_secret
```

---

## 📚 Commandes Utiles

```bash
# Tout installer
npm run install-all

# Développement (serveur + client)
npm run dev

# Serveur seul
npm run server

# Client seul
npm run client

# Build de production
npm run build

# Démarrer en production
npm start
```

---

## 🎨 Fonctionnalités Disponibles

### ✅ Implémenté
- ✅ Authentification (inscription, connexion, profil)
- ✅ Recherche de propriétés avec filtres
- ✅ Affichage des propriétés
- ✅ Publication de propriétés (hôtes)
- ✅ Interface utilisateur complète
- ✅ Navigation responsive
- ✅ Chat temps réel (Socket.io)

### 🚧 À Connecter au Backend
- 🔌 Système de réservation
- 🔌 Upload d'images
- 🔌 Paiements
- 🔌 Avis et notes
- 🔌 Dashboard admin

---

## 📞 Besoin d'aide ?

- 📖 Consultez le [README complet](./README.md)
- 🐛 Signalez un bug : [GitHub Issues](https://github.com/votre-username/immobilier-app/issues)
- 💬 Questions : [Discussions](https://github.com/votre-username/immobilier-app/discussions)

---

## 🎓 Prochaines Étapes

1. **Explorez l'interface** - Testez toutes les pages
2. **Publiez une propriété** - Devenez hôte et créez une annonce
3. **Personnalisez** - Changez les couleurs, le logo, etc.
4. **Connectez le backend** - Remplacez les données mockées par des vrais appels API
5. **Déployez** - Mettez en production !

Bon développement ! 🚀


