const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Importer les modèles
const User = require('../models/User');
const Property = require('../models/Property');
const Booking = require('../models/Booking');

// Connexion à MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connecté');
  } catch (error) {
    console.error('❌ Erreur de connexion MongoDB:', error);
    process.exit(1);
  }
};

// Données de test
const seedUsers = async () => {
  console.log('📝 Création des utilisateurs...');

  const hashedPassword = await bcrypt.hash('password123', 10);

  const users = [
    {
      nom: 'Admin',
      prenom: 'Super',
      email: 'admin@immoloc.com',
      motDePasse: hashedPassword,
      telephone: '+33612345678',
      role: 'superadmin',
      avatar: 'https://i.pravatar.cc/150?img=1'
    },
    {
      nom: 'Dupont',
      prenom: 'Jean',
      email: 'hote@immoloc.com',
      motDePasse: hashedPassword,
      telephone: '+33623456789',
      role: 'hote',
      avatar: 'https://i.pravatar.cc/150?img=2'
    },
    {
      nom: 'Martin',
      prenom: 'Marie',
      email: 'voyageur@immoloc.com',
      motDePasse: hashedPassword,
      telephone: '+33634567890',
      role: 'voyageur',
      avatar: 'https://i.pravatar.cc/150?img=3'
    }
  ];

  await User.insertMany(users);
  console.log('✅ Utilisateurs créés');
  
  return await User.find();
};

const seedProperties = async (users) => {
  console.log('🏠 Création des propriétés...');

  const hote = users.find(u => u.role === 'hote');

  const properties = [
    {
      titre: 'Appartement lumineux centre-ville Paris',
      description: 'Magnifique appartement rénové avec vue imprenable sur la Seine. Situé au cœur de Paris, à proximité de tous les commerces et transports. Parfait pour un séjour touristique ou professionnel.',
      typeBien: 'appartement',
      prix: 120,
      typePrix: 'par_nuit',
      localisation: {
        adresse: '15 Rue de Rivoli',
        ville: 'Paris',
        codePostal: '75001',
        pays: 'France'
      },
      caracteristiques: {
        chambres: 2,
        sallesDeBain: 1,
        capacitePersonnes: 4,
        surface: 65
      },
      equipements: ['wifi', 'climatisation', 'cuisine_equipee', 'television', 'lave_linge'],
      images: [
        { url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800', principale: true },
        { url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800' },
        { url: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800' }
      ],
      proprietaire: hote._id,
      statut: 'active'
    },
    {
      titre: 'Villa moderne avec piscine Nice',
      description: 'Superbe villa contemporaine dans un quartier résidentiel calme. Grande piscine chauffée, jardin paysager et vue panoramique sur les collines niçoises. Idéal pour des vacances en famille.',
      typeBien: 'villa',
      prix: 350,
      typePrix: 'par_nuit',
      localisation: {
        adresse: '45 Avenue Jean Médecin',
        ville: 'Nice',
        codePostal: '06000',
        pays: 'France'
      },
      caracteristiques: {
        chambres: 4,
        sallesDeBain: 3,
        capacitePersonnes: 8,
        surface: 180
      },
      equipements: ['wifi', 'piscine', 'parking', 'jardin', 'climatisation', 'cuisine_equipee', 'barbecue', 'terrasse'],
      images: [
        { url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800', principale: true },
        { url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800' },
        { url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800' }
      ],
      proprietaire: hote._id,
      statut: 'active'
    },
    {
      titre: 'Studio cosy Lyon Presqu\'île',
      description: 'Charmant studio idéalement situé dans le quartier de la Presqu\'île à Lyon. Parfait pour un séjour court, proche des restaurants et bars.',
      typeBien: 'studio',
      prix: 75,
      typePrix: 'par_nuit',
      localisation: {
        adresse: '28 Rue de la République',
        ville: 'Lyon',
        codePostal: '69002',
        pays: 'France'
      },
      caracteristiques: {
        chambres: 1,
        sallesDeBain: 1,
        capacitePersonnes: 2,
        surface: 30
      },
      equipements: ['wifi', 'cuisine_equipee', 'television'],
      images: [
        { url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800', principale: true },
        { url: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800' }
      ],
      proprietaire: hote._id,
      statut: 'active'
    },
    {
      titre: 'Maison familiale Bordeaux',
      description: 'Grande maison avec jardin, idéale pour une famille. Quartier calme avec école et commerces à proximité.',
      typeBien: 'maison',
      prix: 200,
      typePrix: 'par_nuit',
      localisation: {
        adresse: '10 Cours de l\'Intendance',
        ville: 'Bordeaux',
        codePostal: '33000',
        pays: 'France'
      },
      caracteristiques: {
        chambres: 3,
        sallesDeBain: 2,
        capacitePersonnes: 6,
        surface: 120
      },
      equipements: ['wifi', 'jardin', 'parking', 'lave_linge', 'cuisine_equipee'],
      images: [
        { url: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800', principale: true },
        { url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800' }
      ],
      proprietaire: hote._id,
      statut: 'active'
    },
    {
      titre: 'Loft industriel Marseille Vieux-Port',
      description: 'Loft au design industriel unique avec vue sur le Vieux-Port. Espace ouvert lumineux avec cuisine américaine et mezzanine.',
      typeBien: 'loft',
      prix: 150,
      typePrix: 'par_nuit',
      localisation: {
        adresse: '5 Quai du Port',
        ville: 'Marseille',
        codePostal: '13002',
        pays: 'France'
      },
      caracteristiques: {
        chambres: 2,
        sallesDeBain: 1,
        capacitePersonnes: 4,
        surface: 90
      },
      equipements: ['wifi', 'climatisation', 'cuisine_equipee', 'balcon'],
      images: [
        { url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800', principale: true },
        { url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800' }
      ],
      proprietaire: hote._id,
      statut: 'active'
    }
  ];

  await Property.insertMany(properties);
  console.log('✅ Propriétés créées');
};

// Fonction principale
const seedDatabase = async () => {
  try {
    await connectDB();

    // Supprimer les données existantes
    console.log('🗑️  Suppression des anciennes données...');
    await User.deleteMany({});
    await Property.deleteMany({});
    await Booking.deleteMany({});
    console.log('✅ Anciennes données supprimées');

    // Créer les nouvelles données
    const users = await seedUsers();
    await seedProperties(users);

    console.log('\n🎉 Base de données initialisée avec succès !');
    console.log('\n📝 Comptes de test créés :');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('👑 Admin :');
    console.log('   Email: admin@immoloc.com');
    console.log('   Mot de passe: password123');
    console.log('\n🏠 Hôte (peut publier des propriétés) :');
    console.log('   Email: hote@immoloc.com');
    console.log('   Mot de passe: password123');
    console.log('\n👤 Voyageur :');
    console.log('   Email: voyageur@immoloc.com');
    console.log('   Mot de passe: password123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors de l\'initialisation:', error);
    process.exit(1);
  }
};

// Exécuter le script
seedDatabase();


