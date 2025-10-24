# 🔐 Guide de Configuration des Variables d'Environnement

## 📋 Vue d'ensemble

L'application nécessite deux fichiers `.env` :
- Un pour le **serveur** (backend)
- Un pour le **client** (frontend)

---

## 🖥️ Configuration Serveur (`server/.env`)

### Configuration Minimale (Développement Local)

```env
# Port du serveur
PORT=5000

# Environnement
NODE_ENV=development

# Base de données MongoDB locale
MONGODB_URI=mongodb://localhost:27017/immobilier-app

# JWT pour l'authentification
JWT_SECRET=mon_secret_super_securise_changez_moi_en_production
JWT_EXPIRE=30d

# URL du client React
CLIENT_URL=http://localhost:3000
```

### Configuration Complète (Production Ready)

```env
# ========================================
# CONFIGURATION SERVEUR
# ========================================
PORT=5000
NODE_ENV=production

# ========================================
# BASE DE DONNÉES MONGODB
# ========================================
# Option 1 : MongoDB Local
MONGODB_URI=mongodb://localhost:27017/immobilier-app

# Option 2 : MongoDB Atlas (Cloud - Recommandé pour production)
# MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/immobilier-app?retryWrites=true&w=majority

# ========================================
# JWT (JSON Web Tokens)
# ========================================
# ⚠️ IMPORTANT : Changez cette valeur en production !
# Générez un secret fort avec : node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
JWT_SECRET=votre_secret_jwt_super_securise_aleatoire_64_caracteres_minimum
JWT_EXPIRE=30d

# ========================================
# CORS & CLIENT
# ========================================
CLIENT_URL=https://votre-domaine.com

# ========================================
# CLOUDINARY (Stockage d'images)
# ========================================
# Créez un compte gratuit sur https://cloudinary.com
CLOUDINARY_CLOUD_NAME=votre_cloud_name
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abcdefghijklmnopqrstuvwxyz123456

# ========================================
# EMAIL (Nodemailer avec Gmail)
# ========================================
# Pour Gmail, activez "Accès moins sécurisé" ou générez un "Mot de passe d'application"
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=votre.email@gmail.com
EMAIL_PASSWORD=votre_mot_de_passe_application
EMAIL_FROM=noreply@immobilier-app.com

# Autres fournisseurs d'email :
# SendGrid : EMAIL_HOST=smtp.sendgrid.net
# Mailgun : EMAIL_HOST=smtp.mailgun.org
# Outlook : EMAIL_HOST=smtp-mail.outlook.com

# ========================================
# STRIPE (Paiements en ligne - Optionnel)
# ========================================
# Créez un compte sur https://stripe.com
STRIPE_SECRET_KEY=sk_test_51xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
STRIPE_PUBLISHABLE_KEY=pk_test_51xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# ========================================
# REDIS (Cache - Optionnel)
# ========================================
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# ========================================
# AUTRES CONFIGURATIONS
# ========================================
# Limite de taille des fichiers uploadés (en MB)
MAX_FILE_SIZE=10

# Nombre max de fichiers par upload
MAX_FILES=10
```

---

## 🌐 Configuration Client (`client/.env`)

### Configuration Standard

```env
# URL de l'API backend
REACT_APP_API_URL=http://localhost:5000/api

# URL Socket.io
REACT_APP_SOCKET_URL=http://localhost:5000

# Nom de l'application
REACT_APP_NAME=ImmoLoc

# Clé API Google Maps (Optionnel)
REACT_APP_GOOGLE_MAPS_API_KEY=

# Clé publique Stripe (si paiements activés)
REACT_APP_STRIPE_PUBLIC_KEY=
```

### Configuration Production

```env
REACT_APP_API_URL=https://api.votre-domaine.com/api
REACT_APP_SOCKET_URL=https://api.votre-domaine.com
REACT_APP_NAME=ImmoLoc
REACT_APP_GOOGLE_MAPS_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
REACT_APP_STRIPE_PUBLIC_KEY=pk_live_51xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

## 🔧 Obtenir les Clés API

### MongoDB Atlas (Base de données cloud)

1. Créez un compte sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Créez un nouveau cluster (gratuit disponible)
3. Dans "Database Access", créez un utilisateur avec mot de passe
4. Dans "Network Access", ajoutez votre IP (ou 0.0.0.0/0 pour développement)
5. Cliquez sur "Connect" → "Connect your application"
6. Copiez la chaîne de connexion et remplacez `<password>` par votre mot de passe

```
mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/immobilier-app?retryWrites=true&w=majority
```

### Cloudinary (Stockage d'images)

1. Créez un compte sur [Cloudinary](https://cloudinary.com/)
2. Accédez au Dashboard
3. Copiez : Cloud Name, API Key, API Secret
4. Ajoutez-les dans votre `.env`

### Gmail (Configuration pour l'envoi d'emails)

#### Méthode 1 : Mot de passe d'application (Recommandé)

1. Allez sur votre compte Google
2. Sécurité → Validation en deux étapes (activez-la)
3. Sécurité → Mots de passe des applications
4. Créez un nouveau mot de passe pour "Mail"
5. Utilisez ce mot de passe dans `EMAIL_PASSWORD`

#### Méthode 2 : Autoriser les applications moins sécurisées (Non recommandé)

1. Allez sur https://myaccount.google.com/lesssecureapps
2. Activez "Autoriser les applications moins sécurisées"

### Stripe (Paiements)

1. Créez un compte sur [Stripe](https://stripe.com/)
2. Mode Test → Développeurs → Clés API
3. Copiez la "Clé secrète" et la "Clé publique"
4. Pour les webhooks : Développeurs → Webhooks → Ajouter un endpoint

---

## 📝 Création des Fichiers

### Automatique (Script)

```bash
# À la racine du projet
cat > server/.env << 'EOF'
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/immobilier-app
JWT_SECRET=changez_moi_en_production_123456789
JWT_EXPIRE=30d
CLIENT_URL=http://localhost:3000
EOF

cat > client/.env << 'EOF'
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
REACT_APP_NAME=ImmoLoc
EOF
```

### Manuel

1. **Serveur :**
```bash
cd server
touch .env
# Ouvrez avec votre éditeur et ajoutez les variables
```

2. **Client :**
```bash
cd client
touch .env
# Ouvrez avec votre éditeur et ajoutez les variables
```

---

## ✅ Vérification de la Configuration

### Vérifier le Serveur

```bash
cd server
node -e "require('dotenv').config(); console.log('PORT:', process.env.PORT); console.log('MONGODB_URI:', process.env.MONGODB_URI ? '✓ Configuré' : '✗ Manquant');"
```

### Vérifier le Client

```bash
cd client
node -e "require('dotenv').config(); console.log('API_URL:', process.env.REACT_APP_API_URL);"
```

### Tester la connexion MongoDB

```bash
cd server
node -e "
const mongoose = require('mongoose');
require('dotenv').config();
mongoose.connect(process.env.MONGODB_URI)
  .then(() => { console.log('✅ MongoDB connecté !'); process.exit(0); })
  .catch(err => { console.error('❌ Erreur:', err.message); process.exit(1); });
"
```

---

## 🔒 Sécurité & Bonnes Pratiques

### ⚠️ IMPORTANT

1. **Ne commitez JAMAIS les fichiers `.env`** sur Git
   - Vérifiez que `.gitignore` contient `.env`
   - Utilisez `.env.example` pour la documentation

2. **Changez les secrets en production**
   - Générez des secrets forts et aléatoires
   - Ne réutilisez pas les secrets de développement

3. **Restreignez les accès**
   - MongoDB : Limitez les IP autorisées
   - Cloudinary : Activez les restrictions de domaine
   - Stripe : Utilisez des clés de test en développement

4. **Variables sensibles**
   - Ne loguez jamais les mots de passe ou tokens
   - Utilisez des gestionnaires de secrets en production (AWS Secrets Manager, HashiCorp Vault)

---

## 📚 Exemples de Génération de Secrets

### JWT Secret (Node.js)

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### Mot de passe fort

```bash
openssl rand -base64 32
```

---

## 🐛 Dépannage

### Erreur : "JWT_SECRET is not defined"

→ Vérifiez que le fichier `.env` existe et contient `JWT_SECRET`

### Erreur de connexion MongoDB

→ Vérifiez l'URL et que MongoDB est démarré :
```bash
mongod --version
brew services list  # macOS
```

### Les variables d'environnement ne sont pas chargées

→ Redémarrez le serveur après modification du `.env`

### Erreur CORS

→ Vérifiez que `CLIENT_URL` correspond exactement à l'URL du frontend

---

## 📞 Support

Pour plus d'aide :
- Consultez le [README.md](./README.md)
- Voir le [QUICK_START.md](./QUICK_START.md)
- Créez une issue sur GitHub

---

**✅ Une fois configuré, vous êtes prêt à développer !**


