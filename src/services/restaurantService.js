/**
 * Frontend restaurant service.
 * Handles menu lookups, room service ordering, and order status updates.
 */

const apiRequest = async (url, method = 'GET', body = null, token = null) => {
  const headers = {
    'Content-Type': 'application/json'
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    method,
    headers
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(url, config);
  const json = await response.json();

  if (!response.ok) {
    throw new Error(json.message || 'API Request failed');
  }

  return json;
};

export const restaurantService = {
  /**
   * Fetch all menu items.
   */
  getMenu: async (token) => {
    const response = await apiRequest('/api/restaurant/menu', 'GET', null, token);
    return response.data.menu;
  },

  /**
   * Add a new menu item (Staff/Manager/Admin).
   */
  addMenuItem: async (itemData, token) => {
    const response = await apiRequest('/api/restaurant/menu', 'POST', itemData, token);
    return response.data.item;
  },

  /**
   * Update an existing menu item (Staff/Manager/Admin).
   */
  updateMenuItem: async (itemId, updateFields, token) => {
    const response = await apiRequest(`/api/restaurant/menu/${itemId}`, 'PUT', updateFields, token);
    return response.data.item;
  },

  /**
   * Delete a menu item (Staff/Manager/Admin).
   */
  deleteMenuItem: async (itemId, token) => {
    const response = await apiRequest(`/api/restaurant/menu/${itemId}`, 'DELETE', null, token);
    return response.data;
  },

  /**
   * Create a new food order (Guest/Customer).
   */
  createOrder: async (orderData, token) => {
    const response = await apiRequest('/api/restaurant/orders', 'POST', orderData, token);
    return response.data.order;
  },

  /**
   * Fetch orders for the logged-in guest (Guest/Customer).
   */
  getCustomerOrders: async (token) => {
    const response = await apiRequest('/api/restaurant/orders/customer', 'GET', null, token);
    return response.data.orders;
  },

  /**
   * Fetch all orders (Kitchen/Staff/Manager/Admin).
   */
  getRestaurantOrders: async (token) => {
    const response = await apiRequest('/api/restaurant/orders', 'GET', null, token);
    return response.data.orders;
  },

  /**
   * Transition preparation/delivery status (Kitchen/Staff/Manager/Admin).
   */
  updateOrderStatus: async (orderId, fields, token) => {
    const response = await apiRequest(`/api/restaurant/orders/${orderId}/status`, 'PUT', fields, token);
    return response.data.order;
  }
};
