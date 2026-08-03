/**
 * Centralized error handling middleware.
 * Formats errors and logs them to the console, hiding stack traces from clients.
 */
const errorHandler = (err, req, res, next) => {
  // Log detailed error information inside the backend terminal
  console.error(`[API ERROR] ${req.method} ${req.originalUrl}:`, err);

  // Check if error is a validation error (like Joi validation)
  if (err.isJoi) {
    return res.status(400).json({
      success: false,
      message: err.details.map(detail => detail.message).join(', ')
    });
  }

  // Handle standard custom error status codes
  const statusCode = err.status || 500;
  
  // Clean error response
  res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? 'Something went wrong. Please try again later.' : err.message
  });
};

module.exports = errorHandler;
