const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');

// Get current user profile
router.get('/me', usersController.getMe);

// Update current user profile
router.put('/me', usersController.updateMe);

// Admin: list users
router.get('/', usersController.listUsers);

// Admin: get user by id
router.get('/:id', usersController.getById);

// Admin: delete user
router.delete('/:id', usersController.removeById);

module.exports = router;



