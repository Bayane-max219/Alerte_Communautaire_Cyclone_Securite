const express = require('express');

const router = express.Router();

const auth = require('../middlewares/auth');
const requireRole = require('../middlewares/requireRole');
const {
  createAlertController,
  listPublicAlertsController,
  getAlertDetailsController,
  listMyAlertsController,
  updateMyAlertController,
  deleteMyAlertController,
  validateMyAlertController
} = require('../controllers/alerts.controller');

router.get('/', listPublicAlertsController);

router.get('/me', auth, listMyAlertsController);

router.get('/:id', getAlertDetailsController);

router.post('/', auth, requireRole('CONTRIBUTEUR', 'MODERATEUR', 'ADMIN'), createAlertController);

router.patch('/:id', auth, updateMyAlertController);

router.delete('/:id', auth, deleteMyAlertController);

router.post('/:id/validate', auth, validateMyAlertController);

module.exports = router;
