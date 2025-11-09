const Request = require('../models/Request');

// Create a new request
exports.createRequest = async (req, res) => {
  try {
    const { tutorId, skill, message } = req.body;
    const request = new Request({
      requestor: req.user.id,
      tutor: tutorId,
      skill,
      message
    });

    const savedRequest = await request.save();
    await savedRequest.populate('requestor tutor', 'name email');
    res.status(201).json(savedRequest);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get requests sent by user
exports.getSentRequests = async (req, res) => {
  try {
    const requests = await Request.find({ requestor: req.user.id })
      .populate('tutor', 'name email')
      .sort({ requestDate: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get requests received by user
exports.getReceivedRequests = async (req, res) => {
  try {
    const requests = await Request.find({ tutor: req.user.id })
      .populate('requestor', 'name email')
      .sort({ requestDate: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update request status
exports.updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const request = await Request.findById(req.params.requestId);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Ensure only the tutor can update the status
    if (request.tutor.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this request' });
    }

    request.status = status;
    await request.save();
    await request.populate('requestor tutor', 'name email');
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};