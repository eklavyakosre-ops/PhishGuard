import React, { useState } from 'react';
import { SECURITY_TIPS, QUIZ_SCENARIOS } from '../data/educationalTips';
import {
  BookOpen,
  Globe,
  Lock,
  AlertTriangle,
  Link,
  CheckCircle2,
  ShieldAlert,
  HelpCircle,
  Sparkles,
  Check,
  X,
  RotateCcw,
} from 'lucide-react';

interface SecurityTipsProps {
  onTryUrl: (url: string) => void;
}

export const SecurityTips: React.FC<SecurityTipsProps> = ({ onTryUrl }) => {
  const [activeTab, setActiveTab] = useState<'tips' | 'quiz'>('tips');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showExplanation, setShowExplanation] = useState<Record<number, boolean>>({});

  const iconMap: Record<string, any> = {
    Globe: Globe,
    Lock: Lock,
    AlertTriangle: AlertTriangle,
    Link: Link,
    CheckCircle2: CheckCircle2,
    ShieldAlert: ShieldAlert,
  };

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    setShowExplanation((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setShowExplanation({});
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto" id="security-tips-section">
      {/* Header and Mode Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white font-mono flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-cyan-400" />
            Cybersecurity Knowledge & Awareness
          </h2>
          <p className="text-xs text-slate-400">
            Defensive protocols to spot phishing campaigns, deceptive domains, and social engineering tricks
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-mono">
          <button
            onClick={() => setActiveTab('tips')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'tips'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Security Tips
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'quiz'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Spotter Challenge
          </button>
        </div>
      </div>

      {/* Mode 1: Core Educational Tips */}
      {activeTab === 'tips' && (
        <div className="space-y-6">
          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 text-xs text-slate-300 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-cyan-300 font-mono block mb-1">
                How to Identify a Phishing Website
              </span>
              <p className="leading-relaxed">
                Cybercriminals rely on visual mimicry and human psychological urgency. By checking these 6 fundamental structural traits before interacting with any link, you can avoid 99% of common credential harvesting attacks.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SECURITY_TIPS.map((tip) => {
              const Icon = iconMap[tip.iconName] || Globe;
              return (
                <div
                  key={tip.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl hover:border-cyan-500/40 transition-all flex flex-col justify-between shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="p-2.5 rounded-xl bg-cyan-950/60 border border-cyan-800/60 text-cyan-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                        {tip.badge}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-white font-mono mb-2">{tip.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans mb-3">{tip.fullDesc}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-800/80">
                    <span className="text-[10px] font-mono text-cyan-400 block mb-1">TACTICAL EXAMPLE:</span>
                    <p className="text-[11px] font-mono text-slate-400 bg-slate-950/70 p-2 rounded-lg border border-slate-800">
                      {tip.realWorldExample}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Mode 2: Phishing Spotter Challenge Quiz */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between bg-slate-900/80 p-4 rounded-xl border border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-white font-mono">Phishing Spotter Challenge</h3>
              <p className="text-xs text-slate-400">
                Test your threat detection skills against 3 realistic simulated scenarios.
              </p>
            </div>
            <button
              onClick={handleResetQuiz}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Quiz
            </button>
          </div>

          <div className="space-y-4">
            {QUIZ_SCENARIOS.map((scenario) => {
              const selectedOpt = selectedAnswers[scenario.id];
              const isAnswered = selectedOpt !== undefined;

              return (
                <div
                  key={scenario.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl shadow-lg space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                      SCENARIO #{scenario.id}
                    </span>
                  </div>

                  <h4 className="text-sm sm:text-base font-bold text-white font-mono">
                    {scenario.question}
                  </h4>

                  {/* Candidate URL display */}
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-300 break-all select-all flex items-center justify-between gap-2">
                    <span>{scenario.urlCandidate}</span>
                    <button
                      onClick={() => onTryUrl(scenario.urlCandidate)}
                      className="px-2 py-1 rounded bg-slate-800 hover:bg-cyan-900 text-cyan-300 text-[10px] font-mono uppercase whitespace-nowrap transition-colors"
                    >
                      Inspect in Scanner
                    </button>
                  </div>

                  {/* Options */}
                  <div className="space-y-2">
                    {scenario.options.map((opt, optIdx) => {
                      const isSelected = selectedOpt === optIdx;
                      let btnStyle = 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-cyan-500/50';

                      if (isAnswered) {
                        if (opt.isCorrect) {
                          btnStyle = 'bg-emerald-950/60 border-emerald-500/60 text-emerald-200';
                        } else if (isSelected && !opt.isCorrect) {
                          btnStyle = 'bg-rose-950/60 border-rose-500/60 text-rose-200';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(scenario.id, optIdx)}
                          className={`w-full text-left p-3 rounded-xl border transition-all text-xs font-mono flex items-center justify-between gap-3 ${btnStyle}`}
                        >
                          <span>{opt.text}</span>
                          {isAnswered && (
                            <span>
                              {opt.isCorrect ? (
                                <Check className="w-4 h-4 text-emerald-400" />
                              ) : isSelected ? (
                                <X className="w-4 h-4 text-rose-400" />
                              ) : null}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback Explanation */}
                  {isAnswered && (
                    <div
                      className={`p-3 rounded-xl text-xs font-mono ${
                        scenario.options[selectedOpt].isCorrect
                          ? 'bg-emerald-950/40 border border-emerald-800/60 text-emerald-200'
                          : 'bg-rose-950/40 border border-rose-800/60 text-rose-200'
                      }`}
                    >
                      <span className="font-bold block mb-1">
                        {scenario.options[selectedOpt].isCorrect ? '✅ Well Spotted!' : '❌ Incorrect Assessment'}
                      </span>
                      <p>{scenario.options[selectedOpt].explanation}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
