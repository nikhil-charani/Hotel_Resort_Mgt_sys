/**
 * Frontend user profile service.
 * Handles update requests for customer profile settings.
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

export const userService = {
  /**
   * Update guest profile details.
   */
  updateProfile: async (token, fullName, phone, address, avatar) => {
    return await apiRequest('/api/auth/profile', 'PUT', {
      fullName,
      phone,
      address,
      avatar
    }, token);
  },

  /**
   * Change guest account password.
   */
  changePassword: async (token, currentPassword, newPassword, confirmPassword) => {
    return await apiRequest('/api/auth/change-password', 'POST', {
      currentPassword,
      newPassword,
      confirmPassword
    }, token);
  }
};
