const catchAsync = require('../utils/catchAsync');
const { store } = require('../services/inMemoryData');

const listCreators = catchAsync(async (req, res) => {
  const { category, audienceMin, engagementMin, q } = req.query;

  const creators = store.creators.filter((creator) => {
    const categoryMatch = category
      ? String(creator.niche).toLowerCase() === String(category).toLowerCase()
      : true;
    const audienceMatch = audienceMin
      ? Number(creator.audienceSize) >= Number(audienceMin)
      : true;
    const engagementMatch = engagementMin
      ? Number(creator.engagementRate) >= Number(engagementMin)
      : true;
    const queryMatch = q
      ? `${creator.fullName} ${creator.bio} ${creator.niche}`
          .toLowerCase()
          .includes(String(q).toLowerCase())
      : true;

    return categoryMatch && audienceMatch && engagementMatch && queryMatch;
  });

  return res.status(200).json({ creators });
});

const getCreatorById = catchAsync(async (req, res) => {
  const creator = store.creators.find((item) => item.id === req.params.id);
  if (!creator) {
    return res.status(404).json({ message: 'Creator not found' });
  }
  return res.status(200).json({ creator });
});

const getMyCreatorProfile = catchAsync(async (req, res) => {
  const creator = store.creators.find((item) => item.userId === req.user.id);
  if (!creator) {
    return res.status(404).json({ message: 'Creator profile not found' });
  }
  return res.status(200).json({ creator });
});

const updateMyCreatorProfile = catchAsync(async (req, res) => {
  const creator = store.creators.find((item) => item.userId === req.user.id);
  if (!creator) {
    return res.status(404).json({ message: 'Creator profile not found' });
  }

  const {
    fullName,
    niche,
    audienceSize,
    engagementRate,
    bio,
    socialLinks,
    pastWork,
  } = req.body || {};

  if (fullName !== undefined) creator.fullName = fullName;
  if (niche !== undefined) creator.niche = niche;
  if (audienceSize !== undefined) creator.audienceSize = Number(audienceSize) || 0;
  if (engagementRate !== undefined) creator.engagementRate = Number(engagementRate) || 0;
  if (bio !== undefined) creator.bio = bio;
  if (socialLinks !== undefined) creator.socialLinks = socialLinks;
  if (pastWork !== undefined) creator.pastWork = Array.isArray(pastWork) ? pastWork : [];
  creator.updatedAt = new Date().toISOString();

  return res.status(200).json({ creator });
});

module.exports = {
  listCreators,
  getCreatorById,
  getMyCreatorProfile,
  updateMyCreatorProfile,
};
