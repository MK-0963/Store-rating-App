const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');

// Admin-only: Add new store
router.post('/', storeController.createStore);

// Public: Get all stores
router.get('/', storeController.getStores);

// Get store by ID
router.get('/:id', storeController.getStoreById);

// Admin: Delete store
router.delete('/:id', storeController.deleteStore);

module.exports = router;
