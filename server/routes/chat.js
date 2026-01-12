const router = require('express').Router();
const Message = require('../models/Message');
const auth = require('../middleware/auth');

// Get Chat History
router.get('/:swapRequestId', auth, async (req, res) => {
    try {
        const messages = await Message.find({ swapRequestId: req.params.swapRequestId }).sort({ createdAt: 1 });
        res.json(messages);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
