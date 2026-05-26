const { Router } = require('express');
const controller = require('../controllers/campaignController');
const auth = require('../middleware/auth');
const allowRoles = require('../middleware/role');

const router = Router();

router.get('/', controller.listCampaigns);
router.get('/mine', auth, allowRoles('business'), controller.listMyCampaigns);
router.get('/:id', controller.getCampaignById);
router.post('/', auth, allowRoles('business'), controller.createCampaign);

module.exports = router;
