const Rental = require('../models/Rental');
const Listing = require('../models/Listing');

// Get approved, active and returned rentals
const getMyRentals = async (req, res) => {
  try {
    const userId = req.user._id;

    const myListings = await Listing.find({
      ownerId: userId
    }).select('_id');

    const listingIds = myListings.map(listing => listing._id);

    const rentals = await Rental.find({
      $or: [
        { renterId: userId },
        { listingId: { $in: listingIds } }
      ],
      status: { $in: ['approved', 'active', 'returned'] }
    })
      .populate({
  path: 'listingId',
  select: 'title imageUrl pricePerDay ownerId',
  populate: {
    path: 'ownerId',
    select: 'name'
  }
})
.populate('renterId', 'name')
.sort({ startDate: 1 });
    res.status(200).json(rentals);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to retrieve rentals'
    });
  }
};

// Confirm that an approved rental has been picked up
const confirmPickup = async (req, res) => {
  try {
    const rental = await Rental.findById(req.params.id)
      .populate('listingId');

    if (!rental) {
      return res.status(404).json({
        message: 'Rental not found'
      });
    }

    if (!rental.listingId ||
        rental.listingId.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Only the item owner can confirm pickup'
      });
    }

    const updatedRental = await Rental.findOneAndUpdate(
      { _id: rental._id, status: 'approved' },
      {
        $set: {
          status: 'active',
          pickupDate: new Date()
        }
      },
      { new: true, runValidators: true }
    );

    if (!updatedRental) {
      return res.status(400).json({
        message: 'Only approved rentals can be picked up'
      });
    }

    res.status(200).json({
      message: 'Pickup confirmed successfully',
      rental: updatedRental
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to confirm pickup'
    });
  }
};

// Confirm that an active rental has been returned
const confirmReturn = async (req, res) => {
  try {
    const rental = await Rental.findById(req.params.id)
      .populate('listingId');

    if (!rental) {
      return res.status(404).json({
        message: 'Rental not found'
      });
    }

    if (!rental.listingId ||
        rental.listingId.ownerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Only the item owner can confirm return'
      });
    }

    const updatedRental = await Rental.findOneAndUpdate(
      {
        _id: rental._id,
        status: 'active',
        pickupDate: { $exists: true, $ne: null }
      },
      {
        $set: {
          status: 'returned',
          returnDate: new Date()
        }
      },
      { new: true, runValidators: true }
    );

    if (!updatedRental) {
      return res.status(400).json({
        message: 'The item must be picked up before it can be returned'
      });
    }

    res.status(200).json({
      message: 'Return confirmed successfully',
      rental: updatedRental
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to confirm return'
    });
  }
};

module.exports = {
  getMyRentals,
  confirmPickup,
  confirmReturn
};

