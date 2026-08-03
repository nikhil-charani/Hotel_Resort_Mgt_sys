/**
 * Manager routes configuration.
 * Maps management endpoints to managerController handlers under JWT and role validation.
 */
const express = require('express');
const router = express.Router();
const managerController = require('../controllers/managerController');
const authenticateToken = require('../middleware/authenticateToken');

// Middleware to enforce manager access only
const requireManager = (req, res, next) => {
  if (req.user && req.user.role === 'manager') {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Authorized managers only.'
    });
  }
};

// All endpoints require validation and manager role scope
router.use(authenticateToken);
router.use(requireManager);

router.get('/dashboard', managerController.getDashboardStats);
router.get('/bookings', managerController.getBookings);
router.get('/revenue', managerController.getRevenue);
router.get('/staff', managerController.getStaff);
router.get('/reviews', managerController.getReviews);

module.exports = router;
