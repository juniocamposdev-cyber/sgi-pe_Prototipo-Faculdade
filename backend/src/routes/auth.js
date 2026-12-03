const express = require('express');
const router = express.Router();
const { login, verificar2FA } = require('../controllers/authController');

router.post('/login', login);
router.post('/verificar-2fa', verificar2FA);

module.exports = router;
