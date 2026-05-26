const { Router } = require('express');
const controller = require('../controllers/creatorController');
const auth = require('../middleware/auth');
const allowRoles = require('../middleware/role');

const router = Router();

router.get('/', controller.listCreators);
router.get('/me/profile', auth, allowRoles('creator'), controller.getMyCreatorProfile);
router.put('/me/profile', auth, allowRoles('creator'), controller.updateMyCreatorProfile);
router.get('/:id', controller.getCreatorById);

module.exports = router;
