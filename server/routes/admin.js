const router = require('express').Router();
const adminController = require('../controllers/adminController');
const auth = require('../middleware/auth');

router.get('/users', auth, adminController.getAllUsers);
router.put('/users/:id/block', auth, adminController.blockUser);
router.get('/swaps', auth, adminController.getAllSwaps);

module.exports = router;
