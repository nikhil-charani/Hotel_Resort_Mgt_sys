/**
 * Restaurant operations controller.
 * Manages menus CRUD endpoints and room service guest order cycles.
 */
const restaurantService = require('../services/restaurantService');
const { sendSuccess, sendError } = require('../utils/response');

/**
 * Fetch full food menu catalog.
 */
const getMenu = async (req, res, next) => {
  try {
    const menu = await restaurantService.getMenuItems();
    return sendSuccess(res, 'Menu catalog retrieved successfully.', { menu });
  } catch (err) {
    next(err);
  }
};

/**
 * Fetch a specific menu item by ID.
 */
const getMenuItem = async (req, res, next) => {
  try {
    const item = await restaurantService.getMenuItemById(req.params.id);
    if (!item) {
      return sendError(res, 'Menu item not found.', 404);
    }
    return sendSuccess(res, 'Menu item retrieved successfully.', { item });
  } catch (err) {
    next(err);
  }
};

/**
 * Add a new gourmet dish to the menu catalog (Staff/Manager/Admin only).
 */
const addMenuItem = async (req, res, next) => {
  try {
    const item = await restaurantService.addMenuItem(req.body);
    return sendSuccess(res, 'Gourmet menu item created successfully.', { item }, 201);
  } catch (err) {
    next(err);
  }
};

/**
 * Update an existing menu item (Staff/Manager/Admin only).
 */
const updateMenuItem = async (req, res, next) => {
  try {
    const item = await restaurantService.updateMenuItem(req.params.id, req.body);
    return sendSuccess(res, 'Menu item updated successfully.', { item });
  } catch (err) {
    next(err);
  }
};

/**
 * Delete a menu item from the catalog (Staff/Manager/Admin only).
 */
const deleteMenuItem = async (req, res, next) => {
  try {
    const result = await restaurantService.deleteMenuItem(req.params.id);
    return sendSuccess(res, 'Menu item removed successfully.', result);
  } catch (err) {
    next(err);
  }
};

/**
 * Place a new food order (Customer/Guest only).
 */
const placeOrder = async (req, res, next) => {
  try {
    const orderData = {
      ...req.body,
      customerId: req.user.uid,
      customerName: req.user.fullName
    };
    const order = await restaurantService.createFoodOrder(orderData);
    return sendSuccess(res, 'Room service order placed successfully.', { order }, 201);
  } catch (err) {
    next(err);
  }
};

/**
 * Get all orders log (Kitchen/Manager/Admin only).
 */
const getOrders = async (req, res, next) => {
  try {
    const orders = await restaurantService.getOrders();
    return sendSuccess(res, 'Food orders log retrieved successfully.', { orders });
  } catch (err) {
    next(err);
  }
};

/**
 * Fetch details of a single order.
 */
const getOrder = async (req, res, next) => {
  try {
    const order = await restaurantService.getOrderById(req.params.id);
    if (!order) {
      return sendError(res, 'Order not found.', 404);
    }
    // Access validation: Customer can only view their own order
    if (req.user.role === 'guest' && order.customerId !== req.user.uid) {
      return sendError(res, 'Access denied. You can only inspect your own food orders.', 403);
    }
    return sendSuccess(res, 'Order details retrieved successfully.', { order });
  } catch (err) {
    next(err);
  }
};

/**
 * Fetch orders placed by the currently logged-in guest (Customer/Guest only).
 */
const getCustomerOrders = async (req, res, next) => {
  try {
    const orders = await restaurantService.getOrdersByCustomer(req.user.uid);
    return sendSuccess(res, 'Your food orders history retrieved successfully.', { orders });
  } catch (err) {
    next(err);
  }
};

/**
 * Update order preparation and delivery status (Staff/Manager/Admin only).
 */
const updateStatus = async (req, res, next) => {
  try {
    const order = await restaurantService.updateOrderStatus(req.params.id, req.body);
    return sendSuccess(res, 'Order status updated successfully.', { order });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getMenu,
  getMenuItem,
  addMenuItem,
  updateMenuItem,
  deleteMenuItem,
  placeOrder,
  getOrders,
  getOrder,
  getCustomerOrders,
  updateStatus
};
