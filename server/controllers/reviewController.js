const Review = require('../models/Review');
const User = require('../models/User');
const Session = require('../models/Session');

exports.createReview = async (req, res) => {
    try {
        const { sessionId, rating, comment } = req.body;

        const session = await Session.findById(sessionId);
        if (!session) return res.status(404).json({ message: 'Session not found' });
        if (session.status !== 'completed') return res.status(400).json({ message: 'Session must be completed to review' });

        // Determine reviewee (The other person)
        let revieweeId;
        if (session.teacherId.toString() === req.user._id) {
            revieweeId = session.learnerId;
        } else if (session.learnerId.toString() === req.user._id) {
            revieweeId = session.teacherId;
        } else {
            return res.status(403).json({ message: 'Unauthorized' });
        }

        // Create Review
        const review = new Review({
            sessionId,
            reviewerId: req.user._id,
            revieweeId,
            rating,
            comment
        });
        await review.save();

        // Update User Rating
        const reviewee = await User.findById(revieweeId);
        const totalRating = (reviewee.rating * reviewee.ratingCount) + rating;
        reviewee.ratingCount += 1;
        reviewee.rating = totalRating / reviewee.ratingCount;
        await reviewee.save();

        res.status(201).json(review);
    } catch (err) {
        if (err.code === 11000) return res.status(400).json({ message: 'You have already reviewed this session' });
        res.status(500).json({ message: err.message });
    }
};

exports.getReviews = async (req, res) => {
    try {
        // Get reviews FOR the current user
        const reviews = await Review.find({ revieweeId: req.user._id }).populate('reviewerId', 'name');
        res.json(reviews);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
