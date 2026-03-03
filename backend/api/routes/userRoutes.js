const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// endpoint POST /api/users/register
router.post('/register', userController.registerUser);

// endpoint POST /api/users/login
router.post('/login',userController.loginUser);

// endpoint GET /api/users/getUser
router.get('/:id', userController.getUserById);
module.exports = router;