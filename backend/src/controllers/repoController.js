const Repository = require('../models/Repository');
const gitEngine = require('../services/gitSimulationService');

// Seed Repositories for instant out-of-the-box demo
const MOCK_REPOS = [
  {
    _id: 'repo_001',
    name: 'codeforge-core',
    owner: { username: 'alex_developer', name: 'Alex Vance', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
    description: 'Core engine and microservices architecture for CodeForge Platform.',
    isPrivate: false,
    defaultBranch: 'main',
    starsCount: 342,
    forksCount: 89,
    watchersCount: 45,
    languages: [
      { name: 'TypeScript', percentage: 65 },
      { name: 'JavaScript', percentage: 25 },
      { name: 'CSS', percentage: 10 }
    ],
    license: 'MIT',
    topics: ['developer-tools', 'git-engine', 'react', 'express'],
    updatedAt: new Date().toISOString(),
    readmeContent: `# codeforge-core\n\n> Enterprise microservices & real-time collaboration engine for CodeForge platform.\n\n## Quick Start\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n\n### Included Modules\n- Monaco Code Editor integration\n- Real-time Socket.IO Sync\n- Git Simulation Subsystem`
  },
  {
    _id: 'repo_002',
    name: 'neural-code-reviewer',
    owner: { username: 'alex_developer', name: 'Alex Vance', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
    description: 'AI-assisted code review bot with automated bug detection & security analysis.',
    isPrivate: false,
    defaultBranch: 'main',
    starsCount: 198,
    forksCount: 42,
    watchersCount: 22,
    languages: [
      { name: 'Python', percentage: 80 },
      { name: 'Docker', percentage: 20 }
    ],
    license: 'Apache-2.0',
    topics: ['ai', 'code-review', 'python', 'llm'],
    updatedAt: new Date().toISOString()
  },
  {
    _id: 'repo_003',
    name: 'reactive-kanban-board',
    owner: { username: 'alex_developer', name: 'Alex Vance', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
    description: 'High performance drag-and-drop Kanban & Scrum board for agile software teams.',
    isPrivate: true,
    defaultBranch: 'main',
    starsCount: 76,
    forksCount: 14,
    watchersCount: 10,
    languages: [
      { name: 'JavaScript', percentage: 90 },
      { name: 'HTML', percentage: 10 }
    ],
    license: 'MIT',
    topics: ['kanban', 'scrum', 'agile', 'framer-motion'],
    updatedAt: new Date().toISOString()
  }
];

// Seed Files for Monaco Editor
const MOCK_FILES = [
  {
    name: 'App.jsx',
    path: 'src/App.jsx',
    language: 'javascript',
    content: `import React, { useState } from 'react';\nimport { MonacoEditor } from './components/Editor';\nimport { Terminal } from './components/Terminal';\n\nexport default function App() {\n  const [code, setCode] = useState('// CodeForge Realtime Editor\\nconsole.log("Hello CodeForge!");');\n\n  return (\n    <div className="h-screen bg-slate-950 text-white flex flex-col">\n      <header className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">\n        <h1 className="text-xl font-bold text-indigo-400 font-mono">CodeForge Studio</h1>\n        <button className="px-4 py-2 bg-indigo-600 rounded-lg font-medium hover:bg-indigo-500 transition">Run Code</button>\n      </header>\n      <main className="flex-1 grid grid-cols-2 gap-2 p-4">\n        <MonacoEditor value={code} onChange={setCode} />\n        <Terminal code={code} />\n      </main>\n    </div>\n  );\n}`
  },
  {
    name: 'server.js',
    path: 'backend/server.js',
    language: 'javascript',
    content: `const express = require('express');\nconst http = require('http');\nconst { Server } = require('socket.io');\n\nconst app = express();\nconst server = http.createServer(app);\nconst io = new Server(server, { cors: { origin: '*' } });\n\nio.on('connection', (socket) => {\n  console.log('Developer connected:', socket.id);\n});\n\nserver.listen(5000, () => console.log('CodeForge API Engine live on port 5000'));`
  },
  {
    name: 'styles.css',
    path: 'src/styles.css',
    language: 'css',
    content: `@tailwind base;\n@tailwind components;\n@tailwind utilities;\n\n.glass-panel {\n  background: rgba(15, 23, 42, 0.75);\n  backdrop-filter: blur(12px);\n  border: 1px solid rgba(255, 255, 255, 0.08);\n}`
  },
  {
    name: 'README.md',
    path: 'README.md',
    language: 'markdown',
    content: `# CodeForge Project Setup\n\nWelcome to the Monaco Editor live environment.`
  }
];

exports.getAllRepos = async (req, res) => {
  try {
    if (Repository.db && Repository.db.readyState === 1) {
      const repos = await Repository.find().populate('owner', 'username name avatar');
      if (repos.length > 0) return res.json(repos);
    }
    return res.json(MOCK_REPOS);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getRepoById = async (req, res) => {
  try {
    const repo = MOCK_REPOS.find(r => r._id === req.params.id || r.name === req.params.id) || MOCK_REPOS[0];
    return res.json(repo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createRepo = async (req, res) => {
  try {
    const { name, description, isPrivate, license = 'MIT' } = req.body;
    const newRepo = {
      _id: `repo_${Date.now()}`,
      name: name || 'new-awesome-project',
      owner: { username: 'alex_developer', name: 'Alex Vance', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
      description: description || 'New repository built on CodeForge.',
      isPrivate: !!isPrivate,
      defaultBranch: 'main',
      starsCount: 1,
      forksCount: 0,
      watchersCount: 1,
      languages: [{ name: 'JavaScript', percentage: 100 }],
      license,
      topics: ['codeforge'],
      updatedAt: new Date().toISOString()
    };
    return res.status(201).json(newRepo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getRepoFiles = async (req, res) => {
  return res.json(MOCK_FILES);
};

exports.toggleStarRepo = async (req, res) => {
  return res.json({ message: 'Repository starred', starred: true });
};
