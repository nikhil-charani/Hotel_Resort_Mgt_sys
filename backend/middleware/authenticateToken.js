/**
 * JWT authentication middleware.
 * Intercepts requests to verify the authorization header and token.
 */
const jwt = require('jsonwebtoken');
const config = require('../config/env');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  // Expecting format: Bearer <token>
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access token required. Please sign in.'
    });
  }

  jwt.verify(token, config.JWT_SECRET, (err, decoded) => {
    if (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          message: 'Access token expired'
        });
      }
      return res.status(403).json({
        success: false,
        message: 'Invalid access token. Authorization revoked.'
      });
    }

    // Attach verified user payload to request
    req.user = {
      uid: decoded.uid,
      email: decoded.email,
      role: decoded.role
    };
    
    next();
  });
};

module.exports = authenticateToken;
