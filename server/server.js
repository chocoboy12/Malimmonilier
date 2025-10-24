const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { createServer } = require('http');
const { Server } = require('socket.io');
const connectDB = require('./src/config/database');
const errorHandler = require('./src/middleware/errorHandler');
const { initializeSocket } = require('./src/config/socket');

// Charger les variables d'environnement
dotenv.config();

// Connexion à la base de données
connectDB();

const app = express();
const httpServer = createServer(app);

// Configuration Socket.io
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    credentials: true
  }
});

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./src/routes/authRoutes'));
app.use('/api/properties', require('./src/routes/propertyRoutes'));
app.use('/api/users', require('./src/routes/userRoutes'));
app.use('/api/bookings', require('./src/routes/bookingRoutes'));
app.use('/api/chat', require('./src/routes/chatRoutes'));
app.use('/api/admin', require('./src/routes/adminRoutes'));

// Route de test
app.get('/', (req, res) => {
  res.json({ 
    message: 'API Immobilier fonctionne!',
    version: '1.0.0',
    endpoints: [
      '/api/auth',
      '/api/properties',
      '/api/users',
      '/api/bookings',
      '/api/chat',
      '/api/admin'
    ]
  });
});

// Initialiser Socket.io
initializeSocket(io);

// Middleware de gestion des erreurs (doit être en dernier)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
  console.log(`📊 Environnement: ${process.env.NODE_ENV}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
});

