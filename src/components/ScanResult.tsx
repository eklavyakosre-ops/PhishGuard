import React, { useState } from 'react';
import { URLAnalysisResult } from '../types';
import { RiskScore } from './RiskScore';
import { ThreatIndicators } from './ThreatIndicators';
import {
  ExternalLink,
  Copy,
  Check,
  Download,
  AlertOctagon,
  Layers,
  Sparkles,
  Terminal,
  ShieldCheck,
  ShieldAlert,
  Loader2,
  Share2,
  FileText,
  Lock,
} from 'lucide-react';

interface ScanResultProps {
  result: URLAnalysisResult;
  onReScan: (url: string) => void;
}

export const ScanResult: React.FC<ScanResultProps> = ({ result, onReScan }) => {
  const [copied, setCopied] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiReport, setAiReport] = useState(result.aiAnalysis || null);
  const [aiError, setAiError] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadReport = () => {
    const reportData = {
      phishguard_version: '2.4',
      scan_timestamp: new Date(result.timestamp).toISOString(),
      url_analyzed: result.url,
      normalized_url: result.normalizedUrl,
      risk_score: result.score,
      risk_level: result.riskLevel,
      confidence: result.confidence,
      summary: result.summary,
      recommendation: result.recommendation,
      threat_indicators: result.indicators,
      safe_indicators: result.safeIndicators,
      deconstructed_components: result.components,
      ai_threat_intelligence: aiReport,
      disclaimer:
        'PhishGuard provides a heuristic risk assessment for educational and awareness purposes. It does not guarantee whether a domain is safe or malicious.',
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `phishguard-report-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Trigger optional Deep AI threat assessment via server-side API
  const handleDeepAiAssessment = async () => {
    setIsAiLoading(true);
    setAiError(null);
    try {
      const response = await fetch('/api/analyze-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: result.url,
          heuristicResult: {
            score: result.score,
            riskLevel: result.riskLevel,
            indicators: result.indicators,
            components: result.components,
          },
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `Server responded with status ${response.status}`);
      }

      const data = await response.json();
      setAiReport(data.aiAnalysis);
    } catch (err: any) {
      setAiError(err.message || 'AI threat intelligence service is currently unavailable.');
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto" id="scan-result-container">
      {/* Target URL Header Bar */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl p-5 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 overflow-hidden">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">SCANNED TARGET</span>
              <span>•</span>
              <span>{new Date(result.timestamp).toLocaleTimeString()}</span>
            </div>
            <div className="flex items-center gap-2 max-w-full">
              <span
                className="text-base sm:text-lg font-mono font-bold text-white break-all select-all text-cyan-300"
                title={result.url}
              >
                {result.url}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => copyToClipboard(result.url)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 border border-slate-700 transition-colors"
              title="Copy URL"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={handleDownloadReport}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 border border-slate-700 transition-colors"
              title="Download JSON Report"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>Export Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary Risk Score Gauge */}
      <RiskScore
        score={result.score}
        riskLevel={result.riskLevel}
        confidence={result.confidence}
        summary={result.summary}
      />

      {/* Safety Recommendation Banner */}
      <div
        id="recommendation-banner"
        className={`rounded-2xl border p-5 backdrop-blur-xl ${
          result.riskLevel === 'High'
            ? 'border-rose-500/40 bg-rose-950/20 text-rose-100'
            : result.riskLevel === 'Medium'
            ? 'border-amber-500/40 bg-amber-950/20 text-amber-100'
            : 'border-emerald-500/40 bg-emerald-950/20 text-emerald-100'
        }`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`p-2 rounded-xl mt-0.5 ${
              result.riskLevel === 'High'
                ? 'bg-rose-900/60 text-rose-300'
                : result.riskLevel === 'Medium'
                ? 'bg-amber-900/60 text-amber-300'
                : 'bg-emerald-900/60 text-emerald-300'
            }`}
          >
            {result.riskLevel === 'High' ? (
              <AlertOctagon className="w-5 h-5" />
            ) : result.riskLevel === 'Medium' ? (
              <ShieldAlert className="w-5 h-5" />
            ) : (
              <ShieldCheck className="w-5 h-5" />
            )}
          </div>
          <div className="space-y-1 flex-1">
            <h4 className="text-sm font-bold font-mono tracking-wide uppercase">
              Actionable Security Recommendation
            </h4>
            <p className="text-sm leading-relaxed font-sans">{result.recommendation}</p>
          </div>
        </div>
      </div>

      {/* Deconstructed URL Components Inspector */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 backdrop-blur-xl p-5 shadow-lg">
        <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
              URL Structural Component Inspector
            </h4>
          </div>
          <span className="text-[11px] font-mono text-slate-400">Lexical Decomposition</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-xs font-mono">
          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
            <span className="text-slate-400 text-[10px] block mb-1">PROTOCOL</span>
            <span className={`font-semibold ${result.components.protocol === 'https' ? 'text-emerald-400' : 'text-rose-400'}`}>
              {result.components.protocol.toUpperCase()}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
            <span className="text-slate-400 text-[10px] block mb-1">ROOT DOMAIN</span>
            <span className="font-semibold text-cyan-300 truncate block" title={result.components.domain}>
              {result.components.domain || 'N/A'}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
            <span className="text-slate-400 text-[10px] block mb-1">TLD EXTENSION</span>
            <span className="font-semibold text-slate-200">.{result.components.tld || 'none'}</span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
            <span className="text-slate-400 text-[10px] block mb-1">SUBDOMAINS</span>
            <span className={`font-semibold ${result.components.subdomainCount > 2 ? 'text-amber-400' : 'text-slate-200'}`}>
              {result.components.subdomainCount} ({result.components.subdomains.join('.') || 'None'})
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
            <span className="text-slate-400 text-[10px] block mb-1">HOST TYPE</span>
            <span className={`font-semibold ${result.components.isIP ? 'text-rose-400' : 'text-emerald-400'}`}>
              {result.components.isIP ? 'Raw IP Address' : 'Standard DNS Host'}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
            <span className="text-slate-400 text-[10px] block mb-1">PORT ASSIGNMENT</span>
            <span className={`font-semibold ${result.components.port !== '80' && result.components.port !== '443' ? 'text-amber-400' : 'text-slate-200'}`}>
              :{result.components.port}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
            <span className="text-slate-400 text-[10px] block mb-1">TOTAL LENGTH</span>
            <span className={`font-semibold ${result.components.length > 75 ? 'text-amber-400' : 'text-slate-200'}`}>
              {result.components.length} characters
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
            <span className="text-slate-400 text-[10px] block mb-1">SHANNON ENTROPY</span>
            <span className={`font-semibold ${result.components.entropy > 3.8 ? 'text-amber-400' : 'text-cyan-400'}`}>
              {result.components.entropy} bits
            </span>
          </div>
        </div>
      </div>

      {/* Threat Indicators and Explanations */}
      <ThreatIndicators indicators={result.indicators} safeIndicators={result.safeIndicators} />

      {/* Optional Server-Side Deep AI Threat Intelligence */}
      <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white font-mono flex items-center gap-2">
                Advanced AI Threat Intelligence
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800">
                  Gemini Flash Grounded
                </span>
              </h4>
              <p className="text-xs text-slate-400">
                Optional contextual assessment synthesizing brand impersonation, social engineering, and MITRE ATT&CK T1566 techniques.
              </p>
            </div>
          </div>

          {!aiReport && (
            <button
              onClick={handleDeepAiAssessment}
              disabled={isAiLoading}
              className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-semibold shadow-lg shadow-cyan-500/20 transition-all border border-cyan-400/40 disabled:opacity-50"
            >
              {isAiLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-cyan-200" />
                  <span>Synthesizing AI Context...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-cyan-200" />
                  <span>Run Deep AI Assessment</span>
                </>
              )}
            </button>
          )}
        </div>

        {aiError && (
          <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-800/60 text-amber-200 text-xs">
            {aiError}
          </div>
        )}

        {aiReport && (
          <div className="mt-4 space-y-4 pt-4 border-t border-slate-800">
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
              <span className="text-[11px] font-mono uppercase text-cyan-400 tracking-wider block font-bold">
                BEHAVIORAL AI SECURITY SYNTHESIS
              </span>
              <p className="text-xs text-slate-200 leading-relaxed font-sans">{aiReport.assessment}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 block mb-1">TARGETED BRAND ENTITY</span>
                <span className="font-mono font-bold text-rose-400">
                  {aiReport.targetedBrand || 'Unspecified / Generic Harvest'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 block mb-1">MITRE ATT&CK MAPPING</span>
                <span className="font-mono font-bold text-amber-400">
                  {aiReport.mitreAttackTechnique || 'T1566.002 (Spearphishing Link)'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 block mb-1">HEURISTIC CONCURRENCE</span>
                <span className="font-mono font-bold text-emerald-400 uppercase">
                  {aiReport.heuristicAgreement}
                </span>
              </div>
            </div>

            {aiReport.socialEngineeringTactics && aiReport.socialEngineeringTactics.length > 0 && (
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-[11px] font-mono text-slate-400 block mb-2 font-semibold">
                  DETECTED SOCIAL ENGINEERING VECTORS:
                </span>
                <div className="flex flex-wrap gap-2">
                  {aiReport.socialEngineeringTactics.map((tactic, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-rose-950/50 border border-rose-800/50 text-rose-300 text-xs font-mono"
                    >
                      {tactic}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
