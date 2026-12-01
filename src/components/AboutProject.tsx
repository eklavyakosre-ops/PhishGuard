import React from 'react';
import { PROJECT_DETAILS } from '../data/projectData';
import {
  Info,
  Shield,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  Rocket,
  Code2,
  Terminal,
  Cpu,
  Layers,
  Sparkles,
} from 'lucide-react';

export const AboutProject: React.FC = () => {
  return (
    <div className="space-y-8 max-w-5xl mx-auto" id="about-project-section">
      {/* Header */}
      <div className="border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Info className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl sm:text-2xl font-black text-white font-mono uppercase tracking-wide">
            About PhishGuard – Project Specifications
          </h2>
        </div>
        <p className="text-xs text-slate-400">
          Academic engineering overview, problem statement, heuristic algorithms, constraints, and future roadmap
        </p>
      </div>

      {/* Problem & Proposed Solution 2-Column */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* The Problem */}
        <div className="rounded-2xl border border-rose-500/20 bg-slate-900/80 p-5 backdrop-blur-xl shadow-lg space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-rose-950/60 border border-rose-800/60 text-rose-400">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
              The Cybersecurity Problem
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
            {PROJECT_DETAILS.problem}
          </p>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 text-[11px] font-mono text-slate-400">
            • 3.4 billion phishing emails sent daily worldwide<br />
            • Mobile browsers truncate long hostnames, hiding the real root domain<br />
            • 80%+ of phishing pages now carry free valid SSL/TLS padlocks
          </div>
        </div>

        {/* Proposed Solution */}
        <div className="rounded-2xl border border-cyan-500/20 bg-slate-900/80 p-5 backdrop-blur-xl shadow-lg space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-800/60 text-cyan-400">
              <Shield className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
              The Proposed Solution
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
            {PROJECT_DETAILS.solution}
          </p>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 text-[11px] font-mono text-slate-400">
            • Instant, zero-execution inspection (no payload detonation)<br />
            • Transparent, explainable heuristic scoring matrix (0–100)<br />
            • Optional server-side AI threat intel with MITRE ATT&CK mapping
          </div>
        </div>
      </div>

      {/* Technologies Used & Detection Methodology */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Technologies Used */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl shadow-lg space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-950/60 border border-blue-800/60 text-blue-400">
              <Code2 className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
              Technologies & System Stack
            </h3>
          </div>
          <div className="space-y-2">
            {PROJECT_DETAILS.technologies.map((tech, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-xs font-mono text-slate-300 bg-slate-950/70 p-2 rounded-lg border border-slate-800"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Detection Methodology */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl shadow-lg space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-950/60 border border-emerald-800/60 text-emerald-400">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
              Detection Methodology & Vectors
            </h3>
          </div>
          <div className="space-y-2">
            {PROJECT_DETAILS.methodology.map((meth, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 text-xs text-slate-300 bg-slate-950/70 p-2 rounded-lg border border-slate-800"
              >
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>{meth}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Limitations Section */}
      <div className="rounded-2xl border border-amber-500/20 bg-slate-900/80 p-5 backdrop-blur-xl shadow-lg space-y-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-amber-950/60 border border-amber-800/60 text-amber-400">
            <Lightbulb className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
            Current System Constraints & Academic Limitations
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          In strict adherence to academic honesty and transparent engineering, PhishGuard acknowledges the following constraints:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PROJECT_DETAILS.limitations.map((lim, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300">
              {lim}
            </div>
          ))}
        </div>
      </div>

      {/* Future Improvements Section */}
      <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 p-6 backdrop-blur-xl shadow-xl space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            <Rocket className="w-4 h-4" />
          </div>
          <h3 className="text-base font-bold text-white font-mono uppercase tracking-wider">
            Future Research & Engineering Upgrades
          </h3>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed font-sans">
          Potential phase 2 and commercial production enhancements planned for the PhishGuard architecture:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {PROJECT_DETAILS.futureImprovements.map((imp, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/90 text-xs text-slate-300 flex items-start gap-2.5"
            >
              <span className="text-cyan-400 font-mono font-bold">0{idx + 1}.</span>
              <span className="leading-snug">{imp}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Mandatory Disclaimer */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 text-xs text-center font-mono">
        <span className="text-slate-300 font-bold block mb-1">CYBERSECURITY DISCLAIMER & COMPLIANCE</span>
        PhishGuard performs client-side heuristic inspection of URL strings and public metadata. It does not access, download, or execute remote payloads. The tool provides a probabilistic risk assessment and cannot guarantee whether an external resource is 100% benign or malicious. Always exercise zero-trust caution when handling unverified links.
      </div>
    </div>
  );
};
