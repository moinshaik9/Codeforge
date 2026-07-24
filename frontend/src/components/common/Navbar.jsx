import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Code2,
  Search,
  Bell,
  Plus,
  Terminal,
  Command,
  LogOut,
  User,
  Shield,
  Sparkles,
  Bot
} from 'lucide-react';
import ShortcutModal from './ShortcutModal';

export default function Navbar({ onOpenAIModal, onOpenChatModal }) {
  const { user, logout } = useAuth();
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <header className="sticky top-0 z-40 w-full glass-card border-b border-slate-800/80 bg-slate-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-6">
            <Link to="/dashboard" className="flex items-center gap-2.5 group">
              <div className="p-2 bg-indigo-600/20 border border-indigo-500/30 rounded-xl text-indigo-400 group-hover:bg-indigo-600/30 transition">
                <Code2 className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 font-mono">
                CodeForge
              </span>
            </Link>
          </div>

          {/* Global Search Bar */}
          <div className="flex-1 max-w-md hidden md:block">
            <button
              onClick={() => setShowSearchModal(true)}
              className="w-full flex items-center justify-between px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-400 hover:border-indigo-500/40 transition group"
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition" />
                <span>Search repositories, developers, issues...</span>
              </div>
              <kbd className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 bg-slate-800/60 border border-slate-700 px-1.5 py-0.5 rounded">
                <Command className="w-3 h-3" /> K
              </kbd>
            </button>
          </div>

          {/* Quick Actions & User Controls */}
          <div className="flex items-center gap-3">
            {/* AI Developer Assistant Trigger */}
            <button
              onClick={onOpenAIModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border border-indigo-500/30 text-indigo-300 hover:border-indigo-400 text-xs font-semibold shadow-sm transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>AI Tools</span>
            </button>

            {/* Team Chat Trigger */}
            <button
              onClick={onOpenChatModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 text-xs font-medium transition"
            >
              <Bot className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Team Chat</span>
            </button>

            {/* Create Repository Shortcut */}
            <Link
              to="/repos/new"
              className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 transition flex items-center justify-center"
              title="New Repository"
            >
              <Plus className="w-4 h-4" />
            </Link>

            {/* Notifications Toggle */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 hover:border-slate-700 transition relative"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 glass-card rounded-2xl border border-slate-800 p-4 shadow-2xl z-50">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <h4 className="text-xs font-semibold text-slate-200">In-App Notifications</h4>
                    <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full font-mono">2 New</span>
                  </div>
                  <div className="mt-3 space-y-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/30 transition">
                      <p className="text-slate-200 font-medium">Sarah mentioned you in <span className="text-indigo-400">PR #108</span></p>
                      <span className="text-[10px] text-slate-500">12 minutes ago</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-indigo-500/30 transition">
                      <p className="text-slate-200 font-medium">AI Code Review completed for <span className="text-indigo-400">codeforge-core</span></p>
                      <span className="text-[10px] text-slate-500">1 hour ago</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-900 border border-transparent hover:border-slate-800 transition"
              >
                <img
                  src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                  alt="Avatar"
                  className="w-8 h-8 rounded-lg object-cover ring-2 ring-indigo-500/30"
                />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-56 glass-card rounded-2xl border border-slate-800 py-2 shadow-2xl z-50">
                  <div className="px-4 py-2 border-b border-slate-800/80">
                    <p className="text-xs font-semibold text-white">{user?.name || 'Alex Vance'}</p>
                    <p className="text-[11px] text-slate-400 font-mono">@{user?.username || 'alex_developer'}</p>
                  </div>

                  <div className="py-1 text-xs">
                    <Link
                      to="/profile"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2 px-4 py-2 text-slate-300 hover:bg-indigo-600/10 hover:text-indigo-400 transition"
                    >
                      <User className="w-3.5 h-3.5" /> Your Profile
                    </Link>
                    <Link
                      to="/admin"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2 px-4 py-2 text-slate-300 hover:bg-indigo-600/10 hover:text-indigo-400 transition"
                    >
                      <Shield className="w-3.5 h-3.5 text-amber-400" /> Platform Admin Panel
                    </Link>
                  </div>

                  <div className="pt-1 border-t border-slate-800/80 text-xs">
                    <button
                      onClick={() => {
                        logout();
                        navigate('/');
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-rose-400 hover:bg-rose-500/10 transition"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </header>

      {/* Global Shortcut Modal */}
      {showSearchModal && <ShortcutModal onClose={() => setShowSearchModal(false)} />}
    </>
  );
}
