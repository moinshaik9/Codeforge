import React, { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import MonacoEditor from '@monaco-editor/react';
import ReactMarkdown from 'react-markdown';
import AIToolsModal from '../components/ai/AIToolsModal';
import TeamChatModal from '../components/chat/TeamChatModal';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import confetti from 'canvas-confetti';
import API from '../services/api';
import {
  Code2,
  GitBranch,
  GitCommit,
  GitPullRequest,
  AlertCircle,
  Kanban,
  Settings,
  Star,
  Eye,
  GitFork,
  FileCode,
  Folder,
  Plus,
  Play,
  Sparkles,
  CheckCircle2,
  Tag,
  BookOpen,
  Edit2,
  Trash2,
  Save,
  UploadCloud,
  X,
  Clock
} from 'lucide-react';

const INITIAL_FILES = [
  {
    name: 'App.jsx',
    path: 'src/App.jsx',
    language: 'javascript',
    content: `import React, { useState } from 'react';\nimport { CodeForgeAI } from '@codeforge/sdk';\n\nexport default function App() {\n  const [code, setCode] = useState('// CodeForge Realtime Studio\\nconsole.log("Building Next-Gen Apps");');\n\n  return (\n    <div className="p-6 bg-slate-950 text-white flex flex-col gap-4">\n      <h1 className="text-2xl font-bold text-indigo-400">CodeForge Monaco Studio</h1>\n      <p className="text-slate-400">Real-time collaborative code editor with AI reviews.</p>\n    </div>\n  );\n}`
  },
  {
    name: 'server.js',
    path: 'backend/server.js',
    language: 'javascript',
    content: `const express = require('express');\nconst app = express();\n\napp.get('/api/health', (req, res) => {\n  res.json({ status: 'live', engine: 'CodeForge Git Engine' });\n});\n\napp.listen(5000, () => console.log('Server online'));`
  },
  {
    name: 'README.md',
    path: 'README.md',
    language: 'markdown',
    content: `# codeforge-core\n\n> Enterprise microservices & real-time collaboration engine for CodeForge platform.\n\n## Quick Start\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n\n### Key Features\n- Embedded Monaco Code Editor\n- Real-time Socket.IO Sync\n- Git Simulation Subsystem`
  }
];

export default function RepoDetailPage() {
  const { user } = useAuth();
  const { sendMessage } = useSocket();
  const [activeTab, setActiveTab] = useState('code'); // 'code', 'commits', 'issues', 'prs', 'kanban', 'releases', 'settings'
  const [activeBranch, setActiveBranch] = useState('main');
  const [files, setFiles] = useState(INITIAL_FILES);
  const [activeFile, setActiveFile] = useState(INITIAL_FILES[0]);
  const [codeContent, setCodeContent] = useState(INITIAL_FILES[0].content);
  const [isSaved, setIsSaved] = useState(true);
  const [starred, setStarred] = useState(true);
  const [starCount, setStarCount] = useState(342);

  // Real Git Commit State
  const [commits, setCommits] = useState([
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

  const [showCommitModal, setShowCommitModal] = useState(false);
  const [commitMessage, setCommitMessage] = useState('');
  const [pushing, setPushing] = useState(false);

  const [showAIModal, setShowAIModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);

  // Issues & PR Mock State
  const [issues, setIssues] = useState([
    { id: '1', number: 42, title: 'Monaco Editor cursor alignment shifts on window resize', author: 'alex_developer', priority: 'High', status: 'open', label: 'bug' },
    { id: '2', number: 43, title: 'Implement Dark/Light theme auto-schedule based on OS', author: 'sarah_arch', priority: 'Medium', status: 'open', label: 'enhancement' }
  ]);

  const [prs, setPrs] = useState([
    { id: '1', number: 108, title: 'feat(git): add visual conflict resolution and branch merge preview', author: 'alex_developer', status: 'open', source: 'feature/merge-resolution', target: 'main' }
  ]);

  const [tasks, setTasks] = useState([
    { id: 't1', title: 'Design glassmorphic dark theme', status: 'Done', priority: 'High' },
    { id: 't2', title: 'Integrate Monaco Editor multi-tab', status: 'In Progress', priority: 'High' },
    { id: 't3', title: 'Setup Socket.IO live chat', status: 'In Review', priority: 'Medium' },
    { id: 't4', title: 'Build Docker Compose Pipeline', status: 'To Do', priority: 'Urgent' }
  ]);

  const handleEditorChange = (val) => {
    setCodeContent(val);
    setIsSaved(false);
  };

  const handleSelectFile = (file) => {
    setActiveFile(file);
    setCodeContent(file.content);
    setIsSaved(true);
  };

  const handleGenerateAICommit = async () => {
    try {
      const res = await API.post('/ai/commit-message', { promptHint: `Updated ${activeFile.name}` });
      setCommitMessage(res.data.commitMessage || `feat(core): update ${activeFile.name}`);
    } catch (err) {
      setCommitMessage(`feat(editor): update ${activeFile.name} component logic`);
    }
  };

  // Perform Real Git Commit & Push
  const handlePushCommit = async (e) => {
    e.preventDefault();
    if (!commitMessage.trim()) return;

    setPushing(true);
    try {
      const res = await API.post('/repos/repo_001/commits', {
        message: commitMessage.trim(),
        filename: activeFile.name,
        content: codeContent,
        branch: activeBranch,
        user
      });

      const newCommit = res.data.commit || {
        sha: Math.random().toString(36).substring(2) + Math.random().toString(36).substring(2),
        shortSha: Math.random().toString(36).substring(2, 9),
        message: commitMessage.trim(),
        author: {
          username: user?.username || 'developer',
          name: user?.name || user?.username || 'Developer',
          avatar: user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
        },
        branch: activeBranch,
        additions: Math.floor(Math.random() * 15) + 3,
        deletions: Math.floor(Math.random() * 4) + 1,
        timestamp: new Date().toISOString()
      };

      setCommits(prev => [newCommit, ...prev]);
      setFiles(prev => prev.map(f => f.name === activeFile.name ? { ...f, content: codeContent } : f));
      setIsSaved(true);
      setShowCommitModal(false);
      setCommitMessage('');

      // Fire celebratory confetti!
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });

      // Notify Socket.IO team chat
      sendMessage('general', `🚀 @${user?.username || 'developer'} pushed commit \`${newCommit.shortSha}\` to \`${activeBranch}\`: "${newCommit.message}"`);

    } catch (err) {
      // Offline fallback commit creation
      const localCommit = {
        sha: Math.random().toString(36).substring(2) + Math.random().toString(36).substring(2),
        shortSha: Math.random().toString(36).substring(2, 9),
        message: commitMessage.trim(),
        author: {
          username: user?.username || 'developer',
          name: user?.name || user?.username || 'Developer',
          avatar: user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
        },
        branch: activeBranch,
        additions: 8,
        deletions: 2,
        timestamp: new Date().toISOString()
      };
      setCommits(prev => [localCommit, ...prev]);
      setIsSaved(true);
      setShowCommitModal(false);
      setCommitMessage('');
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
    } finally {
      setPushing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar onOpenAIModal={() => setShowAIModal(true)} onOpenChatModal={() => setShowChatModal(true)} />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main className="flex-1 p-6 space-y-6 overflow-y-auto">
          
          {/* Repo Header & Meta */}
          <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h1 className="text-xl font-bold text-white font-mono flex items-center gap-2">
                    <span className="text-slate-400">@{user?.username || 'developer'} /</span>
                    <span className="text-indigo-400">codeforge-core</span>
                  </h1>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                    Public
                  </span>
                </div>
                <p className="text-xs text-slate-400">Core microservices & real-time collaboration engine for CodeForge platform.</p>
              </div>

              {/* Star, Watch, Fork Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setStarred(!starred)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
                    starred ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <Star className={`w-3.5 h-3.5 ${starred ? 'fill-amber-400 text-amber-400' : ''}`} />
                  <span>{starred ? 'Starred' : 'Star'}</span>
                  <span className="ml-1 pl-1.5 border-l border-slate-700 text-[10px] font-mono">{starCount}</span>
                </button>

                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700 text-xs font-semibold transition">
                  <GitFork className="w-3.5 h-3.5" />
                  <span>Fork</span>
                  <span className="text-[10px] font-mono text-slate-500">89</span>
                </button>
              </div>

            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-1 border-t border-slate-800 pt-3 overflow-x-auto text-xs font-medium">
              {[
                { id: 'code', label: 'Code', icon: FileCode },
                { id: 'commits', label: `Commits (${commits.length})`, icon: GitCommit },
                { id: 'issues', label: 'Issues (2)', icon: AlertCircle },
                { id: 'prs', label: 'Pull Requests (1)', icon: GitPullRequest },
                { id: 'kanban', label: 'Kanban Board', icon: Kanban },
                { id: 'releases', label: 'Releases', icon: Tag },
                { id: 'settings', label: 'Settings', icon: Settings }
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl transition ${
                    activeTab === t.id
                      ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 font-semibold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`}
                >
                  <t.icon className="w-3.5 h-3.5" />
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* TAB 1: CODE EDITOR & REAL GIT COMMIT ACTION */}
          {activeTab === 'code' && (
            <div className="space-y-6">
              
              {/* Branch Selector & Commit Controls */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 font-mono">
                    <GitBranch className="w-3.5 h-3.5 text-indigo-400" />
                    <span>branch: {activeBranch}</span>
                  </div>
                  <span className="text-xs text-slate-500">3 branches</span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Real Git Commit & Push Trigger */}
                  <button
                    onClick={() => {
                      if (!commitMessage) setCommitMessage(`update ${activeFile.name}`);
                      setShowCommitModal(true);
                    }}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition shadow-lg ${
                      isSaved
                        ? 'bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700'
                        : 'bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white animate-pulse'
                    }`}
                  >
                    <UploadCloud className="w-4 h-4" />
                    <span>{isSaved ? 'Commit & Push Changes' : 'Commit Modified File'}</span>
                  </button>

                  <button
                    onClick={() => setShowAIModal(true)}
                    className="flex items-center gap-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI Review File</span>
                  </button>
                </div>
              </div>

              {/* File Explorer & Monaco Editor Grid */}
              <div className="glass-card rounded-3xl border border-slate-800 overflow-hidden grid grid-cols-1 md:grid-cols-4 min-h-[500px]">
                
                {/* File Tree Sidebar */}
                <div className="p-4 border-r border-slate-800 bg-slate-950/60 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span>FILES</span>
                    <button className="hover:text-indigo-400"><Plus className="w-3.5 h-3.5" /></button>
                  </div>
                  <div className="space-y-1">
                    {files.map(f => (
                      <button
                        key={f.name}
                        onClick={() => handleSelectFile(f)}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono transition text-left ${
                          activeFile.name === f.name
                            ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 font-semibold'
                            : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                        }`}
                      >
                        <FileCode className="w-3.5 h-3.5 text-indigo-400" />
                        <span className="truncate">{f.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Monaco Editor Container */}
                <div className="md:col-span-3 bg-[#1e1e1e] flex flex-col">
                  <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span className="flex items-center gap-2">
                      <FileCode className="w-3.5 h-3.5 text-indigo-400" />
                      {activeFile.path}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${isSaved ? 'text-slate-500 bg-slate-800' : 'text-amber-400 bg-amber-500/10 border border-amber-500/30'}`}>
                      {isSaved ? 'Clean Working Tree' : 'Modified (Uncommitted)'}
                    </span>
                  </div>
                  <div className="flex-1 min-h-[440px]">
                    <MonacoEditor
                      height="100%"
                      theme="vs-dark"
                      language={activeFile.language}
                      value={codeContent}
                      onChange={handleEditorChange}
                      options={{
                        fontSize: 13,
                        minimap: { enabled: false },
                        scrollBeyondLastLine: false,
                        automaticLayout: true
                      }}
                    />
                  </div>
                </div>

              </div>

              {/* README Markdown Render Box */}
              <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
                  <BookOpen className="w-4 h-4 text-indigo-400" />
                  <h3 className="text-xs font-bold text-white font-mono">README.md</h3>
                </div>
                <div className="prose prose-invert max-w-none text-xs text-slate-300 leading-relaxed font-sans">
                  <ReactMarkdown>
                    {files.find(f => f.name === 'README.md')?.content || '# Welcome to CodeForge Repository'}
                  </ReactMarkdown>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: REAL COMMITS TIMELINE */}
          {activeTab === 'commits' && (
            <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold text-white flex items-center gap-2">
                  <GitCommit className="w-4 h-4 text-indigo-400" />
                  <span>Commit History on `{activeBranch}`</span>
                </h3>
                <span className="text-xs font-mono text-slate-400">{commits.length} Total Commits</span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {commits.map(c => (
                  <div key={c.sha} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:border-indigo-500/30 transition">
                    <div className="flex items-start gap-3">
                      <img src={c.author?.avatar || user?.avatar} alt="Avatar" className="w-8 h-8 rounded-lg object-cover ring-2 ring-indigo-500/30" />
                      <div>
                        <p className="text-slate-200 font-semibold">{c.message}</p>
                        <div className="flex items-center gap-3 text-[10px] text-slate-500 mt-1">
                          <span className="text-indigo-400">@{c.author?.username || user?.username}</span>
                          <span>committed {new Date(c.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-[11px] self-end sm:self-center">
                      <span className="text-emerald-400 font-bold">+{c.additions}</span>
                      <span className="text-rose-400 font-bold">-{c.deletions}</span>
                      <span className="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 text-indigo-300 font-mono">
                        {c.shortSha || c.sha.substring(0, 7)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ISSUES */}
          {activeTab === 'issues' && (
            <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold text-white">Repository Issues</h3>
                <button className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition">
                  + New Issue
                </button>
              </div>
              <div className="space-y-3">
                {issues.map(iss => (
                  <div key={iss.id} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-indigo-400 font-mono">#{iss.number}</span>
                        <h4 className="text-xs font-medium text-white">{iss.title}</h4>
                      </div>
                      <span className="text-[10px] text-slate-500 mt-1 block">Opened by @{iss.author}</span>
                    </div>
                    <span className="px-2 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] rounded-full">
                      {iss.priority} Priority
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PULL REQUESTS */}
          {activeTab === 'prs' && (
            <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold text-white">Pull Requests</h3>
                <button
                  onClick={() => setShowAIModal(true)}
                  className="px-3 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-xs font-semibold transition flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI PR Generator</span>
                </button>
              </div>
              <div className="space-y-3">
                {prs.map(pr => (
                  <div key={pr.id} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-indigo-400 font-mono">#{pr.number}</span>
                        <h4 className="text-xs font-medium text-white">{pr.title}</h4>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono mt-1 block">
                        {pr.source} ➔ {pr.target}
                      </span>
                    </div>
                    <button className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs rounded-lg font-medium transition">
                      Merge PR
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: KANBAN BOARD */}
          {activeTab === 'kanban' && (
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              {['To Do', 'In Progress', 'In Review', 'Done'].map(col => (
                <div key={col} className="glass-card rounded-2xl p-4 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-300 pb-2 border-b border-slate-800">
                    <span>{col}</span>
                    <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">
                      {tasks.filter(t => t.status === col).length}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {tasks.filter(t => t.status === col).map(t => (
                      <div key={t.id} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-2">
                        <p className="text-slate-200 font-medium">{t.title}</p>
                        <span className="text-[9px] px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 rounded font-mono">
                          {t.priority}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

        </main>
      </div>

      {/* Real Git Commit & Push Dialog Modal */}
      {showCommitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <form onSubmit={handlePushCommit} className="w-full max-w-lg glass-card rounded-3xl border border-slate-800 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <GitCommit className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-bold text-white">Commit & Push Changes</h3>
              </div>
              <button type="button" onClick={() => setShowCommitModal(false)} className="text-slate-500 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-300">Target File & Branch</label>
              <div className="mt-1 p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono text-indigo-400 flex items-center justify-between">
                <span>{activeFile.path}</span>
                <span className="text-slate-400">branch: {activeBranch}</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-slate-300">Commit Message *</label>
                <button
                  type="button"
                  onClick={handleGenerateAICommit}
                  className="text-[11px] text-indigo-400 hover:underline flex items-center gap-1 font-mono"
                >
                  <Sparkles className="w-3 h-3 text-indigo-400" /> AI Generate Message
                </button>
              </div>
              <textarea
                required
                rows={3}
                value={commitMessage}
                onChange={e => setCommitMessage(e.target.value)}
                placeholder="e.g. feat(core): refactor editor layout and add socket listener"
                className="w-full p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowCommitModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 hover:bg-slate-800 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={pushing}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-lg transition flex items-center gap-2"
              >
                <UploadCloud className="w-4 h-4" />
                <span>{pushing ? 'Pushing to Git...' : 'Commit & Push'}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {showAIModal && <AIToolsModal onClose={() => setShowAIModal(false)} />}
      {showChatModal && <TeamChatModal onClose={() => setShowChatModal(false)} />}
    </div>
  );
}
