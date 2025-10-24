const initializeSocket = (io) => {
  io.on('connection', (socket) => {
    console.log('✅ Nouvel utilisateur connecté:', socket.id);

    socket.on('disconnect', () => {
      console.log('❌ Utilisateur déconnecté:', socket.id);
    });

    // TODO: Ajouter les handlers de chat et notifications
  });
};

module.exports = { initializeSocket };
