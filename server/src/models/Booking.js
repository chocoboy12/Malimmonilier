const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  propriete: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: true
  },
  locataire: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  proprietaire: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  dateArrivee: {
    type: Date,
    required: true
  },
  dateDepart: {
    type: Date,
    required: true
  },
  nombreNuits: {
    type: Number,
    required: true
  },
  nombrePersonnes: {
    type: Number,
    required: true
  },
  prixNuit: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  },
  statut: {
    type: String,
    enum: ['en_attente', 'confirme', 'annule', 'termine', 'refuse'],
    default: 'en_attente'
  },
  messageLocataire: String,
  raisonAnnulation: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Booking', bookingSchema);


