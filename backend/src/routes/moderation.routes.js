const express = require('express');

const router = express.Router();

const auth = require('../middlewares/auth');
const requireRole = require('../middlewares/requireRole');
const {
  listPendingAlertsController,
  reviewAlertController
} = require('../controllers/moderation.controller');

router.use(auth, requireRole('MODERATEUR', 'ADMIN'));

router.get('/alerts/pending', listPendingAlertsController);
router.post('/alerts/:id/review', reviewAlertController);

module.exports = router;
