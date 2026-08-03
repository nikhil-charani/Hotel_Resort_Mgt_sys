const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const validRoles = [
  'admin',
  'manager',
  'receptionist',
  'customer',
  'housekeeping',
  'restaurant',
  'maintenance'
];

/**
 * Validation schema for registering a user.
 */
export const registerSchema = {
  email: {
    required: true,
    type: 'string',
    regex: emailRegex
  },
  password: {
    required: true,
    type: 'string',
    validate: (val) => typeof val === 'string' && val.length >= 6
  },
  name: {
    required: true,
    type: 'string',
    validate: (val) => typeof val === 'string' && val.trim().length > 0
  },
  role: {
    required: false,
    type: 'string',
    validate: (val) => validRoles.includes(val)
  }
};

/**
 * Validation schema for logging in a user.
 */
export const loginSchema = {
  email: {
    required: true,
    type: 'string',
    regex: emailRegex
  },
  password: {
    required: true,
    type: 'string'
  }
};

/**
 * Validation schema for forgot password request.
 */
export const forgotPasswordSchema = {
  email: {
    required: true,
    type: 'string',
    regex: emailRegex
  }
};

/**
 * Validation schema for resetting password.
 */
export const resetPasswordSchema = {
  password: {
    required: true,
    type: 'string',
    validate: (val) => typeof val === 'string' && val.length >= 6
  }
};
