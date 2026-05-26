const { Router } = require('express');

const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');
const creatorRoutes = require('./creatorRoutes');
const campaignRoutes = require('./campaignRoutes');
const applicationRoutes = require('./applicationRoutes');
const messageRoutes = require('./messageRoutes');
const searchRoutes = require('./searchRoutes');

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/creators', creatorRoutes);
router.use('/campaigns', campaignRoutes);
router.use('/applications', applicationRoutes);
router.use('/messages', messageRoutes);
router.use('/search', searchRoutes);

module.exports = router;
