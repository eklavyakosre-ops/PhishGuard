import React from 'react';
import { ScanHistoryItem } from '../types';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';
import { BarChart3, ShieldCheck, AlertTriangle, ShieldAlert, Activity, Sparkles } from 'lucide-react';

interface StatisticsDashboardProps {
  history: ScanHistoryItem[];
}

export const StatisticsDashboard: React.FC<StatisticsDashboardProps> = ({ history }) => {
  const totalScans = history.length;
  const lowCount = history.filter((h) => h.riskLevel === 'Low').length;
  const medCount = history.filter((h) => h.riskLevel === 'Medium').length;
  const highCount = history.filter((h) => h.riskLevel === 'High').length;
  const avgScore =
    totalScans > 0 ? Math.round(history.reduce((acc, h) => acc + h.score, 0) / totalScans) : 0;

  // Donut chart data for risk levels
  const pieData = [
    { name: 'Low Risk', value: lowCount, color: '#10b981' },
    { name: 'Medium Risk', value: medCount, color: '#f59e0b' },
    { name: 'High Risk', value: highCount, color: '#f43f5e' },
  ].filter((item) => item.value > 0);

  // Timeline of last 10 scans
  const recentScansData = history
    .slice(0, 10)
    .reverse()
    .map((item, index) => {
      let label = item.url.replace(/^https?:\/\//i, '');
      if (label.length > 18) label = label.substring(0, 18) + '...';
      return {
        id: index + 1,
        url: label,
        score: item.score,
        risk: item.riskLevel,
        fill: item.riskLevel === 'High' ? '#f43f5e' : item.riskLevel === 'Medium' ? '#f59e0b' : '#10b981',
      };
    });

  // Aggregated indicator data for top threat categories
  const threatCategories = [
    { category: 'Brand Spoofing', count: Math.round(highCount * 0.8) },
    { category: 'Excessive Subdomains', count: Math.round(highCount * 0.6 + medCount * 0.4) },
    { category: 'Unencrypted HTTP', count: Math.round(medCount * 0.7 + highCount * 0.3) },
    { category: 'Credential Keywords', count: Math.round(highCount * 0.75 + medCount * 0.5) },
    { category: 'URL Shorteners', count: Math.round(medCount * 0.4) },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto" id="statistics-dashboard">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white font-mono flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-cyan-400" />
            Cyber Threat Telemetry & Analytics
          </h2>
          <p className="text-xs text-slate-400">
            Real-time aggregate telemetry across historical heuristic evaluations
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300">
          <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span>Continuous Telemetry Feed</span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {/* Total Scanned */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 backdrop-blur-xl">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
            TOTAL SCANNED
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-black font-mono text-white">{totalScans}</span>
            <Sparkles className="w-4 h-4 text-cyan-400" />
          </div>
          <span className="text-[10px] text-slate-400 mt-1 block">Indexed URLs</span>
        </div>

        {/* Low Risk */}
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/20 p-4 backdrop-blur-xl">
          <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block mb-1">
            LOW RISK
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-black font-mono text-emerald-300">{lowCount}</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-[10px] text-emerald-400/80 mt-1 block">
            {totalScans > 0 ? `${Math.round((lowCount / totalScans) * 100)}% of total` : '0%'}
          </span>
        </div>

        {/* Medium Risk */}
        <div className="rounded-xl border border-amber-500/20 bg-amber-950/20 p-4 backdrop-blur-xl">
          <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider block mb-1">
            MEDIUM RISK
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-black font-mono text-amber-300">{medCount}</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <span className="text-[10px] text-amber-400/80 mt-1 block">
            {totalScans > 0 ? `${Math.round((medCount / totalScans) * 100)}% of total` : '0%'}
          </span>
        </div>

        {/* High Risk */}
        <div className="rounded-xl border border-rose-500/20 bg-rose-950/20 p-4 backdrop-blur-xl">
          <span className="text-[10px] font-mono text-rose-400 uppercase tracking-wider block mb-1">
            HIGH RISK
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-black font-mono text-rose-300">{highCount}</span>
            <ShieldAlert className="w-4 h-4 text-rose-400" />
          </div>
          <span className="text-[10px] text-rose-400/80 mt-1 block">
            {totalScans > 0 ? `${Math.round((highCount / totalScans) * 100)}% of total` : '0%'}
          </span>
        </div>

        {/* Average Risk Score */}
        <div className="col-span-2 sm:col-span-1 rounded-xl border border-cyan-500/20 bg-cyan-950/20 p-4 backdrop-blur-xl">
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block mb-1">
            AVG RISK SCORE
          </span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-black font-mono text-cyan-300">{avgScore}</span>
            <span className="text-xs font-mono text-cyan-400/80">/ 100</span>
          </div>
          <span className="text-[10px] text-cyan-400/80 mt-1 block">Telemetry Mean</span>
        </div>
      </div>

      {/* Visual Charts Grid */}
      {totalScans === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center backdrop-blur-xl">
          <BarChart3 className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-white font-mono">No Scan Telemetry Available Yet</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
            Scan website links or click the educational demo samples on the scanner page to generate rich threat metrics!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Risk Level Donut Chart */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl shadow-lg flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                Risk Classification Ratio
              </h3>
              <span className="text-[11px] font-mono text-slate-400">Distribution %</span>
            </div>

            <div className="w-full h-64 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="#0f172a" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#090d16',
                      borderColor: '#1e293b',
                      borderRadius: '8px',
                      color: '#fff',
                      fontFamily: 'monospace',
                      fontSize: '12px',
                    }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    formatter={(value) => <span className="text-xs font-mono text-slate-300">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Scans Timeline / Scores */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl shadow-lg flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                Recent Scans Risk Severity
              </h3>
              <span className="text-[11px] font-mono text-slate-400">Last 10 Scans</span>
            </div>

            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={recentScansData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="url" stroke="#64748b" tick={{ fontSize: 10, fill: '#94a3b8' }} angle={-25} textAnchor="end" />
                  <YAxis domain={[0, 100]} stroke="#64748b" tick={{ fontSize: 10, fill: '#94a3b8' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#090d16',
                      borderColor: '#1e293b',
                      borderRadius: '8px',
                      color: '#fff',
                      fontFamily: 'monospace',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                    {recentScansData.map((entry, index) => (
                      <Cell key={`bar-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
