import React from 'react';
import { Link } from 'react-router-dom';
import {
  Code2,
  Sparkles,
  GitPullRequest,
  Kanban,
  Shield,
  Zap,
  Terminal,
  ArrowRight,
  CheckCircle2,
  Users,
  Building2,
  Star,
  Globe,
  MessageSquare
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white">
      
      {/* Landing Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-600/20 border border-indigo-500/30 rounded-xl text-indigo-400">
              <Code2 className="w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 font-mono">
              CodeForge
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-xs font-medium text-slate-300">
            <a href="#features" className="hover:text-indigo-400 transition">Features</a>
            <a href="#studio" className="hover:text-indigo-400 transition">Monaco Studio</a>
            <a href="#pricing" className="hover:text-indigo-400 transition">Pricing</a>
            <a href="#faq" className="hover:text-indigo-400 transition">FAQ</a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-900 transition"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition flex items-center gap-1.5"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        {/* Glow Gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-pink-600/20 blur-[120px] pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-6 text-center space-y-8 relative z-10">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span>Introducing CodeForge 2.0 AI Git Engine</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
            Next-Generation <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">Developer Collaboration</span> Platform
          </h1>

          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-light">
            Modern Git workflow, embedded Monaco code editing, AI code reviews, real-time team chat, and interactive Kanban boards — all in one unified cloud workspace.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/dashboard"
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm shadow-xl shadow-indigo-600/30 transition flex items-center justify-center gap-2"
            >
              <Terminal className="w-4 h-4" />
              <span>Open Developer Platform</span>
            </Link>
            <a
              href="#studio"
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 font-semibold text-sm transition"
            >
              Explore Features
            </a>
          </div>

          {/* Platform Stats Banner */}
          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="p-4 rounded-2xl glass-card border border-slate-800 text-center">
              <div className="text-2xl font-bold text-white font-mono">10M+</div>
              <div className="text-xs text-slate-400 mt-1">Commits Processed</div>
            </div>
            <div className="p-4 rounded-2xl glass-card border border-slate-800 text-center">
              <div className="text-2xl font-bold text-indigo-400 font-mono">99.99%</div>
              <div className="text-xs text-slate-400 mt-1">Uptime SLA</div>
            </div>
            <div className="p-4 rounded-2xl glass-card border border-slate-800 text-center">
              <div className="text-2xl font-bold text-purple-400 font-mono">500k+</div>
              <div className="text-xs text-slate-400 mt-1">Pull Requests Merged</div>
            </div>
            <div className="p-4 rounded-2xl glass-card border border-slate-800 text-center">
              <div className="text-2xl font-bold text-emerald-400 font-mono">&lt; 15ms</div>
              <div className="text-xs text-slate-400 mt-1">Socket Sync Latency</div>
            </div>
          </div>

        </div>
      </section>

      {/* Interactive Studio Preview */}
      <section id="studio" className="py-16 max-w-7xl mx-auto px-6">
        <div className="glass-card rounded-3xl border border-slate-800 p-3 shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-slate-900/90 rounded-2xl mb-3 border border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
              <span className="text-xs font-mono text-slate-400 ml-2">codeforge-studio // App.jsx</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-md">AI Auto-Save Active</span>
            </div>
          </div>
          <div className="p-6 bg-slate-950 rounded-2xl font-mono text-xs text-slate-300 overflow-x-auto border border-slate-900">
            <pre>
{`import React, { useState } from 'react';
import { CodeForgeAI, MonacoEditor } from '@codeforge/sdk';

export function DeveloperStudio() {
  const [review, setReview] = useState(null);

  const runAICodeReview = async (code) => {
    const summary = await CodeForgeAI.review({ snippet: code });
    setReview(summary); // Returns quality score & bug detection
  };

  return (
    <MonacoEditor theme="vs-dark" onChange={runAICodeReview} />
  );
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 max-w-7xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="text-3xl font-bold text-white">Engineered for Enterprise Software Teams</h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">Everything you need to plan, build, review, and ship production applications.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3 hover:border-indigo-500/40 transition">
            <div className="p-2.5 w-max rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white">AI Developer Studio</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Auto-generate README files, commit messages, PR descriptions, and get instant code quality analysis.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3 hover:border-purple-500/40 transition">
            <div className="p-2.5 w-max rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
              <GitPullRequest className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white">Git Engine & PR Workflow</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Full branch switching, merge conflict detection, commit history timeline, and tag release automation.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3 hover:border-pink-500/40 transition">
            <div className="p-2.5 w-max rounded-xl bg-pink-600/20 text-pink-400 border border-pink-500/30">
              <Kanban className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-white">Kanban & Scrum Boards</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Agile project management with drag-and-drop task progression, sprint milestones, and assignees.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 max-w-7xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold text-white">Transparent Developer Pricing</h2>
          <p className="text-slate-400 text-sm">Scale seamlessly from individual open-source dev to enterprise organization.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white">Developer</h3>
              <div className="text-3xl font-extrabold text-white">$0 <span className="text-xs text-slate-400 font-normal">/ month</span></div>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Unlimited Public Repositories</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Monaco Editor & Readme Generator</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 100 AI Code Review Credits / mo</li>
              </ul>
            </div>
            <Link to="/register" className="w-full py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-center text-xs font-semibold hover:border-slate-700 transition">Get Started Free</Link>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-indigo-500/60 shadow-2xl space-y-6 flex flex-col justify-between relative">
            <span className="absolute -top-3 right-6 bg-indigo-600 text-white text-[10px] font-mono px-3 py-1 rounded-full uppercase tracking-wider font-semibold">Most Popular</span>
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white">Pro Team</h3>
              <div className="text-3xl font-extrabold text-indigo-400">$19 <span className="text-xs text-slate-400 font-normal">/ member / mo</span></div>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Everything in Free</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Unlimited Private Repositories</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Real-time Team Chat & Socket Sync</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Advanced Kanban & Scrum Boards</li>
              </ul>
            </div>
            <Link to="/register" className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-center text-xs font-semibold text-white shadow-lg transition">Start Pro Trial</Link>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white">Enterprise</h3>
              <div className="text-3xl font-extrabold text-white">Custom</div>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Dedicated EC2 / On-Premise Instance</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Custom LLM API Model Binding</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> 24/7 Priority SLA & Audit Logs</li>
              </ul>
            </div>
            <Link to="/register" className="w-full py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-center text-xs font-semibold hover:border-slate-700 transition">Contact Enterprise</Link>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-12 glass-card bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500 font-mono">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-indigo-400" />
            <span>© 2026 CodeForge Platform Inc. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300 transition">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition">Terms of Service</a>
            <a href="#" className="hover:text-slate-300 transition">Documentation</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
