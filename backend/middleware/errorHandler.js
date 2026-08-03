import { AppError } from '../utils/errors.js';

/**
 * Express centralized error handling middleware.
 * Formats errors and sends structured JSON responses.
 */
export const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  // Handle specific library/runtime errors
  let error = { ...err };
  error.message = err.message;
  error.stack = err.stack;

  // 1. JWT verification errors
  if (err.name === 'JsonWebTokenError') {
    error = new AppError('Invalid token. Please log in again.', 401);
  }
  if (err.name === 'TokenExpiredError') {
    error = new AppError('Your token has expired. Please log in again.', 401);
  }

  // 2. Firebase Admin errors
  if (err.code && err.code.startsWith('auth/')) {
    let message = 'Authentication error';
    let statusCode = 401;

    switch (err.code) {
      case 'auth/id-token-expired':
        message = 'Firebase ID token has expired.';
        break;
      case 'auth/invalid-id-token':
        message = 'Invalid Firebase ID token.';
        break;
      case 'auth/user-disabled':
        message = 'This user account has been disabled.';
        statusCode = 403;
        break;
      case 'auth/user-not-found':
        message = 'No user found with the provided credentials.';
        statusCode = 404;
        break;
      default:
        message = err.message;
    }
    error = new AppError(message, statusCode);
  }

  // Environment-specific response formatting
  if (process.env.NODE_ENV === 'development') {
    sendErrorDev(error, res);
  } else {
    sendErrorProd(error, res);
  }
};

/**
 * Format and send detailed error info in development.
 */
const sendErrorDev = (err, res) => {
  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
    error: err,
    stack: err.stack
  });
};

/**
 * Format and send clean error info in production (hide internal details).
 */
const sendErrorProd = (err, res) => {
  // Operational, trusted error: send message to client
  if (err.isOperational) {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message
    });
  } 
  // Programming or other unknown error: don't leak details
  else {
    console.error('CRITICAL ERROR 💥:', err);
    res.status(500).json({
      status: 'error',
      message: 'Something went wrong on the server.'
    });
  }
};
