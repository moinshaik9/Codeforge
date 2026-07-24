import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const commitData = [
  { day: 'Mon', commits: 12 },
  { day: 'Tue', commits: 28 },
  { day: 'Wed', commits: 19 },
  { day: 'Thu', commits: 42 },
  { day: 'Fri', commits: 35 },
  { day: 'Sat', commits: 8 },
  { day: 'Sun', commits: 15 }
];

const langData = [
  { name: 'TypeScript', value: 45, color: '#3178c6' },
  { name: 'JavaScript', value: 30, color: '#f7df1e' },
  { name: 'Python', value: 15, color: '#3572A5' },
  { name: 'Docker', value: 10, color: '#384d54' }
];

export default function AnalyticsCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Commit Velocity Area Chart */}
      <div className="lg:col-span-2 glass-card rounded-2xl p-5 border border-slate-800 space-y-4">
        <div>
          <h3 className="text-xs font-semibold text-white">Commit Frequency & Velocity</h3>
          <p className="text-[11px] text-slate-400">Total commits pushed over the past 7 days</p>
        </div>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={commitData}>
              <defs>
                <linearGradient id="commitGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px' }}
                itemStyle={{ color: '#818cf8' }}
              />
              <Area type="monotone" dataKey="commits" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#commitGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Language Breakdown Pie Chart */}
      <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4">
        <div>
          <h3 className="text-xs font-semibold text-white">Language Distribution</h3>
          <p className="text-[11px] text-slate-400">Primary stack share across active repositories</p>
        </div>
        <div className="h-44 w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={langData}
                innerRadius={45}
                outerRadius={65}
                paddingAngle={4}
                dataKey="value"
              >
                {langData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '12px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          {langData.map(l => (
            <div key={l.name} className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: l.color }}></span>
              <span className="text-slate-300 font-medium">{l.name}</span>
              <span className="text-slate-500 text-[10px] font-mono">{l.value}%</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
