const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  titre: {
    type: String,
    required: [true, 'Le titre est requis'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'La description est requise']
  },
  typeBien: {
    type: String,
    enum: ['appartement', 'maison', 'villa', 'studio', 'loft', 'chambre'],
    required: true
  },
  prix: {
    type: Number,
    required: [true, 'Le prix est requis'],
    min: 0
  },
  typePrix: {
    type: String,
    enum: ['par_nuit', 'par_mois'],
    default: 'par_nuit'
  },
  localisation: {
    adresse: { type: String, required: true },
    ville: { type: String, required: true },
    codePostal: { type: String, required: true },
    pays: { type: String, default: 'France' }
  },
  caracteristiques: {
    chambres: { type: Number, default: 1 },
    sallesDeBain: { type: Number, default: 1 },
    capacitePersonnes: { type: Number, required: true },
    surface: { type: Number }
  },
  equipements: [{
    type: String
  }],
  images: [{
    url: String,
    publicId: String,
    principale: { type: Boolean, default: false }
  }],
  proprietaire: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  statut: {
    type: String,
    enum: ['active', 'inactive', 'en_attente', 'suspendue'],
    default: 'active'
  },
  nombreVues: {
    type: Number,
    default: 0
  },
  note: {
    type: Number,
    default: 0
  },
  nombreAvis: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Property', propertySchema);


