const catchAsync = require('../utils/catchAsync');
const { store, nextId } = require('../services/inMemoryData');

const listMyMessages = catchAsync(async (req, res) => {
  const messages = store.messages.filter(
    (item) => item.fromUserId === req.user.id || item.toUserId === req.user.id
  );

  return res.status(200).json({ messages });
});

const sendMessage = catchAsync(async (req, res) => {
  const { toUserId, text } = req.body || {};
  if (!toUserId || !text) {
    return res.status(400).json({ message: 'toUserId and text are required' });
  }

  const recipient = store.users.find((item) => item.id === toUserId);
  if (!recipient) {
    return res.status(404).json({ message: 'Recipient not found' });
  }

  const message = {
    id: nextId('message'),
    fromUserId: req.user.id,
    toUserId,
    text: String(text),
    createdAt: new Date().toISOString(),
  };

  store.messages.push(message);

  return res.status(201).json({ message });
});

module.exports = {
  listMyMessages,
  sendMessage,
};
