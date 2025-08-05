// const express = require('express');
// const router = express.Router();
// const { getAdminDashboard } = require('../controllers/adminController');
// const { authenticateUser, authorizeRoles } = require('../middleware/auth');

// router.get('/dashboard', authenticateUser, authorizeRoles('admin'), getAdminDashboard);

// module.exports = router;


const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// Sample route for admin dashboard
router.get('/dashboard', adminController.getDashboard);

module.exports = router;
