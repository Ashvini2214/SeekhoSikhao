const mongoose = require('mongoose');

const CreditTransactionSchema = new mongoose.Schema({
    fromUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Null if system
    toUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    reason: { type: String, required: true } // e.g., 'session_payment', 'admin_gift', 'signup_bonus'
}, { timestamps: true });

module.exports = mongoose.model('CreditTransaction', CreditTransactionSchema);
