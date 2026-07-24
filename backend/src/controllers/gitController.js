const gitEngine = require('../services/gitSimulationService');
const { getIO } = require('../services/socketService');

// In-Memory Repository Commit Store
const REPO_COMMITS = new Map();

// Seed initial commits
REPO_COMMITS.set('repo_001', [
  {
    sha: '8f9a2b1c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a',
    shortSha: '8f9a2b1',
    message: 'feat(git): add visual conflict resolution and branch merge preview',
    author: { username: 'alex_developer', name: 'Alex Vance', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
    branch: 'main',
    additions: 42,
    deletions: 8,
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    sha: '3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d',
    shortSha: '3c4d5e6',
    message: 'fix(socket): prevent memory leaks on client channel disconnect',
    author: { username: 'sarah_arch', name: 'Sarah Jenkins', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80' },
    branch: 'main',
    additions: 15,
    deletions: 3,
    timestamp: new Date(Date.now() - 3600000 * 24).toISOString()
  }
]);

exports.getRepoCommits = async (req, res) => {
  const { id } = req.params;
  const commits = REPO_COMMITS.get(id) || REPO_COMMITS.get('repo_001') || [];
  return res.json(commits);
};

exports.pushCommit = async (req, res) => {
  try {
    const { id } = req.params;
    const { message, filename = 'App.jsx', content = '', branch = 'main', user } = req.body;

    const commitObj = gitEngine.createCommit({
      message: message || `Update ${filename}`,
      author: user?.username || 'developer',
      filesChanged: [{ name: filename, additions: Math.floor(Math.random() * 20) + 5, deletions: Math.floor(Math.random() * 5) + 1 }]
    });

    const formattedCommit = {
      sha: commitObj.sha,
      shortSha: commitObj.sha.substring(0, 7),
      message: commitObj.message,
      author: {
        username: user?.username || 'developer',
        name: user?.name || user?.username || 'Developer',
        avatar: user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
      },
      branch,
      additions: commitObj.additions,
      deletions: commitObj.deletions,
      timestamp: new Date().toISOString()
    };

    const existing = REPO_COMMITS.get(id) || [];
    const updated = [formattedCommit, ...existing];
    REPO_COMMITS.set(id, updated);

    // Emit Socket.IO live notification broadcast
    try {
      const io = getIO();
      io.emit('receive_message', {
        id: Date.now().toString(),
        sender: user?.username || 'developer',
        content: `🚀 Pushed 1 commit to branch \`${branch}\` (${formattedCommit.shortSha}): ${formattedCommit.message}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    } catch (e) {
      // Socket optional
    }

    return res.status(201).json({ commit: formattedCommit, totalCommits: updated.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
