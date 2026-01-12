const router = require('express').Router();
const reviewController = require('../controllers/reviewController');
const auth = require('../middleware/auth');

router.post('/', auth, reviewController.createReview);
router.get('/', auth, reviewController.getReviews);

module.exports = router;
