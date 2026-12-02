
const Rental = require('../models/Rental');
const Listing = require('../models/Listing');

// Create a rental request
const createRentalRequest = async (req, res) => {
  try {
    const { listingId, startDate, endDate } = req.body;

    if (!listingId || !startDate || !endDate) {
      return res.status(400).json({
        message: 'Please provide the listing ID, start date and end date'
      });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return res.status(400).json({
        message: 'Invalid rental dates'
      });
    }

    if (end <= start) {
      return res.status(400).json({
        message: 'End date must be after start date'
      });
    }

    const listing = await Listing.findById(listingId);

    if (!listing) {
      return res.status(404).json({
        message: 'Listing not found'
      });
    }

    const duration = Math.ceil(
      (end - start) / (1000 * 60 * 60 * 24)
    );

    const totalPrice = duration * listing.pricePerDay;

    const rental = await Rental.create({
      listingId,
      renterId: req.user._id,
      startDate: start,
      endDate: end,
      totalPrice,
      status: 'pending'
    });

    res.status(201).json({
      message: 'Rental request submitted successfully',
      rental
    });

  } catch (error) {
    res.status(400).json({
      message: 'Could not create rental request'
    });
  }
};

// Get rental requests made by the logged-in customer
const getMyRentalRequests = async (req, res) => {
  try {
    const rentals = await Rental.find({
      renterId: req.user._id
    })
      .populate('renterId', 'name')
      .populate({
        path: 'listingId',
        populate: {
          path: 'ownerId',
          select: 'name'
        }
      });

    res.status(200).json(rentals);

  } catch (error) {
    res.status(500).json({
      message: 'Could not get your rental requests'
    });
  }
};

// Get one rental request by ID
const getRentalRequestById = async (req, res) => {
  try {
    const rental = await Rental.findOne({
      _id: req.params.id,
      renterId: req.user._id
    }).populate('listingId');

    if (!rental) {
      return res.status(404).json({
        message: 'Rental request not found'
      });
    }

    res.status(200).json(rental);

  } catch (error) {
    res.status(400).json({
      message: 'Invalid rental request ID'
    });
  }
};

module.exports = {
  createRentalRequest,
  getMyRentalRequests,
  getRentalRequestById
};
