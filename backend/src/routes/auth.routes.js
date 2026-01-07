const express = require('express');

const router = express.Router();

const authMiddleware = require('../middlewares/auth');
const { register, login, refresh, me } = require('../controllers/auth.controller');

router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refresh);
router.get('/me', authMiddleware, me);

module.exports = router;
