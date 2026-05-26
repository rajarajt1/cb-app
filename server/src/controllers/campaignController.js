const catchAsync = require('../utils/catchAsync');
const { store, nextId } = require('../services/inMemoryData');

const listCampaigns = catchAsync(async (req, res) => {
  const { category, status, q } = req.query;

  const campaigns = store.campaigns.filter((campaign) => {
    const categoryMatch = category
      ? String(campaign.category).toLowerCase() === String(category).toLowerCase()
      : true;
    const statusMatch = status
      ? String(campaign.status).toLowerCase() === String(status).toLowerCase()
      : true;
    const queryMatch = q
      ? `${campaign.title} ${campaign.description}`
          .toLowerCase()
          .includes(String(q).toLowerCase())
      : true;

    return categoryMatch && statusMatch && queryMatch;
  });

  return res.status(200).json({ campaigns });
});

const getCampaignById = catchAsync(async (req, res) => {
  const campaign = store.campaigns.find((item) => item.id === req.params.id);
  if (!campaign) {
    return res.status(404).json({ message: 'Campaign not found' });
  }
  return res.status(200).json({ campaign });
});

const createCampaign = catchAsync(async (req, res) => {
  const { title, description, category, budget } = req.body || {};

  if (!title || !description || !category) {
    return res.status(400).json({ message: 'title, description, and category are required' });
  }

  const campaign = {
    id: nextId('campaign'),
    ownerId: req.user.id,
    title: String(title),
    description: String(description),
    category: String(category),
    budget: Number(budget) || 0,
    status: 'open',
    createdAt: new Date().toISOString(),
  };

  store.campaigns.push(campaign);

  return res.status(201).json({ campaign });
});

const listMyCampaigns = catchAsync(async (req, res) => {
  const campaigns = store.campaigns.filter((item) => item.ownerId === req.user.id);
  return res.status(200).json({ campaigns });
});

module.exports = {
  listCampaigns,
  getCampaignById,
  createCampaign,
  listMyCampaigns,
};
