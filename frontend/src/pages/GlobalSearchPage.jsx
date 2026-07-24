import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import { Search, GitFork, User, Building2, AlertCircle, GitPullRequest, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function GlobalSearchPage() {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const results = [
    { type: 'repo', title: 'codeforge-core', desc: 'Core microservices & collaboration engine', meta: '342 stars • TypeScript', link: '/repos/repo_001' },
    { type: 'repo', title: 'neural-code-reviewer', desc: 'AI code review bot & security scanner', meta: '198 stars • Python', link: '/repos/repo_002' },
    { type: 'dev', title: 'alex_developer (Alex Vance)', desc: 'Full-stack software architect', meta: '128 Followers • San Francisco', link: '/profile' },
    { type: 'issue', title: '#42 Monaco Editor cursor alignment shifts', desc: 'Opened in codeforge-core', meta: 'High Priority • Open', link: '/repos/repo_001' }
  ].filter(r => query === '' || r.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />
      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />
        <main className="flex-1 p-6 space-y-6 overflow-y-auto">
          
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <Search className="w-5 h-5 text-indigo-400" />
              <span>Global Platform Search</span>
            </h1>
            <p className="text-xs text-slate-400">Search repositories, developers, issues, PRs, and organizations across CodeForge.</p>
          </div>

          {/* Search Input Bar */}
          <div className="relative">
            <Search className="w-5 h-5 text-slate-500 absolute left-4 top-3.5" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by keywords, tags, code snippets, or user handles..."
              className="w-full pl-12 pr-4 py-3 bg-slate-900 border border-slate-800 rounded-2xl text-sm text-white focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 text-xs font-medium border-b border-slate-800 pb-3">
            {['all', 'repositories', 'developers', 'issues', 'pull requests'].map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1.5 rounded-xl capitalize transition ${
                  activeFilter === f ? 'bg-indigo-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Results List */}
          <div className="space-y-3">
            {results.map((res, idx) => (
              <Link
                key={idx}
                to={res.link}
                className="p-4 rounded-2xl glass-card border border-slate-800 hover:border-indigo-500/40 transition block space-y-1"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-indigo-400 font-mono">{res.title}</h3>
                  <span className="text-[10px] uppercase font-mono text-slate-500 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
                    {res.type}
                  </span>
                </div>
                <p className="text-xs text-slate-300">{res.desc}</p>
                <span className="text-[11px] text-slate-500 font-mono block pt-1">{res.meta}</span>
              </Link>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
}
