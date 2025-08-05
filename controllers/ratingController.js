// const Rating = require('../models/ratingModel');

// // Submit a new rating or update if already rated
// exports.submitRating = async (req, res) => {
//   try {
//     const { store_id, rating } = req.body;
//     const user_id = req.user.id;

//     const result = await Rating.createOrUpdateRating({ user_id, store_id, rating });

//     res.status(200).json({ message: 'Rating submitted', rating: result.rows[0] });
//   } catch (err) {
//     console.error('Error submitting rating:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// // Update a rating (optional route, functionally same as submitRating)
// exports.updateRating = async (req, res) => {
//   try {
//     const { store_id, rating } = req.body;
//     const user_id = req.user.id;

//     const result = await Rating.createOrUpdateRating({ user_id, store_id, rating });

//     res.status(200).json({ message: 'Rating updated', rating: result.rows[0] });
//   } catch (err) {
//     console.error('Error updating rating:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// // Get all ratings (optional: can be filtered or paginated)
// exports.getRatings = async (req, res) => {
//   try {
//     const result = await Rating.getAllRatings(); // you must define this in ratingModel.js
//     res.status(200).json(result.rows);
//   } catch (err) {
//     console.error('Error fetching ratings:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// // Get average rating for a store
// exports.getStoreAverageRating = async (req, res) => {
//   try {
//     const { store_id } = req.params;
//     const result = await Rating.getStoreAverageRating(store_id);
//     res.json(result);
//   } catch (err) {
//     console.error('Error fetching average rating:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// exports.getRatings = async (req, res) => {
//     try {
//       const result = await Rating.getAllRatings(); // You'll need to add this method in model
//       res.json(result.rows);
//     } catch (err) {
//       console.error('Error fetching ratings:', err);
//       res.status(500).json({ error: 'Internal server error' });
//     }
//   };
  



const Rating = require('../models/ratingModel');

// Submit a new rating or update if already rated
exports.submitRating = async (req, res) => {
  try {
    const { store_id, rating } = req.body;
    const user_id = req.user.id;

    const result = await Rating.createOrUpdateRating({ user_id, store_id, rating });

    res.status(200).json({ message: 'Rating submitted', rating: result.rows[0] });
  } catch (err) {
    console.error('Error submitting rating:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Update a rating (functionally same as submitRating)
exports.updateRating = async (req, res) => {
  try {
    const { store_id, rating } = req.body;
    const user_id = req.user.id;

    const result = await Rating.createOrUpdateRating({ user_id, store_id, rating });

    res.status(200).json({ message: 'Rating updated', rating: result.rows[0] });
  } catch (err) {
    console.error('Error updating rating:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get all ratings (optional)
exports.getRatings = async (req, res) => {
  try {
    const result = await Rating.getAllRatings(); // Define this in ratingModel.js
    res.status(200).json(result.rows);
  } catch (err) {
    console.error('Error fetching ratings:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get average rating for a store
exports.getStoreAverageRating = async (req, res) => {
  try {
    const { store_id } = req.params;
    const result = await Rating.getStoreAverageRating(store_id);
    res.status(200).json(result);
  } catch (err) {
    console.error('Error fetching average rating:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// ✅ Get store owner's dashboard data
exports.getOwnerDashboardData = async (req, res) => {
  try {
    const owner_id = req.user.id;
    const result = await Rating.getRatingsByOwner(owner_id); // implement this in ratingModel.js

    // Calculate average
    const ratings = result.rows;
    const total = ratings.reduce((sum, r) => sum + r.rating, 0);
    const average = ratings.length > 0 ? total / ratings.length : 0;

    res.status(200).json({
      average_rating: average.toFixed(2),
      ratings,
    });
  } catch (err) {
    console.error('Error fetching owner dashboard data:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
