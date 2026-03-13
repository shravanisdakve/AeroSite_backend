const { validationResult } = require('express-validator');

/**
 * Validation error handler middleware
 * Checks for validation errors from express-validator
 * Returns 400 if validation fails, otherwise calls next()
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(error => ({
        field: error.param,
        message: error.msg,
        location: error.location,
      })),
    });
  }
  
  next();
};

module.exports = validateRequest;
