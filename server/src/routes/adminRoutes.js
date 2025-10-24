const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

// TODO: Implémenter les routes admin
router.get('/stats', protect, authorize('superadmin'), (req, res) => {
  res.json({ success: true, stats: {} });
});

module.exports = router;
