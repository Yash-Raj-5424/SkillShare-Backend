const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createRequest,
  getSentRequests,
  getReceivedRequests,
  updateRequestStatus
} = require('../controllers/requestController');

// All routes are protected
router.post('/', auth, createRequest);
router.get('/sent', auth, getSentRequests);
router.get('/received', auth, getReceivedRequests);
router.put('/:requestId/status', auth, updateRequestStatus);

module.exports = router;