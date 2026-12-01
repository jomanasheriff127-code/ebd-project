const express = require('express');
const router = express.Router();

const {
  getListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing
} = require('../controllers/ListingController');

// Public routes
router.get('/', getListings);
router.get('/:id', getListingById);

// Protected routes will be added here after Judy
// finishes the authentication middleware.
// POST /         -> createListing
// PUT /:id       -> updateListing
// DELETE /:id    -> deleteListing

module.exports = router;

