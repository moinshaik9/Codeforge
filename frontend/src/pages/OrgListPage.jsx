import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import { Building2, Plus, Users, GitFork, ShieldCheck, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function OrgListPage() {
  const orgs = [
    { id: 'org_001', name: 'Acme Software Labs', slug: 'acme-labs', description: 'Enterprise developer solutions building distributed microservices.', avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=300&q=80', members: 18, repos: 6, verified: true },
    { id: 'org_002', name: 'HyperScale AI Open Source', slug: 'hyperscale-ai', description: 'Open source machine learning frameworks and developer tools.', avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80', members: 42, repos: 12, verified: true }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />
      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />
        <main className="flex-1 p-6 space-y-6 overflow-y-auto">
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white flex items-center gap-2">
                <Building2 className="w-5 h-5 text-indigo-400" />
                <span>Organizations</span>
              </h1>
              <p className="text-xs text-slate-400">Manage software teams, permissions, and shared enterprise repositories.</p>
            </div>

            <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg transition flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Create Organization
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {orgs.map(org => (
              <div key={org.id} className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4 hover:border-indigo-500/40 transition">
                <div className="flex items-start gap-4">
                  <img src={org.avatar} alt="Org" className="w-14 h-14 rounded-2xl object-cover ring-2 ring-slate-800" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-sm font-bold text-white">{org.name}</h3>
                      {org.verified && <ShieldCheck className="w-4 h-4 text-indigo-400" />}
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{org.description}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-slate-500 pt-3 border-t border-slate-800">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-slate-400" /> {org.members} Members</span>
                    <span className="flex items-center gap-1"><GitFork className="w-3.5 h-3.5 text-slate-400" /> {org.repos} Repos</span>
                  </div>
                  <span className="text-indigo-400 hover:underline cursor-pointer">Manage Team ➔</span>
                </div>
              </div>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
}
