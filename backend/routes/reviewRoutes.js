const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

const {
    createReview,
    getReviews,
    updateReview,
    deleteReview
} = require('../controllers/reviewController');

// Create a review
router.post('/', protect, createReview);

// Get all reviews for a listing
router.get('/listing/:listingId', getReviews);

// Update a review
router.put('/:reviewId', protect, updateReview);

// Delete a review
router.delete('/:reviewId', protect, deleteReview);

module.exports = router;