const aiService = require('../services/aiService');

const MOCK_PRS = [
  {
    _id: 'pr_001',
    prNumber: 108,
    title: 'feat(git): add visual conflict resolution and branch merge preview',
    body: 'Introduces automatic line diff highlighting and interactive merge conflict resolution step for feature branches.',
    sourceBranch: 'feature/merge-resolution',
    targetBranch: 'main',
    author: { username: 'alex_developer', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
    status: 'open',
    reviewers: [{ username: 'sarah_arch', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80' }],
    aiReviewSummary: '✅ AI Code Review: Passed all structural checks. 94/100 Quality Score.',
    diffSummary: { filesCount: 4, additions: 142, deletions: 28 },
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString()
  },
  {
    _id: 'pr_002',
    prNumber: 107,
    title: 'fix(socket): prevent memory leaks on client channel disconnect',
    body: 'Cleans up active subscriptions on component unmount in TeamChatModal component.',
    sourceBranch: 'fix/socket-cleanup',
    targetBranch: 'main',
    author: { username: 'sarah_arch', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80' },
    status: 'merged',
    reviewers: [{ username: 'alex_developer', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' }],
    aiReviewSummary: '✅ Merged seamlessly without breaking changes.',
    diffSummary: { filesCount: 2, additions: 35, deletions: 12 },
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString()
  }
];

exports.getPullRequests = async (req, res) => {
  return res.json(MOCK_PRS);
};

exports.createPullRequest = async (req, res) => {
  const { title, body, sourceBranch, targetBranch = 'main' } = req.body;
  const newPR = {
    _id: `pr_${Date.now()}`,
    prNumber: Math.floor(Math.random() * 100) + 120,
    title: title || 'Feature branch updates',
    body: body || 'Includes bug fixes and performance improvements.',
    sourceBranch: sourceBranch || 'feature/updates',
    targetBranch,
    author: { username: 'alex_developer', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
    status: 'open',
    reviewers: [],
    aiReviewSummary: '🔍 AI Review pending...',
    diffSummary: { filesCount: 3, additions: 54, deletions: 18 },
    createdAt: new Date().toISOString()
  };
  return res.status(201).json(newPR);
};

exports.mergePullRequest = async (req, res) => {
  return res.json({ message: 'Pull request merged successfully into main branch', status: 'merged' });
};

exports.getAIReview = async (req, res) => {
  const review = await aiService.reviewCode({ codeSnippet: 'const x = 10;' });
  return res.json(review);
};
