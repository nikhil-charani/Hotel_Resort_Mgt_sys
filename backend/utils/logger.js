/**
 * Logging Utility.
 * Facilitates audit logging for server startup, validation errors, auth events,
 * and system operations, keeping secrets hidden.
 */

const info = (message, meta = {}) => {
  console.log(`[INFO] [${new Date().toISOString()}] ${message}`, Object.keys(meta).length ? meta : '');
};

const error = (message, err = null) => {
  console.error(`[ERROR] [${new Date().toISOString()}] ${message}`);
  if (err) {
    console.error(err);
  }
};

const authEvent = (action, email, success, reason = '') => {
  // Never log passwords, tokens, or JWTs. Only username/email audit trials.
  const statusStr = success ? 'SUCCESS' : 'FAILED';
  const reasonStr = reason ? ` (Reason: ${reason})` : '';
  console.log(`[AUTH-AUDIT] [${new Date().toISOString()}] Action: ${action} | User: ${email} | Status: ${statusStr}${reasonStr}`);
};

const securityEvent = (action, message) => {
  console.warn(`[SECURITY] [${new Date().toISOString()}] Warning: ${action} - ${message}`);
};

module.exports = {
  info,
  error,
  authEvent,
  securityEvent
};
