const express = require('express');
const authenticate = require('../middleware/auth.middleware');
const authorizeRoles = require('../middleware/role.middleware');
const validateRequest = require('../middleware/validation.middleware');
const { 
  createProjectValidation, 
  updateProjectValidation 
} = require('../validators/project.validator');
const {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} = require('../controllers/project.controller');

const router = express.Router();

// All project routes require authentication
router.use(authenticate);

/**
 * @route   POST /api/projects
 * @desc    Create a new project
 * @access  Private (Admin, Manager)
 */
router.post(
  '/',
  authorizeRoles('admin', 'manager'),
  createProjectValidation,
  validateRequest,
  createProject
);

/**
 * @route   GET /api/projects
 * @desc    Get all projects
 * @access  Private
 */
router.get('/', getProjects);

/**
 * @route   GET /api/projects/:id
 * @desc    Get project details
 * @access  Private
 */
router.get('/:id', getProjectById);

/**
 * @route   PUT /api/projects/:id
 * @desc    Update project
 * @access  Private (Admin, Manager)
 */
router.put(
  '/:id',
  authorizeRoles('admin', 'manager'),
  updateProjectValidation,
  validateRequest,
  updateProject
);

/**
 * @route   DELETE /api/projects/:id
 * @desc    Delete project
 * @access  Private (Admin)
 */
router.delete('/:id', authorizeRoles('admin'), deleteProject);

module.exports = router;
