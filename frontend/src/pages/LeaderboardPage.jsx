import React from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import { Trophy, Flame, Award, Star, GitCommit } from 'lucide-react';

export default function LeaderboardPage() {
  const leaders = [
    { rank: 1, name: 'Alex Vance', handle: 'alex_developer', commits: 412, streak: 14, badge: 'PR Master', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80' },
    { rank: 2, name: 'Sarah Jenkins', handle: 'sarah_arch', commits: 389, streak: 11, badge: 'Code Ninja', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80' },
    { rank: 3, name: 'Marcus Chen', handle: 'marcus_c', commits: 294, streak: 8, badge: 'Night Owl', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />
      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />
        <main className="flex-1 p-6 space-y-6 overflow-y-auto">
          
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              <span>Developer Leaderboard & Streaks</span>
            </h1>
            <p className="text-xs text-slate-400">Recognizing top contributors pushing quality code daily on CodeForge.</p>
          </div>

          <div className="glass-card rounded-3xl border border-slate-800 p-6 space-y-4">
            {leaders.map(l => (
              <div key={l.rank} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center font-mono font-bold text-xs ${
                    l.rank === 1 ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' : 'bg-slate-800 text-slate-400'
                  }`}>
                    #{l.rank}
                  </span>
                  <img src={l.avatar} alt="Avatar" className="w-10 h-10 rounded-xl object-cover" />
                  <div>
                    <h3 className="text-sm font-bold text-white">{l.name}</h3>
                    <span className="text-xs font-mono text-indigo-400">@{l.handle}</span>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-xs font-mono">
                  <div className="text-slate-400 flex items-center gap-1">
                    <GitCommit className="w-4 h-4 text-indigo-400" />
                    <span className="text-white font-bold">{l.commits}</span> Commits
                  </div>
                  <div className="text-amber-400 flex items-center gap-1">
                    <Flame className="w-4 h-4" />
                    <span>{l.streak} Days</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
}
