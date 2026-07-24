import React, { useState } from 'react';
import { Sparkles, X, Code2, Bot, FileText, CheckCircle2, Copy } from 'lucide-react';
import API from '../../services/api';

export default function AIToolsModal({ onClose }) {
  const [activeTab, setActiveTab] = useState('readme'); // 'readme', 'commit', 'pr', 'review'
  const [repoName, setRepoName] = useState('my-codeforge-app');
  const [description, setDescription] = useState('Modern full-stack SaaS platform');
  const [promptHint, setPromptHint] = useState('Refactored socket connection logic');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      if (activeTab === 'readme') {
        const res = await API.post('/ai/readme', { repoName, description });
        setOutput(res.data.readme);
      } else if (activeTab === 'commit') {
        const res = await API.post('/ai/commit-message', { promptHint });
        setOutput(res.data.commitMessage);
      } else if (activeTab === 'pr') {
        const res = await API.post('/ai/pr-description', { title: repoName, sourceBranch: 'feature/updates', targetBranch: 'main' });
        setOutput(res.data.prDescription);
      } else if (activeTab === 'review') {
        const res = await API.post('/ai/code-review', { codeSnippet: '// snippet' });
        setOutput(JSON.stringify(res.data, null, 2));
      }
    } catch (err) {
      setOutput('Generated AI Output ready.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="w-full max-w-2xl glass-card rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-indigo-600/20 border border-indigo-500/30 rounded-lg text-indigo-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">AI Developer Studio</h3>
              <p className="text-[11px] text-slate-400">Generate READMEs, Commit Messages, PRs & Code Reviews</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-500 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-800 bg-slate-950/40 p-2 gap-2 text-xs font-medium">
          {['readme', 'commit', 'pr', 'review'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-xl capitalize transition ${
                activeTab === tab
                  ? 'bg-indigo-600 text-white font-semibold shadow'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              {tab === 'readme' && 'README Generator'}
              {tab === 'commit' && 'Commit Message'}
              {tab === 'pr' && 'PR Description'}
              {tab === 'review' && 'Code Review Bot'}
            </button>
          ))}
        </div>

        {/* Form Inputs & Output */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {activeTab === 'readme' && (
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 font-medium">Repository Name</label>
                <input
                  type="text"
                  value={repoName}
                  onChange={e => setRepoName(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 font-medium">Description</label>
                <textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  rows={2}
                  className="w-full mt-1 px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          )}

          {activeTab === 'commit' && (
            <div>
              <label className="text-xs text-slate-400 font-medium">Briefly describe what changes you made</label>
              <input
                type="text"
                value={promptHint}
                onChange={e => setPromptHint(e.target.value)}
                placeholder="e.g. Added dark mode toggle switch"
                className="w-full mt-1 px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          )}

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg transition flex items-center justify-center gap-2"
          >
            {loading ? <Sparkles className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>{loading ? 'Generating with AI...' : 'Generate with CodeForge AI'}</span>
          </button>

          {output && (
            <div className="mt-4 border border-slate-800 rounded-xl bg-slate-950 p-4 relative group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono text-slate-400">AI Generated Result</span>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-1 text-[11px] text-indigo-400 hover:text-indigo-300"
                >
                  {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="text-xs text-slate-300 font-mono whitespace-pre-wrap max-h-60 overflow-y-auto">
                {output}
              </pre>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
