import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 text-center space-y-4">
      <div className="p-3 bg-indigo-600/20 border border-indigo-500/30 rounded-2xl text-indigo-400">
        <Code2 className="w-8 h-8" />
      </div>
      <h1 className="text-4xl font-extrabold text-white font-mono">404 - Branch Not Found</h1>
      <p className="text-xs text-slate-400 max-w-sm">The page or repository route you are looking for has been moved, archived, or deleted.</p>
      <Link
        to="/dashboard"
        className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg transition flex items-center gap-2"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Dashboard</span>
      </Link>
    </div>
  );
}
