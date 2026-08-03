/**
 * Authentication request controller.
 * Contains endpoint handlers for user signup, login, refresh, logout, profile updates,
 * password resets, and changes.
 */
const crypto = require('crypto');
const dbService = require('../services/dbService');
const authService = require('../services/authService');
const emailService = require('../services/emailService');
const logger = require('../utils/logger');
const { sendSuccess, sendError } = require('../utils/response');
const { STAFF_ROLES, ROLES } = require('../constants/roles');

// Helper to match DB roles against requested login portal roles
const isPortalAuthorized = (dbRole, requestedPortal) => {
  if (requestedPortal === ROLES.ADMIN) return dbRole === ROLES.ADMIN;
  if (requestedPortal === ROLES.MANAGER) return dbRole === ROLES.MANAGER;
  if (requestedPortal === ROLES.GUEST) return dbRole === ROLES.GUEST;
  if (requestedPortal === 'employee') {
    return STAFF_ROLES.includes(dbRole);
  }
  return false;
};

/**
 * Register a new guest user.
 */
const register = async (req, res, next) => {
  const { fullName, email, phone, password } = req.body;
  const targetEmail = email.toLowerCase().trim();

  try {
    // Check if email already registered
    const existingUser = await dbService.findUserByEmail(targetEmail);
    if (existingUser) {
      logger.authEvent('REGISTER', targetEmail, false, 'Email already registered');
      return sendError(res, 'Email address is already registered.', 400);
    }

    // Hash password and store user profile
    const passwordHash = await authService.hashPassword(password);
    const uid = crypto.randomUUID();
    
    const newUser = await dbService.createUser({
      uid,
      fullName,
      email: targetEmail,
      phone,
      passwordHash,
      role: ROLES.GUEST
    });

    // Create session tokens
    const accessToken = authService.generateAccessToken(newUser);
    const refreshToken = authService.generateRefreshToken(newUser);

    logger.authEvent('REGISTER', targetEmail, true);
    
    return sendSuccess(res, 'Registration complete. Welcome to Grand Sierra Resort!', {
      user: {
        uid: newUser.uid,
        fullName: newUser.fullName,
        email: newUser.email,
        phone: newUser.phone,
        address: newUser.address || '',
        avatar: newUser.avatar || '',
        role: newUser.role
      },
      accessToken,
      refreshToken
    }, 201);

  } catch (err) {
    next(err);
  }
};

/**
 * Log in a user checking credentials and role scope.
 */
const login = async (req, res, next) => {
  const { email, password, requestedRole } = req.body;
  const targetEmail = email.toLowerCase().trim();

  try {
    const user = await dbService.findUserByEmail(targetEmail);
    if (!user) {
      logger.authEvent('LOGIN', targetEmail, false, 'User not found');
      return sendError(res, 'Invalid email or password.', 401);
    }

    if (!user.isActive) {
      logger.authEvent('LOGIN', targetEmail, false, 'Account disabled');
      return sendError(res, 'Account has been disabled. Please contact administration.', 403);
    }

    // Verify password
    const isMatch = await authService.comparePassword(password, user.passwordHash);
    if (!isMatch) {
      logger.authEvent('LOGIN', targetEmail, false, 'Incorrect password');
      return sendError(res, 'Invalid email or password.', 401);
    }

    // Enforce role compatibility on login page
    const allowed = isPortalAuthorized(user.role, requestedRole);
    if (!allowed) {
      logger.authEvent('LOGIN', targetEmail, false, `Role mismatch. User: ${user.role}, Portal: ${requestedRole}`);
      return sendError(res, `Unauthorized. This account is not mapped to the ${requestedRole.toUpperCase()} portal.`, 403);
    }

    // Generate tokens
    const accessToken = authService.generateAccessToken(user);
    const refreshToken = authService.generateRefreshToken(user);

    logger.authEvent('LOGIN', targetEmail, true);

    return sendSuccess(res, 'Login successful', {
      user: {
        uid: user.uid,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        address: user.address || '',
        avatar: user.avatar || '',
        role: user.role
      },
      accessToken,
      refreshToken
    });

  } catch (err) {
    next(err);
  }
};

/**
 * Refresh JWT access tokens.
 */
const refresh = async (req, res, next) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return sendError(res, 'Refresh token required.', 400);
  }

  try {
    const decoded = await authService.verifyRefreshToken(refreshToken);
    const user = await dbService.findUserById(decoded.uid);
    
    if (!user || !user.isActive) {
      return sendError(res, 'User session has expired or is invalid.', 403);
    }

    const newAccessToken = authService.generateAccessToken(user);
    const newRefreshToken = authService.generateRefreshToken(user);

    return sendSuccess(res, 'Token refreshed successfully', {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken
    });
  } catch (err) {
    logger.securityEvent('REFRESH', err.message);
    return sendError(res, 'Invalid or expired session. Please sign in again.', 401);
  }
};

/**
 * Log out user session.
 */
const logout = async (req, res, next) => {
  // Stateless token revocation logs the action
  const { refreshToken } = req.body;
  
  try {
    if (refreshToken) {
      const decoded = await authService.verifyRefreshToken(refreshToken).catch(() => null);
      if (decoded) {
        logger.authEvent('LOGOUT', decoded.email, true);
      }
    }
    return sendSuccess(res, 'Logged out successfully');
  } catch (err) {
    next(err);
  }
};

/**
 * Retrieve verified profile using token headers.
 */
const getMe = async (req, res, next) => {
  try {
    const user = await dbService.findUserById(req.user.uid);
    if (!user || !user.isActive) {
      return sendError(res, 'User session invalid or deactivated.', 404);
    }

    return sendSuccess(res, 'Profile retrieved successfully', {
      user: {
        uid: user.uid,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        address: user.address || '',
        avatar: user.avatar || '',
        role: user.role
      }
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Modify user password.
 */
const changePassword = async (req, res, next) => {
  const { currentPassword, newPassword } = req.body;
  const uid = req.user.uid;

  try {
    const user = await dbService.findUserById(uid);
    if (!user) {
      return sendError(res, 'User not found.', 404);
    }

    // Verify current password
    const isMatch = await authService.comparePassword(currentPassword, user.passwordHash);
    if (!isMatch) {
      return sendError(res, 'Current password is incorrect.', 400);
    }

    // Update password hash
    const newHash = await authService.hashPassword(newPassword);
    await dbService.updateUser(uid, { passwordHash: newHash });

    logger.authEvent('PASSWORD_CHANGE', user.email, true);
    return sendSuccess(res, 'Password updated successfully.');

  } catch (err) {
    next(err);
  }
};

/**
 * Initiate password recovery.
 */
const forgotPassword = async (req, res, next) => {
  const { email } = req.body;
  const targetEmail = email.toLowerCase().trim();

  try {
    const user = await dbService.findUserByEmail(targetEmail);
    if (!user) {
      // Prevent user enumeration: return success even if email is not found,
      // but do not log password reset link in the console
      logger.authEvent('FORGOT_PASSWORD_ATTEMPT', targetEmail, false, 'Email not found');
      return sendSuccess(res, 'If the email exists, a password reset link has been dispatched.');
    }

    const resetToken = authService.generateResetToken(targetEmail);
    await emailService.sendPasswordResetEmail(targetEmail, resetToken);

    logger.authEvent('FORGOT_PASSWORD', targetEmail, true);
    return sendSuccess(res, 'If the email exists, a password reset link has been dispatched.');

  } catch (err) {
    next(err);
  }
};

/**
 * Apply password reset token.
 */
const resetPassword = async (req, res, next) => {
  const { token, password } = req.body;

  try {
    const decoded = await authService.verifyResetToken(token);
    const user = await dbService.findUserByEmail(decoded.email);
    
    if (!user) {
      return sendError(res, 'Reset token invalid or user not found.', 404);
    }

    // Hash and update password
    const newHash = await authService.hashPassword(password);
    await dbService.updateUser(user.uid, { passwordHash: newHash });

    logger.authEvent('PASSWORD_RESET', user.email, true);
    return sendSuccess(res, 'Password has been reset successfully.');

  } catch (err) {
    return sendError(res, 'Password reset link has expired or is invalid.', 400);
  }
};

/**
 * Edit profile details.
 */
const updateProfile = async (req, res, next) => {
  const { fullName, phone, address, avatar } = req.body;
  const uid = req.user.uid;

  try {
    const updatedUser = await dbService.updateUser(uid, { fullName, phone, address, avatar });
    if (!updatedUser) {
      return sendError(res, 'User profile not found.', 404);
    }

    return sendSuccess(res, 'Profile details updated successfully.', {
      user: {
        uid: updatedUser.uid,
        fullName: updatedUser.fullName,
        email: updatedUser.email,
        phone: updatedUser.phone,
        address: updatedUser.address || '',
        avatar: updatedUser.avatar || '',
        role: updatedUser.role
      }
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  register,
  login,
  refresh,
  logout,
  getMe,
  changePassword,
  forgotPassword,
  resetPassword,
  updateProfile
};
