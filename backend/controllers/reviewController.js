const Review = require('../models/Review');
const Rental = require('../models/Rental');
const mongoose = require('mongoose');

// CREATE REVIEW
const createReview = async (req, res) => {
    try {
        const { rentalId, rating, comment } = req.body;
        const reviewerId = req.user?.id;

        if (!reviewerId) {
            return res.status(401).json({
                message: 'Please log in first'
            });
        }

        if (!mongoose.isValidObjectId(rentalId)) {
            return res.status(400).json({
                message: 'Invalid rental ID'
            });
        }

        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            return res.status(400).json({
                message: 'Rating must be between 1 and 5 stars'
            });
        }

        if (typeof comment !== 'string' || !comment.trim()) {
            return res.status(400).json({
                message: 'Please write a comment'
            });
        }

        const rental = await Rental.findById(rentalId);

        if (!rental) {
            return res.status(404).json({
                message: 'Rental not found'
            });
        }

        if (rental.renterId.toString() !== reviewerId.toString()) {
            return res.status(403).json({
                message: 'You can only review your own rentals'
            });
        }

        if (rental.status !== 'returned') {
            return res.status(403).json({
                message: 'You can only review completed rentals'
            });
        }

        const existingReview = await Review.findOne({ rentalId });

        if (existingReview) {
            return res.status(409).json({
                message: 'You have already reviewed this rental'
            });
        }

        const review = await Review.create({
            rentalId,
            reviewerId,
            rating,
            comment
        });

        res.status(201).json(review);

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'This rental has already been reviewed'
            });
        }

        res.status(500).json({
            message: 'Error creating review'
        });
    }
};


// GET REVIEWS AND AVERAGE RATING
const getReviews = async (req, res) => {
    try {
        const { listingId } = req.params;

        if (!mongoose.isValidObjectId(listingId)) {
            return res.status(400).json({
                message: 'Invalid listing ID'
            });
        }

        const rentals = await Rental.find({
            listingId: listingId,
            status: 'returned'
        });

        const rentalIds = rentals.map(rental => rental._id);

        const reviews = await Review.find({
            rentalId: { $in: rentalIds }
        }).sort({ createdAt: -1 });

        let totalRating = 0;

        reviews.forEach(review => {
            totalRating += review.rating;
        });

        const averageRating = reviews.length > 0
            ? totalRating / reviews.length
            : 0;

        res.status(200).json({
            reviews: reviews,
            averageRating: Number(averageRating.toFixed(1)),
            totalReviews: reviews.length
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error retrieving reviews'
        });
    }
};


// UPDATE REVIEW
const updateReview = async (req, res) => {
    try {
        const { reviewId } = req.params;
        const { rating, comment } = req.body;
        const reviewerId = req.user?.id;

        if (!reviewerId) {
            return res.status(401).json({
                message: 'Please log in first'
            });
        }

        if (!mongoose.isValidObjectId(reviewId)) {
            return res.status(400).json({
                message: 'Invalid review ID'
            });
        }

        const review = await Review.findById(reviewId);

        if (!review) {
            return res.status(404).json({
                message: 'Review not found'
            });
        }

        if (review.reviewerId.toString() !== reviewerId.toString()) {
            return res.status(403).json({
                message: 'You can only edit your own reviews'
            });
        }

        if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
            return res.status(400).json({
                message: 'Rating must be between 1 and 5 stars'
            });
        }

        if (typeof comment !== 'string' || !comment.trim()) {
            return res.status(400).json({
                message: 'Please write a comment'
            });
        }

        review.rating = rating;
        review.comment = comment;

        await review.save();

        res.status(200).json({
            message: 'Review updated successfully',
            review: review
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error updating review'
        });
    }
};


// DELETE REVIEW
const deleteReview = async (req, res) => {
    try {
        const { reviewId } = req.params;
        const reviewerId = req.user?.id;

        if (!reviewerId) {
            return res.status(401).json({
                message: 'Please log in first'
            });
        }

        if (!mongoose.isValidObjectId(reviewId)) {
            return res.status(400).json({
                message: 'Invalid review ID'
            });
        }

        const review = await Review.findById(reviewId);

        if (!review) {
            return res.status(404).json({
                message: 'Review not found'
            });
        }

        if (review.reviewerId.toString() !== reviewerId.toString()) {
            return res.status(403).json({
                message: 'You can only delete your own reviews'
            });
        }

        await review.deleteOne();

        res.status(200).json({
            message: 'Review deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error deleting review'
        });
    }
};


module.exports = {
    createReview,
    getReviews,
    updateReview,
    deleteReview
};