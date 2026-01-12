const User = require('../models/User');
const Skill = require('../models/Skill');

// Get Current User Profile
exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Update Profile
exports.updateProfile = async (req, res) => {
    try {
        const updates = req.body;
        delete updates.password; // Prevent password update here
        delete updates.credits; // Prevent credit manipulation
        delete updates.email; // Prevent email change for now

        const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get Public Profile
exports.getUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Get user's skill listings
        const skills = await Skill.find({ userId: user._id });

        res.json({ user, skills });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Search Users/Skills
exports.search = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) return res.json([]);

        // Search in Skills
        const skills = await Skill.find({
            $or: [
                { title: { $regex: q, $options: 'i' } },
                { description: { $regex: q, $options: 'i' } },
                { category: { $regex: q, $options: 'i' } }
            ]
        }).populate('userId', 'name email rating ratingCount');

        res.json(skills);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
