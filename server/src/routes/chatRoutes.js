const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// TODO: Implémenter les routes de chat
router.get('/conversations', protect, (req, res) => {
  res.json({ success: true, conversations: [] });
});

module.exports = router;
