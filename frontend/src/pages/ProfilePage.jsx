import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import Heatmap from '../components/dashboard/Heatmap';
import { useAuth } from '../context/AuthContext';
import {
  User,
  MapPin,
  Link as LinkIcon,
  Github,
  Twitter,
  Linkedin,
  Trophy,
  Star,
  GitFork,
  CheckCircle2,
  Calendar,
  UserPlus,
  UserCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProfilePage() {
  const { user } = useAuth();
  const [isFollowing, setIsFollowing] = useState(false);
  const [followerCount, setFollowerCount] = useState(user?.followers?.length || 128);

  const displayName = user?.name || user?.username || 'Developer';
  const handle = user?.username || 'developer';

  const handleToggleFollow = () => {
    setIsFollowing(!isFollowing);
    setFollowerCount(prev => isFollowing ? prev - 1 : prev + 1);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />

      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />

        <main className="flex-1 p-6 space-y-6 overflow-y-auto">
          
          {/* Profile Cover & Header */}
          <div className="glass-card rounded-3xl overflow-hidden border border-slate-800 relative">
            <div className="h-44 bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 w-full relative">
              <img
                src={user?.coverImage || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80'}
                alt="Cover"
                className="w-full h-full object-cover opacity-40"
              />
            </div>

            <div className="p-6 pt-0 relative flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 -mt-14">
              <div className="flex items-end gap-4">
                <img
                  src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                  alt="Avatar"
                  className="w-24 h-24 rounded-2xl ring-4 ring-slate-950 object-cover shadow-2xl"
                />
                <div className="space-y-1">
                  <h1 className="text-xl font-bold text-white">{displayName}</h1>
                  <p className="text-xs font-mono text-indigo-400">@{handle}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-400 font-mono">
                <div><strong className="text-white">{followerCount}</strong> Followers</div>
                <div><strong className="text-white">{user?.following?.length || 42}</strong> Following</div>
                <button
                  onClick={handleToggleFollow}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition ${
                    isFollowing
                      ? 'bg-slate-800 text-slate-200 border border-slate-700'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg'
                  }`}
                >
                  {isFollowing ? <UserCheck className="w-3.5 h-3.5 text-emerald-400" /> : <UserPlus className="w-3.5 h-3.5" />}
                  <span>{isFollowing ? 'Following' : 'Follow User'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* User Bio & Details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4">
              <h3 className="text-xs font-semibold text-white uppercase tracking-wider font-mono">About Developer</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {user?.bio || 'Software developer passionate about open source tools and cloud-native applications.'}
              </p>
              
              <div className="space-y-2 text-xs text-slate-400 font-mono pt-2 border-t border-slate-800">
                <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-indigo-400" /> {user?.location || 'San Francisco, CA'}</div>
                <div className="flex items-center gap-2"><LinkIcon className="w-3.5 h-3.5 text-indigo-400" /> {user?.website || 'https://codeforge.dev'}</div>
              </div>

              {/* Skills Tags */}
              <div className="pt-2 border-t border-slate-800">
                <span className="text-[10px] font-mono text-slate-500 uppercase block mb-2">Skills & Tech Stack</span>
                <div className="flex flex-wrap gap-1.5">
                  {user?.skills?.map(s => (
                    <span key={s} className="px-2.5 py-1 bg-slate-900 border border-slate-800 rounded-lg text-[11px] font-mono text-indigo-300">
                      {s}
                    </span>
                  )) || <span className="text-xs text-slate-400">React, Node, MongoDB</span>}
                </div>
              </div>
            </div>

            {/* Achievements & Badges */}
            <div className="lg:col-span-2 glass-card rounded-2xl p-5 border border-slate-800 space-y-4">
              <h3 className="text-xs font-semibold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400" />
                <span>Earned Developer Badges</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center space-y-2">
                  <div className="text-2xl">⚡</div>
                  <h4 className="text-xs font-bold text-white">PR Master</h4>
                  <p className="text-[10px] text-slate-400">Merged 50+ pull requests</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center space-y-2">
                  <div className="text-2xl">🔥</div>
                  <h4 className="text-xs font-bold text-white">{user?.streakDays || 14} Day Streak</h4>
                  <p className="text-[10px] text-slate-400">Pushed code consecutively</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center space-y-2">
                  <div className="text-2xl">🤖</div>
                  <h4 className="text-xs font-bold text-white">AI Pioneer</h4>
                  <p className="text-[10px] text-slate-400">Utilized AI code reviews</p>
                </div>
              </div>
            </div>

          </div>

          {/* Authentic Contribution Heatmap */}
          <Heatmap user={user} />

        </main>
      </div>
    </div>
  );
}
