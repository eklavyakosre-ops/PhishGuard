import React, { useState } from 'react';
import { ThreatIndicator } from '../types';
import { ShieldAlert, AlertTriangle, Info, CheckCircle2, ShieldCheck, Filter } from 'lucide-react';

interface ThreatIndicatorsProps {
  indicators: ThreatIndicator[];
  safeIndicators: string[];
}

export const ThreatIndicators: React.FC<ThreatIndicatorsProps> = ({ indicators, safeIndicators }) => {
  const [filter, setFilter] = useState<'all' | 'high' | 'safe'>('all');

  const filteredIndicators = indicators.filter((ind) => {
    if (filter === 'high') return ind.severity === 'high';
    return true;
  });

  const highCount = indicators.filter((i) => i.severity === 'high').length;
  const medCount = indicators.filter((i) => i.severity === 'medium').length;
  const lowCount = indicators.filter((i) => i.severity === 'low').length;

  return (
    <div className="space-y-6" id="threat-indicators-section">
      {/* Header & Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-cyan-400" />
            Threat Indicators & Explanations
          </h3>
          <p className="text-xs text-slate-400">
            Granular breakdown of suspicious heuristic patterns and verified safe characteristics
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-slate-900/80 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setFilter('all')}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
              filter === 'all'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All Signals ({indicators.length})
          </button>
          {highCount > 0 && (
            <button
              onClick={() => setFilter('high')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                filter === 'high'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  : 'text-slate-400 hover:text-rose-400'
              }`}
            >
              High Severity ({highCount})
            </button>
          )}
          <button
            onClick={() => setFilter('safe')}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
              filter === 'safe'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-emerald-400'
            }`}
          >
            Safe Signals ({safeIndicators.length})
          </button>
        </div>
      </div>

      {/* Flagged Suspicious Indicators */}
      {filter !== 'safe' && (
        <div className="space-y-3">
          {indicators.length === 0 ? (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-6 text-center">
              <ShieldCheck className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
              <h4 className="text-base font-semibold text-emerald-300 font-mono">No Suspicious Threat Indicators Detected</h4>
              <p className="text-xs text-slate-400 max-w-md mx-auto mt-1">
                The URL structure adheres to standard web conventions and did not trigger any of the 14+ heuristic anomaly flags.
              </p>
            </div>
          ) : (
            filteredIndicators.map((item, idx) => {
              let severityBadge = {
                badge: 'bg-rose-950/80 text-rose-300 border-rose-500/40',
                border: 'border-rose-500/25 bg-rose-950/10 hover:border-rose-500/40',
                icon: ShieldAlert,
                iconColor: 'text-rose-400',
                label: 'High Severity',
              };

              if (item.severity === 'medium') {
                severityBadge = {
                  badge: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
                  border: 'border-amber-500/25 bg-amber-950/10 hover:border-amber-500/40',
                  icon: AlertTriangle,
                  iconColor: 'text-amber-400',
                  label: 'Medium Severity',
                };
              } else if (item.severity === 'low') {
                severityBadge = {
                  badge: 'bg-sky-950/80 text-sky-300 border-sky-500/40',
                  border: 'border-sky-500/25 bg-sky-950/10 hover:border-sky-500/40',
                  icon: Info,
                  iconColor: 'text-sky-400',
                  label: 'Low Severity',
                };
              }

              const Icon = severityBadge.icon;

              return (
                <div
                  key={idx}
                  id={`indicator-card-${idx}`}
                  className={`rounded-xl border p-4 transition-all duration-200 backdrop-blur-sm ${severityBadge.border}`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 p-2 rounded-lg bg-slate-900/80 border border-slate-800 ${severityBadge.iconColor}`}>
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <h4 className="text-sm font-bold text-white font-mono">{item.name}</h4>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-md bg-slate-900 border border-slate-700 text-slate-300">
                            +{item.weight} pts
                          </span>
                          <span
                            className={`text-[10px] font-semibold font-mono uppercase px-2 py-0.5 rounded-full border ${severityBadge.badge}`}
                          >
                            {severityBadge.label}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed font-sans">{item.explanation}</p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Positive / Safe Indicators */}
      {(filter === 'all' || filter === 'safe') && (
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/10 p-5 mt-6 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <h4 className="text-sm font-bold text-emerald-300 font-mono">
              Positive & Safe Structural Indicators ({safeIndicators.length})
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {safeIndicators.map((safeText, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-xs text-slate-300 bg-slate-900/60 p-2 rounded-lg border border-slate-800/80"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                <span>{safeText}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
