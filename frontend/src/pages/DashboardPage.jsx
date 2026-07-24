import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import Heatmap from '../components/dashboard/Heatmap';
import AnalyticsCharts from '../components/dashboard/AnalyticsCharts';
import AIToolsModal from '../components/ai/AIToolsModal';
import TeamChatModal from '../components/chat/TeamChatModal';
import { useAuth } from '../context/AuthContext';
import {
  GitFork,
  GitPullRequest,
  AlertCircle,
  Clock,
  Sparkles,
  Plus,
  Star,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  const { user } = useAuth();
  const [showAIModal, setShowAIModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);

  const displayName = user?.name || user?.username || 'Developer';
  const username = user?.username || 'developer';

  const repos = [
    { id: 'repo_001', name: 'codeforge-core', description: 'Core microservices and real-time collaboration engine.', stars: 342, forks: 89, lang: 'TypeScript', color: '#3178c6' },
    { id: 'repo_002', name: 'neural-code-reviewer', description: 'AI code review bot with automated security analysis.', stars: 198, forks: 42, lang: 'Python', color: '#3572A5' },
    { id: 'repo_003', name: 'reactive-kanban-board', description: 'Drag-and-drop Kanban & Scrum board component.', stars: 76, forks: 14, lang: 'JavaScript', color: '#f7df1e' }
  ];

  const recentActivities = [
    { id: '1', title: `Pushed 4 commits to feature/socket-sync branch`, repo: 'codeforge-core', time: '10 mins ago' },
    { id: '2', title: 'Opened Pull Request #108: Visual Conflict Resolution', repo: 'codeforge-core', time: '2 hours ago' },
    { id: '3', title: 'Closed Issue #42: Monaco Editor Auto Layout', repo: 'reactive-kanban-board', time: '1 day ago' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar onOpenAIModal={() => setShowAIModal(true)} onOpenChatModal={() => setShowChatModal(true)} />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main className="flex-1 p-6 space-y-6 overflow-y-auto">
          
          {/* Welcome Banner with Dynamic User Name */}
          <div className="glass-card rounded-3xl p-6 border border-slate-800 bg-gradient-to-r from-indigo-950/40 via-purple-950/20 to-slate-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-white">Welcome back, {displayName}!</h1>
                <span className="text-xs font-mono font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  {user?.role || 'Developer'}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Logged in as <span className="font-mono text-indigo-400">@{username}</span>. Here is your engineering dashboard overview.
              </p>
            </div>
            <button
              onClick={() => setShowAIModal(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-semibold shadow-lg transition flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Launch AI Studio</span>
            </button>
          </div>

          {/* Dynamic Authentic Contribution Heatmap */}
          <Heatmap user={user} />

          {/* Recharts Analytics Grid */}
          <AnalyticsCharts />

          {/* Repository Showcase & Activity Timeline */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Active Repositories */}
            <div className="lg:col-span-2 glass-card rounded-2xl p-5 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold text-white flex items-center gap-2">
                  <GitFork className="w-4 h-4 text-indigo-400" />
                  <span>Pinned Repositories</span>
                </h3>
                <Link to="/repos/new" className="text-xs text-indigo-400 hover:underline flex items-center gap-1">
                  <Plus className="w-3.5 h-3.5" /> New Repo
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {repos.map(r => (
                  <Link
                    key={r.id}
                    to={`/repos/${r.id}`}
                    className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 transition group space-y-3 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-indigo-400 group-hover:underline font-mono">{r.name}</span>
                        <span className="text-[10px] border border-slate-700 px-2 py-0.5 rounded-full text-slate-400">Public</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-2 line-clamp-2">{r.description}</p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono pt-2 border-t border-slate-800/60">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: r.color }}></span>
                        <span>{r.lang}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400" /> {r.stars}</span>
                        <span className="flex items-center gap-1"><GitFork className="w-3 h-3" /> {r.forks}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent Engineering Activity Feed */}
            <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4">
              <h3 className="text-xs font-semibold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-purple-400" />
                <span>Recent Activity</span>
              </h3>

              <div className="space-y-3 text-xs">
                {recentActivities.map(act => (
                  <div key={act.id} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                    <p className="text-slate-200 font-medium">{act.title}</p>
                    <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                      <span className="text-indigo-400">{act.repo}</span>
                      <span>{act.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </main>
      </div>

      {showAIModal && <AIToolsModal onClose={() => setShowAIModal(false)} />}
      {showChatModal && <TeamChatModal onClose={() => setShowChatModal(false)} />}
    </div>
  );
}
