const User = require('../models/User');
const SwapRequest = require('../models/SwapRequest');

exports.getAllUsers = async (req, res) => {
    try {
        if (!req.user.isAdmin) return res.status(403).json({ message: 'Admin access required' });
        const users = await User.find().select('-password');
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.blockUser = async (req, res) => {
    try {
        if (!req.user.isAdmin) return res.status(403).json({ message: 'Admin access required' });
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.isBlocked = !user.isBlocked; // Toggle block
        await user.save();
        res.json({ message: `User ${user.isBlocked ? 'blocked' : 'unblocked'}`, user });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getAllSwaps = async (req, res) => {
    try {
        if (!req.user.isAdmin) return res.status(403).json({ message: 'Admin access required' });
        const swaps = await SwapRequest.find().populate('requesterId', 'name').populate('recipientId', 'name');
        res.json(swaps);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
