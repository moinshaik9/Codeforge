import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import MonacoEditor from '@monaco-editor/react';
import { Code, Plus, Copy, CheckCircle2 } from 'lucide-react';

export default function SnippetsPage() {
  const [copied, setCopied] = useState(false);
  const snippet = `// Reusable Socket.IO Auto-Reconnect Hook\nimport { useEffect } from 'react';\nimport { io } from 'socket.io-client';\n\nexport function useSocketChannel(roomId) {\n  useEffect(() => {\n    const socket = io('https://codeforge.dev', { query: { roomId } });\n    return () => socket.disconnect();\n  }, [roomId]);\n}`;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />
      <div className="flex-1 flex max-w-7xl mx-auto w-full">
        <Sidebar />
        <main className="flex-1 p-6 space-y-6 overflow-y-auto">
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-white flex items-center gap-2">
                <Code className="w-5 h-5 text-indigo-400" />
                <span>Code Snippet Library</span>
              </h1>
              <p className="text-xs text-slate-400">Save, share, and test reusable code blocks across projects.</p>
            </div>
            <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold shadow-lg transition flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> New Snippet
            </button>
          </div>

          <div className="glass-card rounded-3xl border border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white font-mono">useSocketChannel.js</h3>
                <span className="text-[11px] text-slate-400">JavaScript / React Custom Hook</span>
              </div>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(snippet);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied' : 'Copy Snippet'}</span>
              </button>
            </div>

            <div className="h-48 border border-slate-800 rounded-2xl overflow-hidden">
              <MonacoEditor
                height="100%"
                theme="vs-dark"
                language="javascript"
                value={snippet}
                options={{ readOnly: true, minimap: { enabled: false } }}
              />
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
