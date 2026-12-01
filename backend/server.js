const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./db');
const listingRoutes = require('./routes/ListingRoutes');
const authRoutes = require('./routes/authRoutes');
const rentalApprovalRoutes = require('./routes/rentalApprovalRoutes');
const pickupReturnRoutes = require('./routes/pickupReturnRoutes');
const app = express();

app.use(cors());
app.use(express.json());

// Judy's authentication routes
app.use('/api/auth', authRoutes);

// Jomana's fashion listing routes
app.use('/api/listings', listingRoutes);

// Salma's rental approval routes
app.use('/api/rental-approvals', rentalApprovalRoutes);

// Hana's pickup and return routes
app.use('/api/pickup-returns', pickupReturnRoutes);

// Health check required by the project
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

const PORT = 3000;

// Connect to MongoDB before starting the server
async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Rentique backend running on port ${PORT}`);
  });
}

startServer();
