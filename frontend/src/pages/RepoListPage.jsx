import React from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import { GitFork, Plus, Star, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RepoListPage() {
  const repos = [
    { id: 'repo_001', name: 'codeforge-core', description: 'Core microservices and real-time collaboration engine.', stars: 342, forks: 89, lang: 'TypeScript' },
    { id: 'repo_002', name: 'neural-code-reviewer', description: 'AI code review bot with automated security analysis.', stars: 198, forks: 42, lang: 'Python' },
    { id: 'repo_003', name: 'reactive-kanban-board', description: 'Drag-and-drop Kanban & Scrum board component.', stars: 76, forks: 14, lang: 'JavaScript' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />
      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />
        <main className="flex-1 p-6 space-y-6 overflow-y-auto">
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white flex items-center gap-2">
                <GitFork className="w-5 h-5 text-indigo-400" />
                <span>Repositories</span>
              </h1>
              <p className="text-xs text-slate-400">All active projects hosted under your developer workspace.</p>
            </div>
            <Link to="/repos/new" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg transition flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> New Repository
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {repos.map(r => (
              <Link
                key={r.id}
                to={`/repos/${r.id}`}
                className="p-5 rounded-2xl glass-card border border-slate-800 hover:border-indigo-500/40 transition space-y-3 block"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-indigo-400 font-mono">{r.name}</span>
                  <span className="text-[10px] border border-slate-800 px-2 py-0.5 rounded text-slate-400">Public</span>
                </div>
                <p className="text-xs text-slate-300">{r.description}</p>
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 pt-2 border-t border-slate-800">
                  <span>{r.lang}</span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400" /> {r.stars}</span>
                    <span className="flex items-center gap-1"><GitFork className="w-3.5 h-3.5" /> {r.forks}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
}
