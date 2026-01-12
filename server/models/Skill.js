const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true } // e.g., "Programming", "Music"
}, { timestamps: true });

module.exports = mongoose.model('Skill', SkillSchema);
