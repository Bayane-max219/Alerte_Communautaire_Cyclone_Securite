const express = require('express');

const router = express.Router();

const auth = require('../middlewares/auth');
const requireRole = require('../middlewares/requireRole');
const {
  getPublicZones,
  getAllZones,
  createZoneController,
  updateZoneController,
  setZoneActiveController
} = require('../controllers/zones.controller');

router.get('/', getPublicZones);

router.get('/all', auth, requireRole('ADMIN'), getAllZones);
router.post('/', auth, requireRole('ADMIN'), createZoneController);
router.put('/:id', auth, requireRole('ADMIN'), updateZoneController);
router.patch('/:id/activate', auth, requireRole('ADMIN'), setZoneActiveController);

module.exports = router;
