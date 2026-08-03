import { auth as firebaseAuth } from '../config/firebase.js';
import { verifyToken } from '../utils/jwt.js';
import { UnauthorizedError, ForbiddenError } from '../utils/errors.js';

/**
 * Protect routes using custom backend JWT.
 * Verifies the token and adds user claims to the request object.
 */
export const protect = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      throw new UnauthorizedError('You are not logged in. Please provide a token in the authorization header.');
    }

    try {
      const decoded = verifyToken(token);
      req.user = decoded; // Expected keys: id, email, role, etc.
      next();
    } catch (err) {
      throw new UnauthorizedError(err.message || 'Invalid or expired token.');
    }
  } catch (error) {
    next(error);
  }
};

/**
 * Protect routes using Firebase Auth ID token directly.
 * Useful when the frontend authenticates directly with Firebase Client SDK
 * and sends the raw ID token to this backend.
 */
export const firebaseProtect = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      throw new UnauthorizedError('No authentication token provided.');
    }

    if (!firebaseAuth) {
      throw new Error('Firebase Admin Auth service is not initialized on the server.');
    }

    try {
      const decodedToken = await firebaseAuth.verifyIdToken(token);
      
      // Standardize the user object payload for downstream middleware
      req.user = {
        id: decodedToken.uid,
        email: decodedToken.email,
        name: decodedToken.name,
        picture: decodedToken.picture,
        role: decodedToken.role || 'user', // Support custom claims if set, default to user
        firebase: true
      };
      
      next();
    } catch (err) {
      throw new UnauthorizedError(`Firebase Authentication failed: ${err.message}`);
    }
  } catch (error) {
    next(error);
  }
};

/**
 * Flexible middleware that accepts EITHER a custom JWT OR a Firebase ID Token.
 * Allows gradual migration or parallel authentication methods.
 */
export const authenticate = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      throw new UnauthorizedError('Authentication required. Please log in.');
    }

    // Try custom JWT verification first
    try {
      const decoded = verifyToken(token);
      req.user = decoded;
      return next();
    } catch (jwtErr) {
      // If JWT fails and Firebase is configured, try verifying Firebase token
      if (firebaseAuth) {
        try {
          const decodedFirebase = await firebaseAuth.verifyIdToken(token);
          req.user = {
            id: decodedFirebase.uid,
            email: decodedFirebase.email,
            name: decodedFirebase.name,
            picture: decodedFirebase.picture,
            role: decodedFirebase.role || 'user',
            firebase: true
          };
          return next();
        } catch (firebaseErr) {
          throw new UnauthorizedError('Authentication failed: Invalid custom JWT or Firebase token.');
        }
      } else {
        throw new UnauthorizedError(jwtErr.message || 'Invalid token.');
      }
    }
  } catch (error) {
    next(error);
  }
};

/**
 * Restrict access to specific roles.
 * Must be executed after an authentication middleware.
 *
 * @param {...string} roles - List of allowed roles, e.g. 'admin', 'manager', 'receptionist'.
 * @returns {Function} Express middleware.
 */
export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new UnauthorizedError('User authentication not established.'));
    }

    if (!roles.includes(req.user.role)) {
      return next(new ForbiddenError('You do not have permission to perform this action.'));
    }

    next();
  };
};
