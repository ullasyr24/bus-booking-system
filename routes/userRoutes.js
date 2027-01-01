const express = require('express');

const router = express.Router();

const userController = require('../controllers/userController');

// POST /users
router.post('/', userController.addUser);

// GET /users
router.get('/', userController.getUsers);

module.exports = router;