const express = require('express');
const router = express.Router();
const {
  getClients,
  createClient
} = require('../controllers/clientController');

// Public routes
router.get('/', getClients);

// Admin routes
router.post('/', createClient);

module.exports = router;