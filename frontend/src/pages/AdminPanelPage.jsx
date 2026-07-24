import React from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import { Shield, Users, GitFork, Activity, Lock, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function AdminPanelPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />
      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />
        <main className="flex-1 p-6 space-y-6 overflow-y-auto">
          
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <Shield className="w-5 h-5 text-amber-400" />
              <span>Platform Admin & Security Monitor</span>
            </h1>
            <p className="text-xs text-slate-400">Governance metrics, security logs, user role assignments, and system audit trails.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-xs text-slate-400 font-mono">Total Platform Users</div>
              <div className="text-2xl font-bold text-white font-mono">14,250</div>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-xs text-slate-400 font-mono">Hosted Repositories</div>
              <div className="text-2xl font-bold text-indigo-400 font-mono">8,940</div>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-xs text-slate-400 font-mono">AI Requests / Day</div>
              <div className="text-2xl font-bold text-purple-400 font-mono">15,420</div>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-xs text-slate-400 font-mono">System Health</div>
              <div className="text-2xl font-bold text-emerald-400 font-mono flex items-center gap-1">
                <ShieldCheck className="w-5 h-5" /> 99.99%
              </div>
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider font-mono">Security Audit Trails</h3>
            <div className="space-y-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-slate-200 font-medium">USER_ROLE_CHANGE: Promoted alex_developer to Platform Admin</p>
                  <span className="text-[10px] text-slate-500">Target ID: user_001 • IP: 192.168.1.1</span>
                </div>
                <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">1 hour ago</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-slate-200 font-medium">REPO_ARCHIVED: Public repository codeforge-core archived by owner</p>
                  <span className="text-[10px] text-slate-500">Target ID: repo_003</span>
                </div>
                <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">3 hours ago</span>
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
