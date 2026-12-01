import React from 'react';
import { ShieldAlert, ShieldCheck, Binary, EyeOff, Zap, LockKeyhole } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden pt-8 pb-4 text-center">
      {/* Background ambient cybersecurity grid glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-500/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/4 left-1/3 w-[350px] h-[200px] bg-blue-600/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="relative max-w-4xl mx-auto px-4">
        {/* Subtle Cyber Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
          <Binary className="w-3.5 h-3.5 text-cyan-400" />
          <span>ZERO-EXECUTION URL INSPECTION ENGINE</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white font-mono uppercase mb-3">
          PHISH<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500">GUARD</span>
        </h1>

        {/* Primary User Prompt Quote */}
        <p className="text-lg sm:text-2xl font-medium text-slate-200 mb-3 tracking-normal">
          “Detect suspicious URLs before they become a threat.”
        </p>

        {/* Explainable heuristic value prop */}
        <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-400 mb-6 leading-relaxed">
          Advanced real-time heuristic analyzer decomposing lexical structures, brand spoofing traps, entropy anomalies, and homograph punycode patterns. Understand <span className="text-cyan-300 font-medium">why</span> a link is dangerous with full transparency.
        </p>

        {/* Feature Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs text-slate-300 font-mono">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <LockKeyhole className="w-3.5 h-3.5 text-cyan-400" />
            <span>No-Execution Safe Detonation</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>14+ Threat Heuristic Vectors</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Explainable Risk Matrix (0–100)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
