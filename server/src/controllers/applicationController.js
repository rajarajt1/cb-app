const catchAsync = require('../utils/catchAsync');
const { store, nextId } = require('../services/inMemoryData');

const applyToCampaign = catchAsync(async (req, res) => {
  const { campaignId, proposal } = req.body || {};
  if (!campaignId || !proposal) {
    return res.status(400).json({ message: 'campaignId and proposal are required' });
  }

  const campaign = store.campaigns.find((item) => item.id === campaignId);
  if (!campaign) {
    return res.status(404).json({ message: 'Campaign not found' });
  }

  const creator = store.creators.find((item) => item.userId === req.user.id);
  if (!creator) {
    return res.status(400).json({ message: 'Creator profile required before applying' });
  }

  const alreadyApplied = store.applications.find(
    (item) => item.campaignId === campaignId && item.creatorId === creator.id
  );

  if (alreadyApplied) {
    return res.status(409).json({ message: 'You already applied to this campaign' });
  }

  const application = {
    id: nextId('application'),
    campaignId,
    creatorId: creator.id,
    creatorUserId: req.user.id,
    proposal: String(proposal),
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  store.applications.push(application);

  return res.status(201).json({ application });
});

const listMyApplications = catchAsync(async (req, res) => {
  const applications = store.applications.filter((item) => item.creatorUserId === req.user.id);
  return res.status(200).json({ applications });
});

module.exports = {
  applyToCampaign,
  listMyApplications,
};
