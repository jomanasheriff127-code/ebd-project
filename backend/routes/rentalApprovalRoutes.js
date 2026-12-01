const express = require('express');
const router = express.Router();

const {
  getIncomingRequests,
  approveRequest,
  rejectRequest
} = require('../controllers/rentalApprovalController');

// TODO: add Judy's auth middleware to these routes when it is ready
router.get('/incoming', getIncomingRequests);
router.patch('/:id/approve', approveRequest);
router.patch('/:id/reject', rejectRequest);

module.exports = router;