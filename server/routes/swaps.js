const router = require('express').Router();
const swapController = require('../controllers/swapController');
const auth = require('../middleware/auth');

router.post('/', auth, swapController.createRequest);
router.get('/', auth, swapController.getMyRequests);
router.put('/:id', auth, swapController.updateStatus);

module.exports = router;
