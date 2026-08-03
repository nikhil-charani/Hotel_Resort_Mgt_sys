import { BadRequestError } from '../utils/errors.js';

/**
 * Middleware wrapper for request validation.
 * Supports simple object-based validation or custom validation functions (e.g. Joi/Zod/Yup).
 *
 * @param {Object|Function} schema - Validation schema object or a validate function.
 * @param {string} [source='body'] - The request source to validate: 'body', 'query', or 'params'.
 * @returns {Function} Express middleware.
 *
 * @example
 * // Simple object validation:
 * router.post('/login', validate({
 *   email: { required: true, type: 'string' },
 *   password: { required: true, type: 'string' }
 * }), controller.login);
 */
export const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const data = req[source];

    if (!data) {
      return next(new BadRequestError(`Missing request ${source}`));
    }

    try {
      // 1. If schema is a validation function (compatible with Joi/Zod etc.)
      if (typeof schema === 'function') {
        const result = schema(data);
        // If result has an error property (common Joi style)
        if (result && result.error) {
          const message = typeof result.error === 'string' 
            ? result.error 
            : result.error.details?.map(d => d.message).join(', ') || result.error.message;
          throw new BadRequestError(message);
        }
        // If result is just a boolean or custom format, continue
        if (result === false) {
          throw new BadRequestError('Validation failed.');
        }
        return next();
      }

      // 2. Simple object validation fallback (built-in validation)
      if (typeof schema === 'object' && schema !== null) {
        const errors = [];

        for (const [field, rules] of Object.entries(schema)) {
          const val = data[field];

          // Check if field is required
          if (rules.required && (val === undefined || val === null || val === '')) {
            errors.push(`Field '${field}' is required.`);
            continue;
          }

          // If present, check types and patterns
          if (val !== undefined && val !== null) {
            if (rules.type && typeof val !== rules.type) {
              errors.push(`Field '${field}' must be of type '${rules.type}'.`);
            }
            if (rules.regex && !rules.regex.test(String(val))) {
              errors.push(`Field '${field}' does not match the required format.`);
            }
            if (rules.validate && typeof rules.validate === 'function') {
              const customValid = rules.validate(val);
              if (!customValid) {
                errors.push(`Field '${field}' failed custom validation.`);
              }
            }
          }
        }

        if (errors.length > 0) {
          throw new BadRequestError(errors.join(' '));
        }
      }

      next();
    } catch (err) {
      next(err instanceof BadRequestError ? err : new BadRequestError(err.message));
    }
  };
};
