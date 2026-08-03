/**
 * Role-based authorization middleware.
 * Verifies if the authenticated user's role is permitted to access the resource.
 */
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. No user context.'
      });
    }

    const hasRole = allowedRoles.includes(req.user.role);
    if (!hasRole) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Authorized roles: [${allowedRoles.join(', ')}]. Current role: ${req.user.role}.`
      });
    }

    next();
  };
};

module.exports = authorizeRoles;
