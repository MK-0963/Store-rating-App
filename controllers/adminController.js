// const pool = require('../db');

// exports.getAdminDashboard = async (req, res) => {
//   try {
//     const usersResult = await pool.query('SELECT COUNT(*) FROM users');
//     const storesResult = await pool.query('SELECT COUNT(*) FROM stores');
//     const ratingsResult = await pool.query('SELECT COUNT(*) FROM ratings');

//     res.json({
//       totalUsers: parseInt(usersResult.rows[0].count),
//       totalStores: parseInt(storesResult.rows[0].count),
//       totalRatings: parseInt(ratingsResult.rows[0].count),
//     });
//   } catch (err) {
//     console.error('Error fetching admin dashboard:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };


const adminModel = require('../models/adminModel');

exports.getDashboard = async (req, res) => {
  try {
    const stats = await adminModel.getDashboardStats();
    res.json(stats);
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
