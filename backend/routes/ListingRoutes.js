const express = require('express');
const router = express.Router();

const {
  getListings,
  getListingById
} = require('../controllers/ListingController');

// Get all listings
router.get('/', getListings);

// Get one listing
router.get('/:id', getListingById);

module.exports = router;
