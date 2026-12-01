const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  size: {
    type: String,
    required: true
  },
  condition: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String
  },
  pricePerDay: {
    type: Number,
    required: true,
    min: 0
  }
});

module.exports = mongoose.model('Listing', listingSchema);
