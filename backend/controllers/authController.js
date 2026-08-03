import * as authService from '../services/authService.js';
import { generateToken } from '../utils/jwt.js';
import { BadRequestError } from '../utils/errors.js';

/**
 * Controller helper to sign a token and send standard response.
 */
const sendTokenResponse = (user, statusCode, res) => {
  const token = generateToken({
    id: user.uid,
    email: user.email,
    role: user.role
  });

  res.status(statusCode).json({
    status: 'success',
    token,
    data: {
      user
    }
  });
};

/**
 * Register a new user
 * POST /api/v1/auth/register
 */
export const register = async (req, res, next) => {
  try {
    const { email, password, name, role } = req.body;
    const user = await authService.registerUser({ email, password, name, role });
    sendTokenResponse(user, 201, res);
  } catch (error) {
    next(error);
  }
};

/**
 * Log in a user (Local Credentials)
 * POST /api/v1/auth/login
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      throw new BadRequestError('Please provide email and password.');
    }

    const user = await authService.loginUser({ email, password });
    sendTokenResponse(user, 200, res);
  } catch (error) {
    next(error);
  }
};

/**
 * Exchange Firebase Client Token for backend JWT
 * POST /api/v1/auth/firebase-sync
 */
export const firebaseSync = async (req, res, next) => {
  try {
    const { firebaseToken } = req.body;
    if (!firebaseToken) {
      throw new BadRequestError('Firebase ID token is required for synchronization.');
    }

    const user = await authService.syncFirebaseUser(firebaseToken);
    sendTokenResponse(user, 200, res);
  } catch (error) {
    next(error);
  }
};

/**
 * Request Password Reset
 * POST /api/v1/auth/forgot-password
 */
export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const resetToken = await authService.requestPasswordReset(email);

    // In a real application, you would send this token via email (e.g. nodemailer)
    // For this demonstration and testability, we return it in the response
    res.status(200).json({
      status: 'success',
      message: 'Password reset token generated.',
      // Output the token in dev/demo for simple verification
      resetToken: process.env.NODE_ENV === 'development' ? resetToken : undefined
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Reset Password
 * POST /api/v1/auth/reset-password/:token
 */
export const resetPassword = async (req, res, next) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password) {
      throw new BadRequestError('Please provide a new password.');
    }

    const result = await authService.resetUserPassword(token, password);

    res.status(200).json({
      status: 'success',
      message: `Password reset successfully for user: ${result.email}. You can now login with your new password.`
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get current authenticated user profile
 * GET /api/v1/auth/me
 */
export const getMe = async (req, res, next) => {
  try {
    // req.user is set by authMiddleware (protect/authenticate)
    const user = await authService.getUserByEmail(req.user.email);
    
    res.status(200).json({
      status: 'success',
      data: {
        user
      }
    });
  } catch (error) {
    next(error);
  }
};
