const express = require('express');
const router = express.Router();

const {
  getListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
  getMyListings

} = require('../controllers/ListingController');

const { protect } = require('../middleware/authMiddleware');

// Public routes
router.get('/', getListings);
router.get('/mine', protect, getMyListings);
router.get('/:id', getListingById);

// Protected routes
router.post('/', protect, createListing);
router.put('/:id', protect, updateListing);
router.delete('/:id', protect, deleteListing);

module.exports = router;
