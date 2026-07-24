import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  GitFork,
  Building2,
  Kanban,
  Trophy,
  Code,
  Sparkles,
  ShieldAlert,
  Search,
  BookOpen
} from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { label: 'Repositories', icon: GitFork, path: '/repos' },
    { label: 'Organizations', icon: Building2, path: '/orgs' },
    { label: 'Projects & Kanban', icon: Kanban, path: '/projects' },
    { label: 'Global Search', icon: Search, path: '/search' },
    { label: 'Leaderboard', icon: Trophy, path: '/leaderboard' },
    { label: 'Code Snippets', icon: Code, path: '/snippets' },
    { label: 'Admin Panel', icon: ShieldAlert, path: '/admin' }
  ];

  return (
    <aside className="w-64 glass-card border-r border-slate-800/80 p-4 hidden lg:flex flex-col justify-between shrink-0 min-h-[calc(100vh-4rem)]">
      <div className="space-y-6">
        <div>
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider px-3 font-mono">
            Navigation
          </span>
          <nav className="mt-3 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition ${
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 font-semibold shadow-inner'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`
                }
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Daily Streak Card */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-purple-950/20 to-slate-900 border border-indigo-500/20">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-indigo-300">Daily Streak</span>
            <span className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1">
              🔥 14 Days
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Keep pushing code daily to earn the PR Master badge!</p>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2.5 overflow-hidden">
            <div className="bg-gradient-to-r from-amber-400 to-indigo-500 h-full w-[70%] rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-800/80 text-[11px] text-slate-500 flex items-center justify-between font-mono">
        <span>CodeForge v1.0.0</span>
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
      </div>
    </aside>
  );
}
