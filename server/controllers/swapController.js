const SwapRequest = require('../models/SwapRequest');
const Session = require('../models/Session');
const User = require('../models/User');

// Create Swap Request
exports.createRequest = async (req, res) => {
    try {
        const { recipientId, skillRequested, message } = req.body;

        // Prevent requesting yourself
        if (req.user._id === recipientId) return res.status(400).json({ message: 'Cannot request swap with yourself' });

        const request = new SwapRequest({
            requesterId: req.user._id,
            recipientId,
            skillRequested,
            message
        });
        await request.save();
        res.status(201).json(request);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get My Requests (Incoming and Outgoing)
exports.getMyRequests = async (req, res) => {
    try {
        const requests = await SwapRequest.find({
            $or: [{ requesterId: req.user._id }, { recipientId: req.user._id }]
        }).populate('requesterId', 'name').populate('recipientId', 'name');
        res.json(requests);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update Status (Accept/Reject)
exports.updateStatus = async (req, res) => {
    try {
        const { status } = req.body; // accepted, rejected
        const request = await SwapRequest.findById(req.params.id);

        if (!request) return res.status(404).json({ message: 'Request not found' });

        // Only recipient can accept/reject (unless cancelling)
        if (request.recipientId.toString() !== req.user._id && status !== 'cancelled') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        request.status = status;
        await request.save();

        // If accepted, create a Session
        if (status === 'accepted') {
            const session = new Session({
                swapRequestId: request._id,
                teacherId: request.recipientId, // Recipient is the one teaching the requested skill
                learnerId: request.requesterId,
                status: 'scheduled',
                scheduledTime: new Date() // Placeholder, should be negotiated
            });
            await session.save();
            return res.json({ request, session });
        }

        res.json({ request });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
