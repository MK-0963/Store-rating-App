const express = require('express');
const router = express.Router();
// const { submitRating, getStoreAverageRating } = require('../controllers/ratingController');
const { submitRating, getStoreAverageRating, getOwnerDashboardData } = require('../controllers/ratingController');

const authenticateUser = require('../middlewares/authMiddleware');

// POST /api/ratings
router.post('/', authenticateUser, submitRating);

// GET /api/ratings/:store_id/average
router.get('/:store_id/average', getStoreAverageRating);

router.get('/owner-dashboard', authenticateUser, getOwnerDashboardData);





module.exports = router;
