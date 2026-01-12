const router = require('express').Router();
const sessionController = require('../controllers/sessionController');
const auth = require('../middleware/auth');

router.get('/', auth, sessionController.getMySessions);
router.post('/:id/complete', auth, sessionController.completeSession);

module.exports = router;
