const Listing = require('../models/Listing');

// Get all fashion listings
const getListings = async (req, res) => {
  try {
    const listings = await Listing.find();
    res.status(200).json(listings);
  } catch (error) {
    res.status(500).json({ message: 'Could not get listings' });
  }
};

// Get one listing by its ID
const getListingById = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' });
    }

    res.status(200).json(listing);
  } catch (error) {
    res.status(400).json({ message: 'Invalid listing ID' });
  }
};

const createListing = async (req, res) => {
  try {
    const {
      title,
      category,
      size,
      condition,
      imageUrl,
      pricePerDay
    } = req.body;

    const listing = await Listing.create({
      ownerId: req.user._id,
      title,
      category,
      size,
      condition,
      imageUrl,
      pricePerDay
    });

    res.status(201).json(listing);
  } catch (error) {
    res.status(400).json({
      message: 'Could not create listing'
    });
  }
};

module.exports = {
  getListings,
  getListingById,
  createListing
};
