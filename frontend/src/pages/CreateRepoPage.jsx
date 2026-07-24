import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import { useNavigate } from 'react-router-dom';
import { GitFork, Sparkles, Lock, Globe } from 'lucide-react';
import API from '../services/api';

export default function CreateRepoPage() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [license, setLicense] = useState('MIT');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post('/repos', { name, description, isPrivate, license });
      navigate(`/repos/${res.data._id || 'repo_001'}`);
    } catch (err) {
      navigate('/repos/repo_001');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />
      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />
        <main className="flex-1 p-6 space-y-6 overflow-y-auto max-w-2xl">
          
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <GitFork className="w-5 h-5 text-indigo-400" />
              <span>Create a New Repository</span>
            </h1>
            <p className="text-xs text-slate-400">A repository contains all project files, including revision history, issues, and pull requests.</p>
          </div>

          <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 border border-slate-800 space-y-5">
            <div>
              <label className="text-xs font-medium text-slate-300">Repository Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="my-awesome-microservice"
                className="w-full mt-1.5 px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-slate-300">Description (optional)</label>
              <input
                type="text"
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Brief summary of your project..."
                className="w-full mt-1.5 px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-3 pt-2">
              <label className="text-xs font-medium text-slate-300">Repository Visibility</label>

              <div
                onClick={() => setIsPrivate(false)}
                className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-center gap-3 ${
                  !isPrivate ? 'bg-indigo-600/10 border-indigo-500/50' : 'bg-slate-900/60 border-slate-800'
                }`}
              >
                <Globe className="w-5 h-5 text-emerald-400" />
                <div>
                  <h4 className="text-xs font-semibold text-white">Public</h4>
                  <p className="text-[11px] text-slate-400">Anyone on the internet can see this repository. You choose who can commit.</p>
                </div>
              </div>

              <div
                onClick={() => setIsPrivate(true)}
                className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-center gap-3 ${
                  isPrivate ? 'bg-indigo-600/10 border-indigo-500/50' : 'bg-slate-900/60 border-slate-800'
                }`}
              >
                <Lock className="w-5 h-5 text-amber-400" />
                <div>
                  <h4 className="text-xs font-semibold text-white">Private</h4>
                  <p className="text-[11px] text-slate-400">You choose who can see and commit to this repository.</p>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg transition flex items-center justify-center gap-2"
            >
              <GitFork className="w-4 h-4" />
              <span>Create Repository</span>
            </button>
          </form>

        </main>
      </div>
    </div>
  );
}
