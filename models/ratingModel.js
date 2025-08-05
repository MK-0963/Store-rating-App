const pool = require('../db');

// Create or update a rating
exports.createOrUpdateRating = async ({ user_id, store_id, rating }) => {
  const existing = await pool.query(
    'SELECT * FROM ratings WHERE user_id = $1 AND store_id = $2',
    [user_id, store_id]
  );

  if (existing.rows.length > 0) {
    return await pool.query(
      'UPDATE ratings SET rating = $1, updated_at = NOW() WHERE user_id = $2 AND store_id = $3 RETURNING *',
      [rating, user_id, store_id]
    );
  }

  return await pool.query(
    'INSERT INTO ratings (user_id, store_id, rating) VALUES ($1, $2, $3) RETURNING *',
    [user_id, store_id, rating]
  );
};

// Get average rating for a store
exports.getStoreAverageRating = async (store_id) => {
  const result = await pool.query(
    'SELECT AVG(rating)::numeric(10,2) AS average FROM ratings WHERE store_id = $1',
    [store_id]
  );
  return result.rows[0];
};

// Get all ratings for a specific store
exports.getRatingsByStore = async (store_id) => {
  return await pool.query(
    'SELECT * FROM ratings WHERE store_id = $1',
    [store_id]
  );
};

// Get specific user rating for a store
exports.getUserRatingForStore = async (user_id, store_id) => {
  return await pool.query(
    'SELECT * FROM ratings WHERE user_id = $1 AND store_id = $2',
    [user_id, store_id]
  );
};

// ✅ Get all ratings (for GET /api/ratings)
exports.getAllRatings = async () => {
  return await pool.query(
    'SELECT * FROM ratings ORDER BY updated_at DESC'
  );
};

// ✅ Get ratings given to all stores owned by a specific store owner
exports.getRatingsByOwner = async (owner_id) => {
  const result = await pool.query(`
    SELECT 
      r.*, 
      s.name AS store_name, 
      u.name AS user_name
    FROM ratings r
    JOIN stores s ON r.store_id = s.id
    JOIN users u ON r.user_id = u.id
    WHERE s.owner_id = $1
    ORDER BY r.updated_at DESC
  `, [owner_id]);

  return result;
};
