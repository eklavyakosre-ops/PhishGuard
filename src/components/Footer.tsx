import React from 'react';
import { ShieldCheck, ShieldAlert, Heart, Terminal, Lock } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/90 text-slate-400 text-xs py-8 mt-16 font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-cyan-950 border border-cyan-800 text-cyan-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-sm text-white">
              PHISH<span className="text-cyan-400">GUARD</span>
            </span>
            <span className="text-[10px] text-slate-500">| Academic Cybersecurity Initiative</span>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <button onClick={() => onNavigate('scanner')} className="hover:text-cyan-300 transition-colors">
              URL Scanner
            </button>
            <button onClick={() => onNavigate('stats')} className="hover:text-cyan-300 transition-colors">
              Telemetry Dashboard
            </button>
            <button onClick={() => onNavigate('education')} className="hover:text-cyan-300 transition-colors">
              Security Tips
            </button>
            <button onClick={() => onNavigate('pipeline')} className="hover:text-cyan-300 transition-colors">
              Pipeline Architecture
            </button>
            <button onClick={() => onNavigate('about')} className="hover:text-cyan-300 transition-colors">
              About Project
            </button>
          </div>
        </div>

        {/* Disclaimer Notice */}
        <div className="pt-4 border-t border-slate-900 text-slate-500 text-[11px] leading-relaxed text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            Disclaimer: PhishGuard evaluates syntactic and heuristic risk indicators for cybersecurity awareness and research. It does not warrant or guarantee absolute site safety.
          </p>
          <div className="flex items-center gap-1.5 flex-shrink-0 text-slate-400">
            <Lock className="w-3.5 h-3.5 text-cyan-400" />
            <span>Zero-Execution Sandbox</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
