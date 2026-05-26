const { Router } = require('express');
const controller = require('../controllers/applicationController');
const auth = require('../middleware/auth');
const allowRoles = require('../middleware/role');

const router = Router();

router.get('/mine', auth, allowRoles('creator'), controller.listMyApplications);
router.post('/', auth, allowRoles('creator'), controller.applyToCampaign);

module.exports = router;
