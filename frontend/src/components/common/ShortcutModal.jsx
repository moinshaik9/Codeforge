import React, { useState } from 'react';
import { Search, X, GitFork, User, Shield, Sparkles, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ShortcutModal({ onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const options = [
    { title: 'Go to Repositories', path: '/repos', category: 'Navigation' },
    { title: 'Go to Kanban Projects', path: '/projects', category: 'Navigation' },
    { title: 'Create New Repository', path: '/repos/new', category: 'Actions' },
    { title: 'Open AI Developer Studio', path: '/dashboard', category: 'AI Tools' },
    { title: 'Platform Admin Security Dashboard', path: '/admin', category: 'Admin' }
  ].filter(o => o.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-slate-950/80 backdrop-blur-md p-4">
      <div className="w-full max-w-xl glass-card rounded-2xl border border-slate-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Search Input */}
        <div className="p-4 border-b border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-indigo-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search..."
            className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
          />
          <button onClick={onClose} className="p-1 text-slate-500 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-2 max-h-80 overflow-y-auto space-y-1">
          {options.map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                navigate(item.path);
                onClose();
              }}
              className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-900/80 transition text-left group"
            >
              <div>
                <p className="text-xs font-semibold text-slate-200 group-hover:text-indigo-400 transition">{item.title}</p>
                <span className="text-[10px] text-slate-500">{item.category}</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-1 transition" />
            </button>
          ))}
          {options.length === 0 && (
            <div className="p-8 text-center text-xs text-slate-500">
              No commands matching "{query}"
            </div>
          )}
        </div>

        <div className="p-3 border-t border-slate-800 bg-slate-900/40 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>Press ESC to exit</span>
          <span>CodeForge Command Palette</span>
        </div>
      </div>
    </div>
  );
}
