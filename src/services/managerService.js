/**
 * Frontend manager API service.
 * Interfaces dashboard components to intelligence endpoints.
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

export const managerService = {
  /**
   * Get overall dashboard counts and stats.
   */
  getDashboardStats: async (token) => {
    const response = await apiRequest('/api/manager/dashboard', 'GET', null, token);
    return response.data;
  },

  /**
   * Get overall bookings catalog list.
   */
  getBookings: async (token) => {
    const response = await apiRequest('/api/manager/bookings', 'GET', null, token);
    return response.data.bookings;
  },

  /**
   * Fetch daily/monthly revenue reports and metrics.
   */
  getRevenue: async (token) => {
    const response = await apiRequest('/api/manager/revenue', 'GET', null, token);
    return response.data;
  },

  /**
   * Fetch active staff performance roster.
   */
  getStaff: async (token) => {
    const response = await apiRequest('/api/manager/staff', 'GET', null, token);
    return response.data.staff;
  },

  /**
   * Fetch customer review rating logs and commentaries.
   */
  getReviews: async (token) => {
    const response = await apiRequest('/api/manager/reviews', 'GET', null, token);
    return response.data;
  }
};
