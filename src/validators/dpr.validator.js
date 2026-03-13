const { body } = require('express-validator');

/**
 * Validation rules for creating a Daily Progress Report (DPR)
 */
const createDprValidation = [
  body('date')
    .notEmpty()
    .withMessage('Date is required')
    .isISO8601()
    .withMessage('Date must be a valid date (YYYY-MM-DD)')
    .toDate(),

  body('workDescription')
    .notEmpty()
    .withMessage('Work description is required')
    .trim()
    .isLength({ min: 10 })
    .withMessage('Work description must be at least 10 characters'),

  body('weather')
    .notEmpty()
    .withMessage('Weather is required')
    .trim(),

  body('workerCount')
    .notEmpty()
    .withMessage('Worker count is required')
    .isInt({ min: 0 })
    .withMessage('Worker count must be a non-negative integer'),
];

module.exports = {
  createDprValidation,
};
