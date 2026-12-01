import React from 'react';
import { RiskLevel } from '../types';
import { ShieldCheck, AlertTriangle, ShieldAlert, Sparkles, CheckCircle, Info } from 'lucide-react';

interface RiskScoreProps {
  score: number;
  riskLevel: RiskLevel;
  confidence: string;
  summary: string;
}

export const RiskScore: React.FC<RiskScoreProps> = ({ score, riskLevel, confidence, summary }) => {
  // SVG circular gauge calculations
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let theme = {
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
    strokeColor: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.3)',
    badgeBg: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40',
    icon: ShieldCheck,
    title: 'Low Risk',
    tag: '🟢 Low Risk',
    description: 'Minimal to no suspicious characteristics detected in the URL structure.',
  };

  if (riskLevel === 'High') {
    theme = {
      color: 'text-rose-400',
      bgColor: 'bg-rose-500/10',
      borderColor: 'border-rose-500/30',
      strokeColor: '#f43f5e',
      glowColor: 'rgba(244, 63, 94, 0.4)',
      badgeBg: 'bg-rose-950/80 text-rose-300 border-rose-500/40',
      icon: ShieldAlert,
      title: 'High Risk',
      tag: '🔴 High Risk',
      description: 'Multiple prominent threat vectors and deceptive heuristics detected.',
    };
  } else if (riskLevel === 'Medium') {
    theme = {
      color: 'text-amber-400',
      bgColor: 'bg-amber-500/10',
      borderColor: 'border-amber-500/30',
      strokeColor: '#f59e0b',
      glowColor: 'rgba(245, 158, 11, 0.35)',
      badgeBg: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
      icon: AlertTriangle,
      title: 'Medium Risk',
      tag: '🟡 Medium Risk',
      description: 'Contains irregular structural patterns or potential masking techniques.',
    };
  }

  const IconComponent = theme.icon;

  return (
    <div
      id="risk-score-card"
      className={`relative overflow-hidden rounded-2xl border ${theme.borderColor} ${theme.bgColor} backdrop-blur-xl p-6 transition-all duration-300 shadow-xl`}
      style={{
        boxShadow: `0 0 30px ${theme.glowColor}, inset 0 1px 0 rgba(255, 255, 255, 0.05)`,
      }}
    >
      <div className="flex flex-col sm:flex-row items-center gap-6">
        {/* Circular Gauge */}
        <div className="relative flex-shrink-0 w-36 h-36 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
            {/* Background Track */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="transparent"
              stroke="#1e293b"
              strokeWidth="12"
              className="opacity-60"
            />
            {/* Progress Stroke */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="transparent"
              stroke={theme.strokeColor}
              strokeWidth="12"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>

          {/* Centered Score */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className={`text-4xl font-extrabold font-mono tracking-tight ${theme.color}`}>
              {score}
            </span>
            <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
              / 100 Risk
            </span>
          </div>
        </div>

        {/* Assessment Details */}
        <div className="flex-1 text-center sm:text-left space-y-2.5">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold font-mono uppercase tracking-wide border ${theme.badgeBg}`}
            >
              <IconComponent className="w-3.5 h-3.5" />
              <span>{theme.tag}</span>
            </div>

            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono text-cyan-300 bg-cyan-950/60 border border-cyan-800/60">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              <span>{confidence}</span>
            </div>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-white font-mono">
            {theme.title} Assessment
          </h3>

          <p className="text-sm text-slate-300 leading-relaxed font-sans">{summary}</p>

          <p className="text-xs text-slate-400 font-sans italic">{theme.description}</p>
        </div>
      </div>
    </div>
  );
};
