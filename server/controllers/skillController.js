const Skill = require('../models/Skill');

// Create Skill
exports.createSkill = async (req, res) => {
    try {
        const { title, description, category } = req.body;
        const skill = new Skill({
            userId: req.user._id,
            title,
            description,
            category
        });
        await skill.save();
        res.status(201).json(skill);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get All Skills (with optional filters)
exports.getSkills = async (req, res) => {
    try {
        const skills = await Skill.find().populate('userId', 'name rating');
        res.json(skills);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete Skill
exports.deleteSkill = async (req, res) => {
    try {
        const skill = await Skill.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
        if (!skill) return res.status(404).json({ message: 'Skill not found or unauthorized' });
        res.json({ message: 'Skill deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
