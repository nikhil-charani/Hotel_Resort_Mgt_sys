/**
 * Role Constants.
 * Centralized list of supported user roles across the application.
 */
const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  RECEPTIONIST: 'receptionist',
  HOUSEKEEPING: 'housekeeping',
  RESTAURANT: 'restaurant',
  MAINTENANCE: 'maintenance',
  GUEST: 'guest'
};

const ALL_ROLES = Object.values(ROLES);

// Helper list for staff members
const STAFF_ROLES = [
  ROLES.RECEPTIONIST,
  ROLES.HOUSEKEEPING,
  ROLES.RESTAURANT,
  ROLES.MAINTENANCE
];

module.exports = {
  ROLES,
  ALL_ROLES,
  STAFF_ROLES
};
