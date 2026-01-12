const router = require('express').Router();
const userController = require('../controllers/userController');
const auth = require('../middleware/auth');

router.get('/profile', auth, userController.getProfile);
router.put('/profile', auth, userController.updateProfile);
router.get('/search', userController.search); // Public search
router.get('/:id', userController.getUser);   // Public profile

module.exports = router;
