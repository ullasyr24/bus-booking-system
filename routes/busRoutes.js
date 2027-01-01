const express = require('express');

const router = express.Router();

const busController = require('../controllers/busController');

// POST /buses
router.post('/', busController.addBus);

// GET /buses/available/:seats
router.get('/available/:seats', busController.getAvailableBuses);

module.exports = router;