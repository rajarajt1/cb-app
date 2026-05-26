const { Router } = require('express');
const controller = require('../controllers/authController');
const auth = require('../middleware/auth');

const router = Router();

router.post('/signup', controller.signup);
router.post('/login', controller.login);
router.get('/me', auth, controller.me);

module.exports = router;
