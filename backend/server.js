const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./db');
const listingRoutes = require('./routes/ListingRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const authRoutes = require('./routes/authRoutes');
const rentalApprovalRoutes = require('./routes/rentalApprovalRoutes');
const pickupReturnRoutes = require('./routes/pickupReturnRoutes');
const rentalRequestRoutes = require('./routes/rentalRequestRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Authentication routes
app.use('/api/auth', authRoutes);

// Fashion listing routes
app.use('/api/listings', listingRoutes);

// Review and rating routes
app.use('/api/reviews', reviewRoutes);

// Rental approval routes
app.use('/api/rental-approvals', rentalApprovalRoutes);

// Pickup and return routes
app.use('/api/pickup-returns', pickupReturnRoutes);

// Rental request routes
app.use('/api/rentals', rentalRequestRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

const PORT = 3000;

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Rentique backend running on port ${PORT}`);
  });
}

startServer();