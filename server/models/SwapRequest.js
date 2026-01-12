const mongoose = require('mongoose');

const SwapRequestSchema = new mongoose.Schema({
    requesterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    recipientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    skillRequested: { type: String, required: true }, // The skill user wants to learn
    skillOffered: { type: String }, // Optional: specific skill offered in return
    message: { type: String },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'rejected', 'cancelled'],
        default: 'pending'
    }
}, { timestamps: true });

module.exports = mongoose.model('SwapRequest', SwapRequestSchema);
