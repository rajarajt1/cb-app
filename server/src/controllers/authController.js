const bcrypt = require('bcryptjs');

const catchAsync = require('../utils/catchAsync');
const { signToken } = require('../utils/tokenUtils');
const { store, nextId, safeUser } = require('../services/inMemoryData');

const signup = catchAsync(async (req, res) => {
  const { name, email, password, role } = req.body || {};

  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: 'name, email, password, role are required' });
  }

  if (!['creator', 'business'].includes(role)) {
    return res.status(400).json({ message: 'role must be creator or business' });
  }

  const normalizedEmail = String(email).toLowerCase().trim();
  const exists = store.users.find((user) => user.email === normalizedEmail);
  if (exists) {
    return res.status(409).json({ message: 'Email already registered' });
  }

  const passwordHash = await bcrypt.hash(String(password), 10);
  const user = {
    id: nextId('user'),
    name: String(name).trim(),
    email: normalizedEmail,
    passwordHash,
    role,
    createdAt: new Date().toISOString(),
  };

  store.users.push(user);

  if (role === 'creator') {
    store.creators.push({
      id: nextId('creator'),
      userId: user.id,
      fullName: user.name,
      niche: 'General',
      audienceSize: 0,
      engagementRate: 0,
      bio: '',
      socialLinks: {},
      pastWork: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }

  const token = signToken(
    { sub: user.id, email: user.email, role: user.role },
    undefined,
    { expiresIn: '7d' }
  );

  return res.status(201).json({ token, user: safeUser(user) });
});

const login = catchAsync(async (req, res) => {
  const { email, password } = req.body || {};
  const normalizedEmail = String(email || '').toLowerCase().trim();

  const user = store.users.find((item) => item.email === normalizedEmail);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const isBcryptHash = String(user.passwordHash).startsWith('$2');
  const isValid = isBcryptHash
    ? await bcrypt.compare(String(password || ''), user.passwordHash)
    : String(password || '') === user.passwordHash;

  if (!isValid) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = signToken(
    { sub: user.id, email: user.email, role: user.role },
    undefined,
    { expiresIn: '7d' }
  );

  return res.status(200).json({ token, user: safeUser(user) });
});

const me = catchAsync(async (req, res) => {
  const user = store.users.find((item) => item.id === req.user.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  return res.status(200).json({ user: safeUser(user) });
});

module.exports = {
  signup,
  login,
  me,
};
