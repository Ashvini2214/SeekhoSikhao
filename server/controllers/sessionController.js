const Session = require('../models/Session');
const User = require('../models/User');
const CreditTransaction = require('../models/CreditTransaction');

// Get My Sessions
exports.getMySessions = async (req, res) => {
    try {
        const sessions = await Session.find({
            $or: [{ teacherId: req.user._id }, { learnerId: req.user._id }]
        }).populate('teacherId', 'name').populate('learnerId', 'name').populate('swapRequestId', 'skillRequested');
        res.json(sessions);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Mark Session as Completed (Transfer Credits)
exports.completeSession = async (req, res) => {
    try {
        const session = await Session.findById(req.params.id);
        if (!session) return res.status(404).json({ message: 'Session not found' });
        if (session.status === 'completed') return res.status(400).json({ message: 'Session already completed' });

        // Ensure user is part of session (Only Learner should ideally confirm completion to release credits, or Teacher requests and Learner approves? 
        // For simplicity: Teacher marks complete, but system checks Learner balance. 
        // Better yet: Teacher marks "Complete", credits transfer immediately for this MVP).
        if (session.teacherId.toString() !== req.user._id && session.learnerId.toString() !== req.user._id) {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        const learner = await User.findById(session.learnerId);
        const teacher = await User.findById(session.teacherId);

        // Check if learner has credits
        if (learner.credits < session.durationHours) {
            return res.status(400).json({ message: 'Learner does not have enough credits' });
        }

        // Transfer Credits
        learner.credits -= session.durationHours;
        teacher.credits += session.durationHours;

        await learner.save();
        await teacher.save();

        // Update Session
        session.status = 'completed';
        await session.save();

        // Record Transaction
        const transaction = new CreditTransaction({
            fromUser: learner._id,
            toUser: teacher._id,
            amount: session.durationHours,
            reason: 'session_payment'
        });
        await transaction.save();

        res.json({ message: 'Session completed and credits transferred', session });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
