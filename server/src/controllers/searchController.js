const catchAsync = require('../utils/catchAsync');
const { store } = require('../services/inMemoryData');

const globalSearch = catchAsync(async (req, res) => {
  const q = String(req.query.q || '').toLowerCase().trim();

  if (!q) {
    return res.status(200).json({ creators: [], campaigns: [] });
  }

  const creators = store.creators.filter((item) => {
    return `${item.fullName} ${item.niche} ${item.bio}`.toLowerCase().includes(q);
  });

  const campaigns = store.campaigns.filter((item) => {
    return `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(q);
  });

  return res.status(200).json({ creators, campaigns });
});

module.exports = {
  globalSearch,
};
