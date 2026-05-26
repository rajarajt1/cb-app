const catchAsync = require('../utils/catchAsync');
const { store, safeUser } = require('../services/inMemoryData');

const listUsers = catchAsync(async (_req, res) => {
  return res.status(200).json({ users: store.users.map(safeUser) });
});

const getCurrentUser = catchAsync(async (req, res) => {
  const user = store.users.find((item) => item.id === req.user.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  return res.status(200).json({ user: safeUser(user) });
});

module.exports = {
  listUsers,
  getCurrentUser,
};
