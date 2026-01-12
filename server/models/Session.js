const mongoose = require('mongoose');

const SessionSchema = new mongoose.Schema({
    swapRequestId: { type: mongoose.Schema.Types.ObjectId, ref: 'SwapRequest' },
    teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    learnerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    scheduledTime: { type: Date },
    durationHours: { type: Number, default: 1 },
    status: {
        type: String,
        enum: ['scheduled', 'completed', 'cancelled'],
        default: 'scheduled'
    },
    googleMeetLink: { type: String } // Optional: for future
}, { timestamps: true });

module.exports = mongoose.model('Session', SessionSchema);
