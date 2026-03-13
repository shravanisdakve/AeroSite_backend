const express = require('express');
const authenticate = require('../middleware/auth.middleware');
const validateRequest = require('../middleware/validation.middleware');
const { createDprValidation } = require('../validators/dpr.validator');
const { createDpr, getProjectDprs } = require('../controllers/dpr.controller');

// mergeParams: true allows access to project ID from parent router
const router = express.Router({ mergeParams: true });

router.use(authenticate);

/**
 * @route   POST /api/projects/:id/dpr
 * @desc    Submit a daily report
 * @access  Private
 */
router.post('/', createDprValidation, validateRequest, createDpr);

/**
 * @route   GET /api/projects/:id/dpr
 * @desc    Get all daily reports for a project
 * @access  Private
 */
router.get('/', getProjectDprs);

module.exports = router;
