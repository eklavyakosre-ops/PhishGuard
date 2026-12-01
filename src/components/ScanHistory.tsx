import React, { useState } from 'react';
import { ScanHistoryItem, RiskLevel } from '../types';
import { History, Trash2, Search, ArrowRight, ShieldAlert, ShieldCheck, AlertTriangle, RotateCcw, Download } from 'lucide-react';

interface ScanHistoryProps {
  history: ScanHistoryItem[];
  onSelectUrl: (url: string) => void;
  onClearHistory: () => void;
  onDeleteItem: (id: string) => void;
}

export const ScanHistory: React.FC<ScanHistoryProps> = ({
  history,
  onSelectUrl,
  onClearHistory,
  onDeleteItem,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'All' | RiskLevel>('All');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const filteredHistory = history.filter((item) => {
    const matchesSearch = item.url.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'All' || item.riskLevel === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-4 max-w-5xl mx-auto" id="scan-history-section">
      {/* Header & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
            <History className="w-5 h-5 text-cyan-400" />
            Inspection Audit History
          </h3>
          <p className="text-xs text-slate-400">
            Encrypted client-side storage of previous scans ({history.length} items logged)
          </p>
        </div>

        {/* Clear History Button */}
        {history.length > 0 && (
          <div className="flex items-center gap-2">
            {showClearConfirm ? (
              <div className="flex items-center gap-2 bg-rose-950/80 p-1.5 rounded-xl border border-rose-800/80 text-xs">
                <span className="text-rose-200 text-[11px] font-mono">Confirm delete?</span>
                <button
                  onClick={() => {
                    onClearHistory();
                    setShowClearConfirm(false);
                  }}
                  className="px-2 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white font-mono text-[10px] font-bold"
                >
                  Yes, Clear All
                </button>
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="px-2 py-1 rounded bg-slate-800 text-slate-300 font-mono text-[10px]"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                id="btn-clear-history"
                onClick={() => setShowClearConfirm(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-rose-950/50 text-slate-400 hover:text-rose-300 border border-slate-800 hover:border-rose-800/50 text-xs font-mono transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear History</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        {/* Search */}
        <div className="relative w-full sm:flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search logged URLs..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-white placeholder-slate-500 font-mono outline-none focus:border-cyan-400"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800 text-xs w-full sm:w-auto justify-center">
          {(['All', 'High', 'Medium', 'Low'] as const).map((level) => (
            <button
              key={level}
              onClick={() => setSelectedFilter(level)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium transition-all ${
                selectedFilter === level
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* History Items List */}
      {filteredHistory.length === 0 ? (
        <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-8 text-center backdrop-blur-sm">
          <History className="w-8 h-8 text-slate-600 mx-auto mb-2" />
          <p className="text-xs text-slate-400 font-mono">
            {history.length === 0
              ? 'No URL scans recorded in this session yet.'
              : 'No scanned URLs match the current search filter.'}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {filteredHistory.map((item) => {
            const isHigh = item.riskLevel === 'High';
            const isMed = item.riskLevel === 'Medium';

            return (
              <div
                key={item.id}
                id={`history-row-${item.id}`}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-slate-700 transition-all backdrop-blur-sm group"
              >
                {/* URL and Date */}
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      onClick={() => onSelectUrl(item.url)}
                      className="text-xs font-mono font-bold text-white group-hover:text-cyan-300 cursor-pointer truncate block"
                      title={item.url}
                    >
                      {item.url}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                    <span>{new Date(item.timestamp).toLocaleString()}</span>
                    <span>•</span>
                    <span>{item.indicatorsCount} threat vectors</span>
                  </div>
                </div>

                {/* Score & Actions */}
                <div className="flex items-center gap-3 justify-between sm:justify-end flex-shrink-0">
                  {/* Risk Badge */}
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${
                        isHigh
                          ? 'bg-rose-950/80 text-rose-300 border-rose-500/40'
                          : isMed
                          ? 'bg-amber-950/80 text-amber-300 border-amber-500/40'
                          : 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                      }`}
                    >
                      {item.riskLevel} Risk
                    </span>

                    <span className="text-xs font-mono font-bold text-slate-200">
                      {item.score}/100
                    </span>
                  </div>

                  {/* Re-Scan & Delete Buttons */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onSelectUrl(item.url)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-cyan-950 hover:text-cyan-300 text-slate-300 border border-slate-700 transition-colors"
                      title="Re-scan this URL"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onDeleteItem(item.id)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950 hover:text-rose-300 text-slate-400 border border-slate-700 transition-colors"
                      title="Remove from history"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
