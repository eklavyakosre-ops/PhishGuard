import React, { useState, useRef, useEffect } from 'react';
import { SAMPLE_URLS, SampleUrlItem } from '../data/sampleUrls';
import { parseAndNormalizeURL } from '../utils/phishingDetector';
import {
  Search,
  Globe,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  X,
  Clipboard,
  Check,
  ArrowRight,
  Loader2,
  Terminal,
  Layers,
  HelpCircle,
  Cpu,
} from 'lucide-react';

interface URLScannerProps {
  onScan: (url: string) => void;
  isScanning: boolean;
  initialUrl?: string;
}

export const URLScanner: React.FC<URLScannerProps> = ({ onScan, isScanning, initialUrl = '' }) => {
  const [inputUrl, setInputUrl] = useState(initialUrl);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isPasting, setIsPasting] = useState(false);
  const [scanStepIndex, setScanStepIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialUrl) {
      setInputUrl(initialUrl);
    }
  }, [initialUrl]);

  // Animated scanning inspection phases
  const scanPhases = [
    'Parsing URI components & standardizing RFC 3986 tokens...',
    'Evaluating Shannon entropy on host & path tokens...',
    'Checking Internationalized Punycode homograph indicators...',
    'Testing brand impersonation & compound domain hierarchies...',
    'Synthesizing multi-vector risk weight matrix...',
  ];

  useEffect(() => {
    let interval: any;
    if (isScanning) {
      setScanStepIndex(0);
      interval = setInterval(() => {
        setScanStepIndex((prev) => (prev < scanPhases.length - 1 ? prev + 1 : prev));
      }, 350);
    }
    return () => clearInterval(interval);
  }, [isScanning]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setValidationError(null);

    const trimmed = inputUrl.trim();
    if (!trimmed) {
      setValidationError('Please enter a URL to analyze.');
      inputRef.current?.focus();
      return;
    }

    const { parsed, error } = parseAndNormalizeURL(trimmed);
    if (error || !parsed) {
      setValidationError(error || 'Invalid URL syntax. Please enter a valid web link.');
      return;
    }

    onScan(trimmed);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInputUrl(text.trim());
        setValidationError(null);
        setIsPasting(true);
        setTimeout(() => setIsPasting(false), 1500);
      }
    } catch {
      // Clipboard permissions may not be granted
      setValidationError('Clipboard read permission denied. Please paste directly.');
    }
  };

  const handleClear = () => {
    setInputUrl('');
    setValidationError(null);
    inputRef.current?.focus();
  };

  const handleSelectSample = (sample: SampleUrlItem) => {
    setInputUrl(sample.url);
    setValidationError(null);
    onScan(sample.url);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6" id="scanner-section">
      {/* Primary Scanner Box */}
      <div className="relative rounded-2xl border border-cyan-500/40 bg-slate-900/90 backdrop-blur-2xl p-4 sm:p-6 shadow-[0_0_40px_rgba(6,182,212,0.15)]">
        {/* Top Header Label */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold font-mono text-cyan-300 uppercase tracking-wider">
              Target URL Analysis Console
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
            Supports HTTP, HTTPS, raw IPs & IDNs
          </span>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="relative flex items-center">
            <div className="absolute left-4 text-slate-400 pointer-events-none">
              <Search className="w-5 h-5 text-cyan-400/80" />
            </div>

            <input
              ref={inputRef}
              id="url-input-field"
              type="text"
              value={inputUrl}
              onChange={(e) => {
                setInputUrl(e.target.value);
                if (validationError) setValidationError(null);
              }}
              placeholder="Enter or paste any suspicious website link (e.g. secure-login.com or 192.168.1.1)..."
              disabled={isScanning}
              className="w-full pl-12 pr-28 sm:pr-32 py-3.5 sm:py-4 rounded-xl bg-slate-950/90 border border-slate-700/80 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 text-white placeholder-slate-500 text-sm sm:text-base font-mono transition-all outline-none"
            />

            {/* Quick Action Buttons inside Input */}
            <div className="absolute right-3 flex items-center gap-1.5">
              {inputUrl && !isScanning && (
                <button
                  type="button"
                  id="btn-clear-url"
                  onClick={handleClear}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  title="Clear input"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                id="btn-paste-url"
                onClick={handlePaste}
                className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono text-slate-300 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 transition-colors"
                title="Paste from clipboard"
              >
                {isPasting ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Clipboard className="w-3.5 h-3.5" />}
                <span>{isPasting ? 'Pasted' : 'Paste'}</span>
              </button>
            </div>
          </div>

          {/* Validation Error Message */}
          {validationError && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-950/60 border border-rose-800/80 text-rose-200 text-xs font-mono animate-fadeIn">
              <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Primary Scan Button */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <div className="text-[11px] text-slate-400 font-mono flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Zero-execution inspection: safe for analyzing live threats</span>
            </div>

            <button
              id="btn-scan-submit"
              type="submit"
              disabled={isScanning}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:via-sky-400 hover:to-blue-500 text-white font-bold font-mono text-sm uppercase tracking-wider shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all border border-cyan-400/40 active:scale-95 disabled:opacity-50"
            >
              {isScanning ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Analyzing Heuristics...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-cyan-200" />
                  <span>Scan URL Now</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Live Scanning Animated Progress Overlay */}
        {isScanning && (
          <div className="mt-5 p-4 rounded-xl bg-slate-950/80 border border-cyan-500/30 font-mono text-xs space-y-2">
            <div className="flex items-center justify-between text-cyan-300">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span>HEURISTIC ENGINE INSPECTION: STEP {scanStepIndex + 1} OF {scanPhases.length}</span>
              </div>
              <span className="text-[10px] text-slate-400">ACTIVE DETONATION SANDBOX</span>
            </div>

            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 rounded-full"
                style={{ width: `${((scanStepIndex + 1) / scanPhases.length) * 100}%` }}
              />
            </div>

            <p className="text-slate-300 italic animate-pulse">{scanPhases[scanStepIndex]}</p>
          </div>
        )}
      </div>

      {/* Demo Mode / Educational Test Samples */}
      <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 sm:p-5 backdrop-blur-xl">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold font-mono text-white uppercase tracking-wider">
              Educational Test Samples (Demo Mode)
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-400">Click any preset to simulate analysis</span>
        </div>

        <p className="text-xs text-slate-400 mb-3 font-sans">
          Practice identifying various threat signatures with safe, simulated educational URLs:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {SAMPLE_URLS.map((sample) => {
            const isHigh = sample.expectedRisk === 'High';
            const isMed = sample.expectedRisk === 'Medium';

            return (
              <button
                key={sample.id}
                id={`btn-sample-${sample.id}`}
                onClick={() => handleSelectSample(sample)}
                disabled={isScanning}
                className="text-left p-3 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900/90 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold text-slate-200 group-hover:text-cyan-300 font-mono transition-colors">
                      {sample.category}
                    </span>
                    <span
                      className={`text-[9px] font-bold font-mono uppercase px-1.5 py-0.5 rounded border ${
                        isHigh
                          ? 'bg-rose-950 text-rose-300 border-rose-800'
                          : isMed
                          ? 'bg-amber-950 text-amber-300 border-amber-800'
                          : 'bg-emerald-950 text-emerald-300 border-emerald-800'
                      }`}
                    >
                      {sample.expectedRisk} Risk
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mb-2 font-sans">{sample.description}</p>
                </div>

                <div className="text-[10px] font-mono text-cyan-400/90 truncate bg-slate-900/80 px-2 py-1 rounded border border-slate-800/80">
                  {sample.url}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
