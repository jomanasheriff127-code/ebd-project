const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');
const {
  getIncomingRequests,
  approveRequest,
  rejectRequest
} = require('../controllers/rentalApprovalController');

// Only logged-in users can reach these routes
router.get('/incoming', protect, getIncomingRequests);
router.patch('/:id/approve', protect, approveRequest);
router.patch('/:id/reject', protect, rejectRequest);

module.exports = router;