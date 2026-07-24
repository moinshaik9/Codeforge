const Issue = require('../models/Issue');

const MOCK_ISSUES = [
  {
    _id: 'issue_001',
    issueNumber: 42,
    title: 'Monaco Editor cursor alignment shifts on window resize',
    body: 'When resizing the browser window, Monaco editor auto-layout does not immediately re-compute line widths.',
    author: { username: 'alex_developer', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
    assignees: [{ username: 'sarah_arch', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80' }],
    labels: ['bug', 'ui-ux', 'editor'],
    priority: 'High',
    status: 'open',
    milestone: 'v1.2.0 Sprint',
    createdAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString()
  },
  {
    _id: 'issue_002',
    issueNumber: 43,
    title: 'Implement Dark/Light theme auto-schedule based on system preference',
    body: 'Requesting feature to automatically synchronize CodeForge theme with OS dark mode settings.',
    author: { username: 'dev_hero', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80' },
    assignees: [{ username: 'alex_developer', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' }],
    labels: ['enhancement', 'feature-request'],
    priority: 'Medium',
    status: 'open',
    milestone: 'v1.2.0 Sprint',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
  }
];

exports.getIssues = async (req, res) => {
  return res.json(MOCK_ISSUES);
};

exports.createIssue = async (req, res) => {
  const { title, body, priority = 'Medium', labels = ['enhancement'] } = req.body;
  const newIssue = {
    _id: `issue_${Date.now()}`,
    issueNumber: Math.floor(Math.random() * 100) + 50,
    title: title || 'New reported issue',
    body: body || '',
    author: { username: 'alex_developer', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
    assignees: [],
    labels,
    priority,
    status: 'open',
    milestone: 'v1.0.0 Release',
    createdAt: new Date().toISOString()
  };
  return res.status(201).json(newIssue);
};

exports.toggleIssueStatus = async (req, res) => {
  return res.json({ message: 'Issue status toggled successfully', status: 'closed' });
};
