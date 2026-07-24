import React, { useState } from 'react';
import { useSocket } from '../../context/SocketContext';
import { Bot, Send, X, Users } from 'lucide-react';

export default function TeamChatModal({ onClose }) {
  const { messages, sendMessage } = useSocket();
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage('general', input.trim());
    setInput('');
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 w-full max-w-md glass-card rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col h-[500px]">
      
      {/* Header */}
      <div className="p-3.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-emerald-400" />
          <div>
            <h4 className="text-xs font-semibold text-white">CodeForge Team Chat</h4>
            <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> #general channel
            </span>
          </div>
        </div>
        <button onClick={onClose} className="p-1 text-slate-500 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950/60">
        {messages.map((msg) => (
          <div key={msg.id} className="flex items-start gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 font-bold text-xs flex items-center justify-center font-mono">
              {msg.sender[0].toUpperCase()}
            </div>
            <div className="flex-1 bg-slate-900/80 border border-slate-800 p-2.5 rounded-xl">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-indigo-400">@{msg.sender}</span>
                <span className="text-[9px] text-slate-500">{msg.time}</span>
              </div>
              <p className="text-xs text-slate-200 mt-1">{msg.content}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-3 border-t border-slate-800 bg-slate-900/80 flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Message team channel..."
          className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-indigo-500"
        />
        <button
          type="submit"
          className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
}
