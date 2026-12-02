const Listing = require('../models/Listing');

// Get all fashion listings
const getListings = async (req, res) => {
  try {
    const listings = await Listing.find()
      .populate('ownerId', 'name');

    res.status(200).json(listings);
  } catch (error) {
    res.status(500).json({
      message: 'Could not get listings'
    });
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

const updateListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        message: 'Listing not found'
      });
    }

    // Only the listing owner can edit it
    if (listing.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'You cannot edit this listing'
      });
    }

    const {
      title,
      category,
      size,
      condition,
      imageUrl,
      pricePerDay
    } = req.body;

    if (title !== undefined) listing.title = title;
    if (category !== undefined) listing.category = category;
    if (size !== undefined) listing.size = size;
    if (condition !== undefined) listing.condition = condition;
    if (imageUrl !== undefined) listing.imageUrl = imageUrl;
    if (pricePerDay !== undefined) listing.pricePerDay = pricePerDay;

    await listing.save();

    res.status(200).json(listing);
  } catch (error) {
    res.status(400).json({
      message: 'Could not update listing'
    });
  }
};

const deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({
        message: 'Listing not found'
      });
    }

    // Only the listing owner can delete it
    if (listing.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'You cannot delete this listing'
      });
    }

    await listing.deleteOne();

    res.status(200).json({
      message: 'Listing deleted successfully'
    });
  } catch (error) {
    res.status(400).json({
      message: 'Could not delete listing'
    });
  }
};

const getMyListings = async (req, res) => {
  try {
    const listings = await Listing.find({
      ownerId: req.user._id
    });

    res.status(200).json(listings);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch your listings'
    });
  }
};

module.exports = {
  getListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
  getMyListings
};
