const express = require('express');
const router = express.Router();

const {
  getMyRentals,
  confirmPickup,
  confirmReturn
} = require('../controllers/pickupReturnController');

const { protect } = require('../middleware/authMiddleware');

// View approved, active and returned rentals
router.get('/', protect, getMyRentals);

// Confirm item pickup
router.patch('/:id/pickup', protect, confirmPickup);

// Confirm item return
router.patch('/:id/return', protect, confirmReturn);

module.exports = router;
