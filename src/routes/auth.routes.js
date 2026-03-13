const express = require('express');
const validateRequest = require('../middleware/validation.middleware');
const { validateRegister, validateLogin } = require('../validators/auth.validator');
const { register, login } = require('../controllers/auth.controller');

const router = express.Router();

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
router.post('/register', validateRegister, validateRequest, register);

/**
 * @route   POST /api/auth/login
 * @desc    Login user and get token
 * @access  Public
 */
router.post('/login', validateLogin, validateRequest, login);

module.exports = router;
