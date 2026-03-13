const { body } = require('express-validator');

/**
 * Validation rules for creating a project
 */
const createProjectValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Project name is required')
    .isLength({ min: 3, max: 150 })
    .withMessage('Project name must be between 3 and 150 characters'),

  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ min: 10, max: 2000 })
    .withMessage('Description must be between 10 and 2000 characters'),

  body('startDate')
    .notEmpty()
    .withMessage('Start date is required')
    .isISO8601()
    .withMessage('Start date must be a valid date (YYYY-MM-DD format)'),

  body('endDate')
    .notEmpty()
    .withMessage('End date is required')
    .isISO8601()
    .withMessage('End date must be a valid date (YYYY-MM-DD format)'),

  body('status')
    .optional()
    .isIn(['planned', 'active', 'completed'])
    .withMessage('Status must be planned, active, or completed'),

  body('budget')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Budget must be a positive number'),

  body('location')
    .optional()
    .trim()
    .isLength({ min: 2, max: 200 })
    .withMessage('Location must be between 2 and 200 characters'),
];

/**
 * Validation rules for updating a project
 */
const updateProjectValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3, max: 150 }),
  
  body('description')
    .optional()
    .trim()
    .isLength({ min: 10, max: 2000 }),

  body('startDate')
    .optional()
    .isISO8601(),

  body('endDate')
    .optional()
    .isISO8601(),

  body('status')
    .optional()
    .isIn(['planned', 'active', 'completed']),

  body('budget')
    .optional()
    .isFloat({ min: 0 }),

  body('location')
    .optional()
    .trim()
    .isLength({ min: 2, max: 200 }),
];

module.exports = {
  createProjectValidation,
  updateProjectValidation,
};
