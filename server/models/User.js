const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    bio: { type: String, default: '' },
    // Simplified listing of skills for profile display; actual matching uses Skill model or search
    skillsOffered: [{ type: String }],
    skillsWanted: [{ type: String }],
    availability: { type: String }, // e.g., "Weekends", "Evenings"
    credits: { type: Number, default: 3, min: 0 },
    rating: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
    isAdmin: { type: Boolean, default: false },
    isBlocked: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
