# 🗄️ Schéma de Base de Données - ImmoLoc

## 📊 Vue d'ensemble

L'application utilise MongoDB avec Mongoose pour la gestion des données.

**Collections principales :**
1. `users` - Utilisateurs
2. `properties` - Propriétés
3. `bookings` - Réservations
4. `conversations` - Conversations de chat
5. `messages` - Messages
6. `reviews` - Avis et notes

---

## 👤 Collection: `users`

### Structure

```javascript
{
  _id: ObjectId,
  nom: String,                    // Nom de famille
  prenom: String,                 // Prénom
  email: String (unique),         // Email de connexion
  motDePasse: String (hashed),    // Mot de passe hashé avec bcrypt
  telephone: String,              // Numéro de téléphone
  avatar: String,                 // URL de l'avatar
  role: String,                   // 'voyageur' | 'hote' | 'superadmin'
  dateInscription: Date,          // Date d'inscription
  
  // Informations supplémentaires
  adresse: {
    rue: String,
    ville: String,
    codePostal: String,
    pays: String
  },
  
  // Préférences
  langue: String,                 // 'fr' | 'en' | ...
  devise: String,                 // 'EUR' | 'USD' | ...
  
  // Vérification
  emailVerifie: Boolean,          // Email vérifié
  verificationToken: String,      // Token de vérification
  
  // Sécurité
  motDePasseResetToken: String,
  motDePasseResetExpire: Date,
  
  // Stats (pour les hôtes)
  nombreProprietes: Number,
  nombreReservations: Number,
  noteGlobale: Number,
  
  // Dates
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

```javascript
email: 1 (unique)
role: 1
dateInscription: -1
```

### Exemple

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "nom": "Dupont",
  "prenom": "Jean",
  "email": "jean.dupont@email.com",
  "telephone": "+33612345678",
  "role": "hote",
  "avatar": "https://cloudinary.com/avatar.jpg",
  "emailVerifie": true,
  "dateInscription": "2025-01-15T10:30:00Z"
}
```

---

## 🏠 Collection: `properties`

### Structure

```javascript
{
  _id: ObjectId,
  titre: String,                  // Titre de l'annonce
  description: String,            // Description détaillée
  typeBien: String,               // 'appartement' | 'maison' | 'villa' | 'studio' | 'loft' | 'chambre'
  
  // Prix
  prix: Number,                   // Prix
  typePrix: String,               // 'par_nuit' | 'par_mois'
  fraisService: Number,           // Frais de service (%)
  cautionRequired: Number,        // Caution éventuelle
  
  // Localisation
  localisation: {
    adresse: String,
    ville: String,
    codePostal: String,
    pays: String,
    latitude: Number,             // Pour carte
    longitude: Number
  },
  
  // Caractéristiques
  caracteristiques: {
    chambres: Number,
    sallesDeBain: Number,
    capacitePersonnes: Number,
    surface: Number,              // En m²
    etage: Number,
    ascenseur: Boolean
  },
  
  // Équipements (array de strings)
  equipements: [String],          // ['wifi', 'parking', 'piscine', 'climatisation', ...]
  
  // Images
  images: [{
    url: String,
    publicId: String,             // Cloudinary ID
    principale: Boolean           // Image principale
  }],
  
  // Propriétaire
  proprietaire: ObjectId,         // Référence à users
  
  // Disponibilité
  disponibilite: [{
    dateDebut: Date,
    dateFin: Date,
    statut: String                // 'disponible' | 'reserve' | 'bloque'
  }],
  
  // Règles
  regles: {
    animauxAcceptes: Boolean,
    fumeursAcceptes: Boolean,
    fetes: Boolean,
    heureArrivee: String,         // "14:00"
    heureDepart: String,          // "11:00"
    dureeMinimum: Number,         // En nuits
    dureeMaximum: Number
  },
  
  // Stats
  nombreVues: Number,
  nombreReservations: Number,
  nombreAvis: Number,
  note: Number,                   // Moyenne des notes (0-5)
  
  // Statut
  statut: String,                 // 'active' | 'inactive' | 'en_attente' | 'suspendue'
  
  // Dates
  datePublication: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

```javascript
proprietaire: 1
'localisation.ville': 1
statut: 1
prix: 1
note: -1
datePublication: -1
```

### Exemple

```json
{
  "_id": "507f1f77bcf86cd799439012",
  "titre": "Appartement lumineux centre-ville",
  "description": "Magnifique appartement...",
  "typeBien": "appartement",
  "prix": 120,
  "typePrix": "par_nuit",
  "localisation": {
    "adresse": "15 Rue de Rivoli",
    "ville": "Paris",
    "codePostal": "75001",
    "pays": "France"
  },
  "caracteristiques": {
    "chambres": 2,
    "sallesDeBain": 1,
    "capacitePersonnes": 4,
    "surface": 65
  },
  "equipements": ["wifi", "climatisation", "cuisine_equipee"],
  "proprietaire": "507f1f77bcf86cd799439011",
  "statut": "active",
  "note": 4.8
}
```

---

## 📅 Collection: `bookings`

### Structure

```javascript
{
  _id: ObjectId,
  
  // Références
  propriete: ObjectId,            // Référence à properties
  locataire: ObjectId,            // Référence à users (voyageur)
  proprietaire: ObjectId,         // Référence à users (hôte)
  
  // Dates
  dateArrivee: Date,
  dateDepart: Date,
  nombreNuits: Number,
  
  // Voyageurs
  nombrePersonnes: Number,
  
  // Prix
  prixNuit: Number,
  nombreNuits: Number,
  sousTotal: Number,
  fraisService: Number,
  taxe: Number,
  total: Number,
  
  // Statut
  statut: String,                 // 'en_attente' | 'confirme' | 'annule' | 'termine' | 'refuse'
  
  // Communication
  messageLocataire: String,       // Message initial du locataire
  raisonAnnulation: String,
  
  // Paiement
  paiement: {
    methode: String,              // 'carte' | 'paypal' | ...
    statut: String,               // 'en_attente' | 'paye' | 'rembourse'
    transactionId: String,
    datePaiement: Date
  },
  
  // Dates importantes
  dateReservation: Date,
  dateConfirmation: Date,
  dateAnnulation: Date,
  
  // Dates système
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

```javascript
propriete: 1
locataire: 1
proprietaire: 1
statut: 1
dateArrivee: 1
dateReservation: -1
```

### Exemple

```json
{
  "_id": "507f1f77bcf86cd799439013",
  "propriete": "507f1f77bcf86cd799439012",
  "locataire": "507f1f77bcf86cd799439014",
  "proprietaire": "507f1f77bcf86cd799439011",
  "dateArrivee": "2025-11-01T14:00:00Z",
  "dateDepart": "2025-11-05T11:00:00Z",
  "nombreNuits": 4,
  "nombrePersonnes": 2,
  "total": 480,
  "statut": "confirme"
}
```

---

## 💬 Collection: `conversations`

### Structure

```javascript
{
  _id: ObjectId,
  
  // Participants
  participants: [ObjectId],       // Tableau de références à users
  
  // Propriété concernée (optionnel)
  propriete: ObjectId,            // Référence à properties
  
  // Dernier message
  dernierMessage: {
    contenu: String,
    expediteur: ObjectId,
    date: Date
  },
  
  // Statut
  messagesNonLus: [{
    utilisateur: ObjectId,
    nombre: Number
  }],
  
  // Dates
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

```javascript
participants: 1
propriete: 1
updatedAt: -1
```

---

## 💌 Collection: `messages`

### Structure

```javascript
{
  _id: ObjectId,
  
  // Références
  conversation: ObjectId,         // Référence à conversations
  expediteur: ObjectId,           // Référence à users
  destinataire: ObjectId,         // Référence à users
  
  // Contenu
  contenu: String,
  type: String,                   // 'texte' | 'image' | 'fichier'
  
  // Pièce jointe (optionnel)
  pieceJointe: {
    url: String,
    type: String,
    nom: String
  },
  
  // Statut
  lu: Boolean,
  dateLecture: Date,
  
  // Dates
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

```javascript
conversation: 1
expediteur: 1
lu: 1
createdAt: -1
```

---

## ⭐ Collection: `reviews`

### Structure

```javascript
{
  _id: ObjectId,
  
  // Références
  propriete: ObjectId,            // Référence à properties
  reservation: ObjectId,          // Référence à bookings
  auteur: ObjectId,               // Référence à users (voyageur)
  proprietaire: ObjectId,         // Référence à users (hôte)
  
  // Évaluation
  note: Number,                   // 1 à 5
  
  // Détails de notation
  noteProprete: Number,
  noteCommunication: Number,
  noteEmplacement: Number,
  noteQualitePrix: Number,
  
  // Commentaire
  commentaire: String,
  
  // Photos
  photos: [String],               // URLs des photos
  
  // Réponse du propriétaire
  reponseProprietaire: {
    contenu: String,
    date: Date
  },
  
  // Statut
  statut: String,                 // 'publie' | 'signale' | 'supprime'
  verifie: Boolean,               // Vérifié par l'admin
  
  // Dates
  createdAt: Date,
  updatedAt: Date
}
```

### Indexes

```javascript
propriete: 1
auteur: 1
note: -1
createdAt: -1
statut: 1
```

---

## 🔗 Relations

### Diagramme des Relations

```
users (hote)
  ↓ 1:N
properties
  ↓ 1:N
bookings
  ↓ 1:1
reviews

users (voyageur)
  ↓ N:N
conversations
  ↓ 1:N
messages
```

### Exemples de Requêtes

#### 1. Obtenir toutes les propriétés d'un hôte

```javascript
Property.find({ proprietaire: userId })
  .populate('proprietaire', 'nom prenom avatar')
  .sort({ datePublication: -1 });
```

#### 2. Obtenir les réservations d'une propriété

```javascript
Booking.find({ propriete: propertyId })
  .populate('locataire', 'nom prenom avatar')
  .sort({ dateReservation: -1 });
```

#### 3. Obtenir les messages d'une conversation

```javascript
Message.find({ conversation: conversationId })
  .populate('expediteur', 'nom prenom avatar')
  .sort({ createdAt: 1 });
```

#### 4. Obtenir les avis d'une propriété

```javascript
Review.find({ propriete: propertyId, statut: 'publie' })
  .populate('auteur', 'nom prenom avatar')
  .sort({ createdAt: -1 });
```

#### 5. Recherche de propriétés avec filtres

```javascript
Property.find({
  'localisation.ville': { $regex: ville, $options: 'i' },
  prix: { $gte: prixMin, $lte: prixMax },
  'caracteristiques.chambres': { $gte: chambres },
  equipements: { $all: equipementsRecherches },
  statut: 'active'
})
  .populate('proprietaire', 'nom prenom avatar note')
  .sort({ note: -1, datePublication: -1 });
```

---

## 📝 Scripts d'Initialisation

### Créer les Index

```javascript
// Dans MongoDB shell
use immobilier-app;

// Users
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ role: 1 });

// Properties
db.properties.createIndex({ proprietaire: 1 });
db.properties.createIndex({ 'localisation.ville': 1 });
db.properties.createIndex({ statut: 1 });
db.properties.createIndex({ prix: 1 });

// Bookings
db.bookings.createIndex({ propriete: 1 });
db.bookings.createIndex({ locataire: 1 });
db.bookings.createIndex({ statut: 1 });

// Messages
db.messages.createIndex({ conversation: 1 });
db.messages.createIndex({ createdAt: -1 });

// Reviews
db.reviews.createIndex({ propriete: 1 });
db.reviews.createIndex({ note: -1 });
```

---

## 🔐 Sécurité des Données

### Champs Sensibles

- `motDePasse` : Toujours hashé avec bcrypt (jamais en clair)
- `verificationToken` : Temporaire et unique
- `motDePasseResetToken` : Temporaire avec expiration

### Validation

Tous les champs critiques sont validés avec Mongoose et express-validator :
- Email format valide et unique
- Mot de passe minimum 6 caractères
- Prix et capacités en nombres positifs
- Dates cohérentes (arrivée < départ)

---

## 📊 Statistiques et Agrégations

### Propriétés les plus populaires

```javascript
Property.aggregate([
  { $match: { statut: 'active' } },
  { $sort: { nombreVues: -1, note: -1 } },
  { $limit: 10 },
  { $lookup: {
      from: 'users',
      localField: 'proprietaire',
      foreignField: '_id',
      as: 'proprietaire'
  }}
]);
```

### Revenus d'un hôte

```javascript
Booking.aggregate([
  { $match: { 
      proprietaire: userId,
      statut: 'termine',
      'paiement.statut': 'paye'
  }},
  { $group: {
      _id: null,
      totalRevenus: { $sum: '$total' },
      nombreReservations: { $sum: 1 }
  }}
]);
```

---

## 🔄 Migrations

Si vous devez modifier le schéma :

1. Créez un script de migration dans `server/src/scripts/migrations/`
2. Testez sur une copie de la base
3. Exécutez en production avec précaution

Exemple : Ajouter un champ `note` à tous les utilisateurs :

```javascript
db.users.updateMany(
  { note: { $exists: false } },
  { $set: { note: 0, nombreAvis: 0 } }
);
```

---

## 📚 Ressources

- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [Schema Design Best Practices](https://www.mongodb.com/developer/products/mongodb/schema-design-anti-pattern-summary/)

---

**Cette structure de base de données est optimisée pour :**
- ✅ Performance des requêtes
- ✅ Scalabilité
- ✅ Intégrité des données
- ✅ Facilité de maintenance


