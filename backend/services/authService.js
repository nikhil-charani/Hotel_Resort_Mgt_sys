/**
 * Authentication Business Logic Service.
 * Coordinates password hashing, JWT token issuance, verification, and session state.
 */
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const config = require('../config/env');
const dbService = require('./dbService');

/**
 * Hash password with bcrypt.
 * @param {string} password 
 * @returns {Promise<string>} Hashed password
 */
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(config.BCRYPT_SALT_ROUNDS);
  return await bcrypt.hash(password, salt);
};

/**
 * Compare plain text password with stored hash.
 * @param {string} password 
 * @param {string} hash 
 * @returns {Promise<boolean>} Match boolean
 */
const comparePassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};

/**
 * Generate access token (short expiration).
 * @param {Object} user 
 * @returns {string} Signed JWT
 */
const generateAccessToken = (user) => {
  return jwt.sign(
    { uid: user.uid, email: user.email, role: user.role },
    config.JWT_SECRET,
    { expiresIn: config.JWT_EXPIRES_IN }
  );
};

/**
 * Generate refresh token (long expiration).
 * @param {Object} user 
 * @returns {string} Signed JWT
 */
const generateRefreshToken = (user) => {
  return jwt.sign(
    { uid: user.uid, email: user.email, role: user.role },
    config.REFRESH_TOKEN_SECRET,
    { expiresIn: config.REFRESH_TOKEN_EXPIRES_IN }
  );
};

/**
 * Verify a refresh token.
 * @param {string} token 
 * @returns {Promise<Object>} Decoded token payload
 */
const verifyRefreshToken = async (token) => {
  return new Promise((resolve, reject) => {
    jwt.verify(token, config.REFRESH_TOKEN_SECRET, (err, decoded) => {
      if (err) {
        return reject(new Error('Invalid or expired refresh token'));
      }
      resolve(decoded);
    });
  });
};

/**
 * Generate password reset token (1 hour lifespan).
 * @param {string} email 
 * @returns {string} Signed reset JWT
 */
const generateResetToken = (email) => {
  return jwt.sign(
    { email },
    config.JWT_SECRET,
    { expiresIn: '1h' }
  );
};

/**
 * Verify a reset password token.
 * @param {string} token 
 * @returns {Promise<Object>} Decoded email payload
 */
const verifyResetToken = async (token) => {
  return new Promise((resolve, reject) => {
    jwt.verify(token, config.JWT_SECRET, (err, decoded) => {
      if (err) {
        return reject(new Error('Invalid or expired reset token'));
      }
      resolve(decoded);
    });
  });
};

module.exports = {
  hashPassword,
  comparePassword,
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  generateResetToken,
  verifyResetToken
};
