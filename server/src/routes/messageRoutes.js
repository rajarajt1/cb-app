const { Router } = require('express');
const controller = require('../controllers/messageController');
const auth = require('../middleware/auth');

const router = Router();

router.get('/', auth, controller.listMyMessages);
router.post('/', auth, controller.sendMessage);

module.exports = router;
