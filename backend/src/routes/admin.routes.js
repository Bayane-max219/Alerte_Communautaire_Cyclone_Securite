const express = require('express');

const router = express.Router();

const auth = require('../middlewares/auth');
const requireRole = require('../middlewares/requireRole');
const {
  listUsersController,
  updateUserRoleController,
  toggleUserActiveController
} = require('../controllers/admin.controller');

router.use(auth, requireRole('ADMIN'));

router.get('/users', listUsersController);
router.patch('/users/:id/role', updateUserRoleController);
router.patch('/users/:id/status', toggleUserActiveController);

module.exports = router;
