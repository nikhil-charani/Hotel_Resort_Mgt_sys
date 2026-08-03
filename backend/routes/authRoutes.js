import express from 'express';
import * as authController from '../controllers/authController.js';
import { validate } from '../middleware/validationMiddleware.js';
import { authenticate } from '../middleware/authMiddleware.js';
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema
} from '../utils/validation.js';

const router = express.Router();

/**
 * @route POST /api/v1/auth/register
 * @desc Register a new user and return JWT
 * @access Public
 */
router.post('/register', validate(registerSchema), authController.register);

/**
 * @route POST /api/v1/auth/login
 * @desc Log in with email/password and return JWT
 * @access Public
 */
router.post('/login', validate(loginSchema), authController.login);

/**
 * @route POST /api/v1/auth/firebase-sync
 * @desc Exchange client-side Firebase Auth ID token for synchronized backend JWT
 * @access Public
 */
router.post('/firebase-sync', authController.firebaseSync);

/**
 * @route POST /api/v1/auth/forgot-password
 * @desc Request password reset token
 * @access Public
 */
router.post('/forgot-password', validate(forgotPasswordSchema), authController.forgotPassword);

/**
 * @route POST /api/v1/auth/reset-password/:token
 * @desc Reset password using valid reset token
 * @access Public
 */
router.post('/reset-password/:token', validate(resetPasswordSchema), authController.resetPassword);

/**
 * @route GET /api/v1/auth/me
 * @desc Get current authenticated user profile
 * @access Private
 */
router.get('/me', authenticate, authController.getMe);

export default router;
