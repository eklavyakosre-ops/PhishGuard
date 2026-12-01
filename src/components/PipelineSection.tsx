import React, { useState } from 'react';
import { PIPELINE_STAGES, PipelineStage } from '../data/projectData';
import {
  GitFork,
  ArrowDown,
  ArrowRight,
  Terminal,
  Layers,
  Cpu,
  Gauge,
  FileSearch,
  ShieldCheck,
  CheckCircle,
  Binary,
} from 'lucide-react';

export const PipelineSection: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<PipelineStage>(PIPELINE_STAGES[0]);

  const iconMap: Record<string, any> = {
    Terminal,
    Layers,
    Cpu,
    Gauge,
    FileSearch,
    ShieldCheck,
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto" id="pipeline-section">
      {/* Header */}
      <div className="border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <GitFork className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl sm:text-2xl font-black text-white font-mono uppercase tracking-wide">
            Detection Architecture & Pipeline
          </h2>
        </div>
        <p className="text-xs text-slate-400">
          Visual multi-stage workflow from raw untrusted URL input to calibrated risk metrics and mitigation
        </p>
      </div>

      {/* Visual Pipeline Flowchart Diagram */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 sm:p-6 backdrop-blur-xl shadow-xl">
        <div className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider mb-4 flex items-center justify-between">
          <span>End-to-End Processing Pipeline</span>
          <span className="text-slate-400 text-[11px] font-normal">Click any stage to inspect inner logic</span>
        </div>

        {/* Responsive Grid/Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 relative">
          {PIPELINE_STAGES.map((stage, idx) => {
            const Icon = iconMap[stage.iconName] || Terminal;
            const isSelected = selectedStage.step === stage.step;

            return (
              <div
                key={stage.step}
                onClick={() => setSelectedStage(stage)}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-cyan-950/40 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.25)]'
                    : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900/90'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-cyan-300 border border-slate-700">
                      PHASE 0{stage.step}
                    </span>
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-cyan-400' : 'text-slate-400'}`} />
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-white font-mono mb-1">{stage.title}</h3>
                  <p className="text-[11px] text-slate-400 font-sans line-clamp-2">{stage.shortDesc}</p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-cyan-400">
                  <span>{stage.technologies.split(',')[0]}</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Stage Deep-Dive Panel */}
      <div className="rounded-2xl border border-cyan-500/30 bg-slate-900/90 backdrop-blur-xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold px-2 py-1 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
              PHASE {selectedStage.step} OF 6
            </span>
            <h3 className="text-base font-bold text-white font-mono">{selectedStage.title}</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">{selectedStage.technologies}</span>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
          {selectedStage.detailedExplanation}
        </p>

        {/* Input / Output Simulation for this stage */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-mono text-xs">
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-1">
              INPUT DATA VECTOR
            </span>
            <span className="text-amber-300 break-all">{selectedStage.sampleInput}</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-1">
              OUTPUT HEURISTIC TRANSFORMATION
            </span>
            <span className="text-cyan-300 break-all">{selectedStage.sampleOutput}</span>
          </div>
        </div>

        {/* Mathematical/algorithmic grounding */}
        <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 text-[11px] font-mono text-slate-400">
          <span className="text-cyan-400 font-bold block mb-0.5">TECHNICAL SPECIFICATION NOTE:</span>
          <span>
            {selectedStage.step === 2
              ? 'Shannon Entropy formula H(X) = -Σ P(xi) log2 P(xi) measures domain byte randomness. Normal human-registered domains average 2.4–3.2 bits; automated DGA botnets exceed 3.9 bits.'
              : selectedStage.step === 4
              ? 'Weighted risk model R = min(100, Σ wi * fi) where weights wi are calibrated against empirical phishing threat datasets from PhishTank and OpenPhish feeds.'
              : 'Implemented entirely with zero-trust client sandboxing to prevent arbitrary remote code execution, cookie leakage, or CSRF exploitation during scanning.'}
          </span>
        </div>
      </div>
    </div>
  );
};
