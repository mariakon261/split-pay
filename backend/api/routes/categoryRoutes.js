const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

// endpoint GET /api/categories
router.get('/', categoryController.getAllCategories);
module.exports = router;