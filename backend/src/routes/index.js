const express = require('express');
const authRoutes = require('./auth.routes');
const zonesRoutes = require('./zones.routes');
const alertsRoutes = require('./alerts.routes');
const moderationRoutes = require('./moderation.routes');
const adminRoutes = require('./admin.routes');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Alerte Communautaire API' });
});

router.use('/auth', authRoutes);
router.use('/zones', zonesRoutes);
router.use('/alerts', alertsRoutes);
router.use('/moderation', moderationRoutes);
router.use('/admin', adminRoutes);

module.exports = router;
