/**
 * Restaurant routes configuration.
 * Maps menu and order API endpoints to restaurantController handlers.
 */
const express = require('express');
const router = express.Router();
const restaurantController = require('../controllers/restaurantController');
const authenticateToken = require('../middleware/authenticateToken');

// Access guards
const requireStaffOrManagement = (req, res, next) => {
  const allowed = ['restaurant', 'manager', 'admin'];
  if (req.user && allowed.includes(req.user.role)) {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Restaurant staff or management permissions required.'
    });
  }
};

const requireGuest = (req, res, next) => {
  if (req.user && req.user.role === 'guest') {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Guest accounts only.'
    });
  }
};

// All restaurant routes require JWT authentication
router.use(authenticateToken);

// --- MENU ENDPOINTS ---
// Public viewing of menu (Any authenticated user: guest, staff, manager, admin)
router.get('/menu', restaurantController.getMenu);
router.get('/menu/:id', restaurantController.getMenuItem);

// CRUD menu items (Staff/Management only)
router.post('/menu', requireStaffOrManagement, restaurantController.addMenuItem);
router.put('/menu/:id', requireStaffOrManagement, restaurantController.updateMenuItem);
router.delete('/menu/:id', requireStaffOrManagement, restaurantController.deleteMenuItem);

// --- ORDERS ENDPOINTS ---
// Placing order & viewing own orders history (Guest only)
router.post('/orders', requireGuest, restaurantController.placeOrder);
router.get('/orders/customer', requireGuest, restaurantController.getCustomerOrders);

// View active kitchen queues & single orders (Staff/Management only)
router.get('/orders', requireStaffOrManagement, restaurantController.getOrders);
router.get('/orders/:id', restaurantController.getOrder);

// Kitchen status progression (Staff/Management only)
router.put('/orders/:id/status', requireStaffOrManagement, restaurantController.updateStatus);

module.exports = router;
