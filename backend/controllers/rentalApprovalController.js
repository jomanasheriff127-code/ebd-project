const mongoose = require('mongoose');
const Rental = require('../models/Rental');
const Listing = require('../models/Listing');
require('../models/User');

// The logged-in user is attached by Judy's protect middleware
function getUserId(req) {
  return req.user?._id;
}

// GET incoming requests for listings I own
const getIncomingRequests = async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Not logged in' });

    const myListings = await Listing.find({ ownerId: userId }).select('_id');
    const listingIds = myListings.map(l => l._id);

    const requests = await Rental.find({ listingId: { $in: listingIds } })
      .populate('listingId', 'title imageUrl pricePerDay')
      .populate('renterId', 'name email')
      .sort({ startDate: 1 });

    res.status(200).json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Shared logic for approve/reject
const decide = async (req, res, newStatus) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Not logged in' });

        // A badly formed id can't match any request
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Request not found' });
    }

    const rental = await Rental.findById(req.params.id).populate('listingId');
    if (!rental || !rental.listingId) return res.status(404).json({ message: 'Request not found' });

    // Only the owner of the item can decide
    if (rental.listingId.ownerId.toString() !== userId.toString()) {
      return res.status(403).json({ message: 'You are not the owner of this item' });
    }

    // Cannot decide twice
    if (rental.status !== 'pending') {
      return res.status(400).json({ message: `Request is already ${rental.status}` });
    }

    // When approving, make sure the dates don't clash with another approved rental
    if (newStatus === 'approved') {
      const clash = await Rental.findOne({
        _id: { $ne: rental._id },
        listingId: rental.listingId._id,
        status: { $in: ['approved', 'active'] },
        startDate: { $lte: rental.endDate },
        endDate: { $gte: rental.startDate }
      });
      if (clash) {
        return res.status(409).json({ message: 'Item is already booked for these dates' });
      }
    }

        rental.status = newStatus;
    await rental.save();

    // After approving, automatically reject other pending requests
    // for the same item whose dates overlap (the item is no longer free)
    let autoRejected = 0;
    if (newStatus === 'approved') {
      const result = await Rental.updateMany(
        {
          _id: { $ne: rental._id },
          listingId: rental.listingId._id,
          status: 'pending',
          startDate: { $lte: rental.endDate },
          endDate: { $gte: rental.startDate }
        },
        { status: 'rejected' }
      );
      autoRejected = result.modifiedCount;
    }

    res.status(200).json({ ...rental.toObject(), autoRejected });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const approveRequest = (req, res) => decide(req, res, 'approved');
const rejectRequest = (req, res) => decide(req, res, 'rejected');

module.exports = { getIncomingRequests, approveRequest, rejectRequest };