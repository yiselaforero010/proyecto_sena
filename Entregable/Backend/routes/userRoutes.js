const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

// Public
router.post('/register', userController.register);
router.post('/login', userController.login);

// Protected (Example: Get own profile)
router.get('/profile', authMiddleware, userController.getProfile);

// Admin only (Example: List all users)
router.get('/', authMiddleware, adminMiddleware, userController.getAllUsers);

module.exports = router;
