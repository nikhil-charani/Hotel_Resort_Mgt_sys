/**
 * API Response Utility.
 * Provides helper functions for standardizing Express JSON response structures.
 */

/**
 * Send standard success response.
 * @param {Object} res Express response object
 * @param {string} message Description message
 * @param {Object} data Response data load
 * @param {number} status HTTP status code (default 200)
 */
const sendSuccess = (res, message = 'Operation completed successfully', data = {}, status = 200) => {
  return res.status(status).json({
    success: true,
    message,
    data
  });
};

/**
 * Send standard error response.
 * @param {Object} res Express response object
 * @param {string} message Error description
 * @param {number} status HTTP status code (default 500)
 */
const sendError = (res, message = 'Internal server error occurred', status = 500) => {
  return res.status(status).json({
    success: false,
    message
  });
};

module.exports = {
  sendSuccess,
  sendError
};
