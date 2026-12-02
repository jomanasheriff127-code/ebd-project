
const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

const {
  createRentalRequest,
  getMyRentalRequests,
  getRentalRequestById
} = require('../controllers/rentalRequestController');

// Submit a rental request (logged-in users only)
router.post('/', protect, createRentalRequest);

// Get my rental requests
router.get('/my', protect, getMyRentalRequests);

// Get one rental request
router.get('/:id', protect, getRentalRequestById);

module.exports = router;
