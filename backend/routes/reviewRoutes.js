const express = require('express');
const router = express.Router();

const {
    createReview,
    getReviews,
    updateReview,
    deleteReview
} = require('../controllers/reviewController');

// Create a review
router.post('/', createReview);

// Get all reviews for a listing
router.get('/listing/:listingId', getReviews);

// Update a review
router.put('/:reviewId', updateReview);

// Delete a review
router.delete('/:reviewId', deleteReview);

module.exports = router;