/**
 * Frontend room API service.
 * Connects components to room retrieval endpoints.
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

export const roomService = {
  /**
   * Fetch all rooms with filters.
   */
  getRooms: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== '') {
        params.append(key, val);
      }
    });

    const queryString = params.toString() ? `?${params.toString()}` : '';
    const response = await apiRequest(`/api/rooms${queryString}`, 'GET');
    return response.data.rooms;
  },

  /**
   * Get specific room details.
   */
  getRoomDetails: async (id) => {
    const response = await apiRequest(`/api/rooms/${id}`, 'GET');
    return response.data.room;
  }
};
