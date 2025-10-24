const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: [true, 'Le nom est requis'],
    trim: true
  },
  prenom: {
    type: String,
    required: [true, 'Le prénom est requis'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'L\'email est requis'],
    unique: true,
    lowercase: true,
    trim: true
  },
  motDePasse: {
    type: String,
    required: [true, 'Le mot de passe est requis'],
    minlength: 6,
    select: false
  },
  telephone: {
    type: String,
    trim: true
  },
  avatar: {
    type: String,
    default: 'https://via.placeholder.com/150'
  },
  role: {
    type: String,
    enum: ['voyageur', 'hote', 'superadmin'],
    default: 'voyageur'
  },
  dateInscription: {
    type: Date,
    default: Date.now
  },
  emailVerifie: {
    type: Boolean,
    default: false
  },
  verificationToken: String,
  motDePasseResetToken: String,
  motDePasseResetExpire: Date
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);


