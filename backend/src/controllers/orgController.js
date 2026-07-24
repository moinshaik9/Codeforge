const MOCK_ORGS = [
  {
    _id: 'org_001',
    name: 'Acme Software Labs',
    slug: 'acme-labs',
    description: 'Enterprise developer solutions building high-availability distributed systems.',
    avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=300&q=80',
    owner: { username: 'alex_developer' },
    membersCount: 18,
    reposCount: 6,
    verified: true
  },
  {
    _id: 'org_002',
    name: 'HyperScale AI Open Source',
    slug: 'hyperscale-ai',
    description: 'Open source deep learning frameworks and developer tools community.',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80',
    owner: { username: 'sarah_arch' },
    membersCount: 42,
    reposCount: 12,
    verified: true
  }
];

exports.getOrganizations = async (req, res) => {
  return res.json(MOCK_ORGS);
};

exports.createOrganization = async (req, res) => {
  const { name, description } = req.body;
  const newOrg = {
    _id: `org_${Date.now()}`,
    name: name || 'New Tech Org',
    slug: (name || 'new-org').toLowerCase().replace(/\s+/g, '-'),
    description: description || 'Innovative developer organization on CodeForge.',
    avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=300&q=80',
    owner: { username: 'alex_developer' },
    membersCount: 1,
    reposCount: 0,
    verified: true
  };
  return res.status(201).json(newOrg);
};
