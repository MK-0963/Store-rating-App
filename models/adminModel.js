// const pool = require('../db');

// exports.getDashboardStats = async () => {
//   const totalUsers = await pool.query('SELECT COUNT(*) FROM users');
//   const totalStores = await pool.query('SELECT COUNT(*) FROM stores');
//   const totalRatings = await pool.query('SELECT COUNT(*) FROM ratings');

//   return {
//     total_users: parseInt(totalUsers.rows[0].count),
//     total_stores: parseInt(totalStores.rows[0].count),
//     total_ratings: parseInt(totalRatings.rows[0].count),
//   };
// };


const pool = require('../db');

exports.getDashboardStats = async () => {
  const totalUsers = await pool.query('SELECT COUNT(*) FROM users');
  const totalStores = await pool.query('SELECT COUNT(*) FROM stores');
  const totalRatings = await pool.query('SELECT COUNT(*) FROM ratings');

  return {
    total_users: parseInt(totalUsers.rows[0].count),
    total_stores: parseInt(totalStores.rows[0].count),
    total_ratings: parseInt(totalRatings.rows[0].count),
  };
};
