import jwt from 'jsonwebtoken';

/**
 * Generates a JSON Web Token for the given user payload.
 * @param {Object} payload - Data to encode in the token.
 * @returns {string} - The signed JWT token.
 */
export const generateToken = (payload) => {
  const secret = process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';

  if (!secret) {
    throw new Error('JWT_SECRET is not configured in the environment variables.');
  }

  return jwt.sign(payload, secret, { expiresIn });
};

/**
 * Verifies a JSON Web Token.
 * @param {string} token - The JWT token to verify.
 * @returns {Object} - The decoded payload.
 * @throws {Error} - If verification fails (expired or invalid token).
 */
export const verifyToken = (token) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('JWT_SECRET is not configured in the environment variables.');
  }

  try {
    return jwt.verify(token, secret);
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw new Error('Token has expired');
    }
    throw new Error('Invalid token');
  }
};
