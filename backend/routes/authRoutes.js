/**
 * Authentication router definitions.
 * Sets up routing endpoints mapped to request validators, JWT guards, and controllers.
 */
const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const authenticateToken = require('../middleware/authenticateToken');
const {
  validateRegister,
  validateLogin,
  validateChangePassword,
  validateForgotPassword,
  validateResetPassword,
  validateUpdateProfile
} = require('../validators/authValidator');

// Public endpoints
router.post('/register', validateRegister, authController.register);
router.post('/login', validateLogin, authController.login);
router.post('/refresh', authController.refresh);
router.post('/logout', authController.logout);
router.post('/forgot-password', validateForgotPassword, authController.forgotPassword);
router.post('/reset-password', validateResetPassword, authController.resetPassword);

// Protected endpoints (require authenticateToken)
router.get('/me', authenticateToken, authController.getMe);
router.post('/change-password', authenticateToken, validateChangePassword, authController.changePassword);
router.put('/profile', authenticateToken, validateUpdateProfile, authController.updateProfile);

module.exports = router;
