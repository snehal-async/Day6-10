const express = require('express');
const authController = require('../controllers/authController');
const { authenticate } = require('../middleware/authMiddleware');
const {
  validateRegisterBody,
  validateLoginBody,
} = require('../middleware/validationMiddleware');

const router = express.Router();

router.post('/register', validateRegisterBody, authController.register);
router.post('/login', validateLoginBody, authController.login);
router.get('/me', authenticate, authController.getMe);

module.exports = router;
