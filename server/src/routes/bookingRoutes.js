const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// TODO: Implémenter les routes de réservation
router.get('/', protect, (req, res) => {
  res.json({ success: true, bookings: [] });
});

module.exports = router;
