const store = {
  users: [
    {
      id: 'u_business_1',
      name: 'Acme Brands',
      email: 'business@demo.com',
      passwordHash: 'demo123',
      role: 'business',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'u_creator_1',
      name: 'Lia Creator',
      email: 'creator@demo.com',
      passwordHash: 'demo123',
      role: 'creator',
      createdAt: new Date().toISOString(),
    },
  ],
  creators: [
    {
      id: 'c_1',
      userId: 'u_creator_1',
      fullName: 'Lia Creator',
      niche: 'Lifestyle',
      audienceSize: 145000,
      engagementRate: 6.3,
      bio: 'Lifestyle and wellness creator.',
      socialLinks: {
        instagram: 'https://instagram.com/liacreator',
        youtube: 'https://youtube.com/@liacreator',
        tiktok: 'https://tiktok.com/@liacreator',
      },
      pastWork: ['GlowLabs Summer Campaign', 'FitFuel Product Review'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'c_2',
      userId: null,
      fullName: 'Nova Tech',
      niche: 'Tech',
      audienceSize: 98000,
      engagementRate: 4.8,
      bio: 'Short-form gadget reviews and tech explainers.',
      socialLinks: {
        instagram: 'https://instagram.com/novatech',
        youtube: 'https://youtube.com/@novatech',
        tiktok: 'https://tiktok.com/@novatech',
      },
      pastWork: ['SmartHome 2026 Showcase'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  campaigns: [
    {
      id: 'p_1',
      ownerId: 'u_business_1',
      title: 'Launch Reels for New Skincare Line',
      description: 'Need Instagram reels demonstrating daily skincare routine.',
      category: 'Beauty',
      budget: 2500,
      status: 'open',
      createdAt: new Date().toISOString(),
    },
  ],
  applications: [],
  messages: [],
};

const counters = {
  user: 2,
  creator: 2,
  campaign: 1,
  application: 0,
  message: 0,
};

function nextId(type) {
  counters[type] = (counters[type] || 0) + 1;
  return `${type}_${counters[type]}`;
}

function safeUser(user) {
  const { passwordHash, ...rest } = user;
  return rest;
}

module.exports = {
  store,
  nextId,
  safeUser,
};
