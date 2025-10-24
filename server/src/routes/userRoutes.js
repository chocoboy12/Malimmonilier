const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// TODO: Implémenter les routes utilisateur
router.get('/profile', protect, (req, res) => {
  res.json({ success: true, user: req.user });
});

module.exports = router;
