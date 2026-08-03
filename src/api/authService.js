/**
 * Frontend Authentication API Service.
 * Interfaces with the backend auth endpoints.
 */

// Helper to standardise requests and handle error parsing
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

export const authService = {
  /**
   * Register a new Guest.
   */
  register: async (fullName, email, phone, password, confirmPassword) => {
    return await apiRequest('/api/auth/register', 'POST', {
      fullName,
      email,
      phone,
      password,
      confirmPassword
    });
  },

  /**
   * Log in user checking credentials and role.
   */
  login: async (email, password, requestedRole) => {
    return await apiRequest('/api/auth/login', 'POST', {
      email,
      password,
      requestedRole
    });
  },

  /**
   * Request a new access token using a refresh token.
   */
  refresh: async (refreshToken) => {
    return await apiRequest('/api/auth/refresh', 'POST', {
      refreshToken
    });
  },

  /**
   * Log out session.
   */
  logout: async (refreshToken) => {
    return await apiRequest('/api/auth/logout', 'POST', {
      refreshToken
    });
  },

  /**
   * Retrieve current user profile.
   */
  getMe: async (accessToken) => {
    return await apiRequest('/api/auth/me', 'GET', null, accessToken);
  },

  /**
   * Change user password.
   */
  changePassword: async (accessToken, currentPassword, newPassword, confirmPassword) => {
    return await apiRequest('/api/auth/change-password', 'POST', {
      currentPassword,
      newPassword,
      confirmPassword
    }, accessToken);
  },

  /**
   * Initiate password recovery.
   */
  forgotPassword: async (email) => {
    return await apiRequest('/api/auth/forgot-password', 'POST', {
      email
    });
  },

  /**
   * Apply reset token to change password.
   */
  resetPassword: async (token, password, confirmPassword) => {
    return await apiRequest('/api/auth/reset-password', 'POST', {
      token,
      password,
      confirmPassword
    });
  },

  /**
   * Update contact details.
   */
  updateProfile: async (accessToken, fullName, phone) => {
    return await apiRequest('/api/auth/profile', 'PUT', {
      fullName,
      phone
    }, accessToken);
  }
};
