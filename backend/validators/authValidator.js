/**
 * Authentication request validators.
 * Uses Joi schema validation to enforce robust inputs for auth endpoints.
 */
const Joi = require('joi');
const { ALL_ROLES } = require('../constants/roles');

// Password security regex: minimum 8 characters, 1 uppercase, 1 lowercase, 1 number, 1 special character
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;

const passwordErrorMessage = 
  'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.';

// Helper middleware validator builder
const validateSchema = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) {
      const messages = error.details.map(detail => detail.message).join(', ');
      return res.status(400).json({
        success: false,
        message: messages
      });
    }
    next();
  };
};

// Register Schema validation
const registerSchema = Joi.object({
  fullName: Joi.string().trim().min(2).max(50).required().messages({
    'string.empty': 'Full name is required',
    'string.min': 'Full name must be at least 2 characters long'
  }),
  email: Joi.string().trim().lowercase().email().required().messages({
    'string.empty': 'Email is required',
    'string.email': 'Please enter a valid email address'
  }),
  phone: Joi.string().trim().min(5).max(20).required().messages({
    'string.empty': 'Phone number is required'
  }),
  password: Joi.string().pattern(passwordRegex).required().messages({
    'string.empty': 'Password is required',
    'string.pattern.base': passwordErrorMessage
  }),
  confirmPassword: Joi.any().equal(Joi.ref('password')).required().messages({
    'any.only': 'Confirm password must match new password',
    'any.required': 'Confirm password is required'
  })
});

// Login Schema validation
const loginSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().required().messages({
    'string.empty': 'Email is required',
    'string.email': 'Please enter a valid email address'
  }),
  password: Joi.string().required().messages({
    'string.empty': 'Password is required'
  }),
  requestedRole: Joi.string().valid(...ALL_ROLES, 'employee').required().messages({
    'any.only': 'Invalid access portal selected',
    'any.required': 'Portal role is required'
  })
});

// Change Password Schema validation
const changePasswordSchema = Joi.object({
  currentPassword: Joi.string().required().messages({
    'string.empty': 'Current password is required'
  }),
  newPassword: Joi.string().pattern(passwordRegex).required().messages({
    'string.empty': 'New password is required',
    'string.pattern.base': passwordErrorMessage
  }),
  confirmPassword: Joi.any().equal(Joi.ref('newPassword')).required().messages({
    'any.only': 'Confirm password must match new password',
    'any.required': 'Confirm password is required'
  })
});

// Forgot Password Schema validation
const forgotPasswordSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().required().messages({
    'string.empty': 'Email address is required',
    'string.email': 'Please enter a valid email address'
  })
});

// Reset Password Schema validation
const resetPasswordSchema = Joi.object({
  token: Joi.string().required().messages({
    'string.empty': 'Reset token is required'
  }),
  password: Joi.string().pattern(passwordRegex).required().messages({
    'string.empty': 'New password is required',
    'string.pattern.base': passwordErrorMessage
  }),
  confirmPassword: Joi.any().equal(Joi.ref('password')).required().messages({
    'any.only': 'Confirm password must match new password',
    'any.required': 'Confirm password is required'
  })
});

// Update Profile Schema validation
const updateProfileSchema = Joi.object({
  fullName: Joi.string().trim().min(2).max(50).required().messages({
    'string.empty': 'Full name is required',
    'string.min': 'Full name must be at least 2 characters long'
  }),
  phone: Joi.string().trim().min(5).max(20).required().messages({
    'string.empty': 'Phone number is required'
  }),
  address: Joi.string().trim().allow('').max(150).optional(),
  avatar: Joi.string().trim().allow('').optional()
});

module.exports = {
  validateRegister: validateSchema(registerSchema),
  validateLogin: validateSchema(loginSchema),
  validateChangePassword: validateSchema(changePasswordSchema),
  validateForgotPassword: validateSchema(forgotPasswordSchema),
  validateResetPassword: validateSchema(resetPasswordSchema),
  validateUpdateProfile: validateSchema(updateProfileSchema)
};
