import { auth as firebaseAuth } from '../config/firebase.js';

/**
 * Health Check Controller
 * Returns server diagnostics and confirmation that the backend is active.
 *
 * GET /
 * GET /api/v1/health
 */
export const getHealthStatus = (req, res) => {
  const healthCheck = {
    status: 'success',
    message: 'Hotel Management Backend Running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(), // server uptime in seconds
    env: process.env.NODE_ENV || 'development',
    services: {
      firebaseAdmin: firebaseAuth ? 'initialized' : 'not initialized'
    }
  };

  res.status(200).json(healthCheck);
};
