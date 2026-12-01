import React, { useState, useEffect, useRef } from 'react';
import { URLAnalysisResult, ScanHistoryItem } from './types';
import { analyzeURL } from './utils/phishingDetector';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { URLScanner } from './components/URLScanner';
import { ScanResult } from './components/ScanResult';
import { StatisticsDashboard } from './components/StatisticsDashboard';
import { ScanHistory } from './components/ScanHistory';
import { SecurityTips } from './components/SecurityTips';
import { PipelineSection } from './components/PipelineSection';
import { AboutProject } from './components/AboutProject';
import { Footer } from './components/Footer';
import { Shield, Sparkles, AlertCircle, ArrowUp } from 'lucide-react';

const STORAGE_KEY = 'phishguard_history_v2';

// Initial educational history records so the telemetry dashboard is instantly demonstrable
const INITIAL_DEMO_HISTORY: ScanHistoryItem[] = [
  {
    id: 'demo-1',
    url: 'https://www.github.com/security',
    score: 0,
    riskLevel: 'Low',
    timestamp: Date.now() - 3600000 * 2,
    indicatorsCount: 0,
    topIndicator: 'Clean authentic domain authority',
  },
  {
    id: 'demo-2',
    url: 'http://secure-login-paypal.com.account-update.xyz/auth',
    score: 85,
    riskLevel: 'High',
    timestamp: Date.now() - 3600000 * 4,
    indicatorsCount: 4,
    topIndicator: 'Brand Impersonation & Subdomain Stacking',
  },
  {
    id: 'demo-3',
    url: 'https://bit.ly/3xY9zQ?redirect=verify',
    score: 38,
    riskLevel: 'Medium',
    timestamp: Date.now() - 3600000 * 8,
    indicatorsCount: 2,
    topIndicator: 'URL Shortener Service Detected',
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('scanner');
  const [currentResult, setCurrentResult] = useState<URLAnalysisResult | null>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [initialInputUrl, setInitialInputUrl] = useState<string>('');
  const [history, setHistory] = useState<ScanHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore local storage parse errors
    }
    return INITIAL_DEMO_HISTORY;
  });

  const scannerRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  // Sync history to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Storage quota exceeded or disabled
    }
  }, [history]);

  const handleScan = (targetUrl: string) => {
    setIsScanning(true);
    setInitialInputUrl(targetUrl);

    // Simulate multi-vector heuristic processing delay
    setTimeout(() => {
      try {
        const result = analyzeURL(targetUrl);
        setCurrentResult(result);

        // Add to history
        const newHistoryItem: ScanHistoryItem = {
          id: `scan-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          url: result.url,
          score: result.score,
          riskLevel: result.riskLevel,
          timestamp: result.timestamp,
          indicatorsCount: result.indicators.length,
          topIndicator: result.indicators[0]?.name || 'Standard Structure',
        };

        setHistory((prev) => [newHistoryItem, ...prev.filter((item) => item.url !== result.url)].slice(0, 50));

        // Switch to scanner tab if not already on it
        setActiveTab('scanner');

        // Scroll to results smoothly
        setTimeout(() => {
          resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      } catch (err: any) {
        console.error('Scan evaluation error:', err);
      } finally {
        setIsScanning(false);
      }
    }, 850);
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  const handleDeleteHistoryItem = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const scrollToScanner = () => {
    scannerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} onScanClick={scrollToScanner} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10">
        {/* Scanner View */}
        {activeTab === 'scanner' && (
          <div className="space-y-10 animate-fadeIn">
            {/* Hero Header */}
            <Hero />

            {/* URL Scanner Console */}
            <div ref={scannerRef}>
              <URLScanner
                onScan={handleScan}
                isScanning={isScanning}
                initialUrl={initialInputUrl}
              />
            </div>

            {/* Scan Results View (if analyzed) */}
            {currentResult && (
              <div ref={resultRef} className="pt-4 border-t border-slate-800/80">
                <ScanResult result={currentResult} onReScan={handleScan} />
              </div>
            )}

            {/* Quick Access Scan History on Scanner View */}
            <div className="pt-8 border-t border-slate-800/80">
              <ScanHistory
                history={history}
                onSelectUrl={handleScan}
                onClearHistory={handleClearHistory}
                onDeleteItem={handleDeleteHistoryItem}
              />
            </div>
          </div>
        )}

        {/* Dashboard / Analytics View */}
        {activeTab === 'stats' && (
          <div className="space-y-8 animate-fadeIn">
            <StatisticsDashboard history={history} />
            <div className="pt-6 border-t border-slate-800">
              <ScanHistory
                history={history}
                onSelectUrl={(url) => {
                  setActiveTab('scanner');
                  handleScan(url);
                }}
                onClearHistory={handleClearHistory}
                onDeleteItem={handleDeleteHistoryItem}
              />
            </div>
          </div>
        )}

        {/* Security Education & Spotter Challenge */}
        {activeTab === 'education' && (
          <div className="animate-fadeIn">
            <SecurityTips
              onTryUrl={(url) => {
                setActiveTab('scanner');
                handleScan(url);
              }}
            />
          </div>
        )}

        {/* Pipeline Architecture ("How It Works") */}
        {activeTab === 'pipeline' && (
          <div className="animate-fadeIn">
            <PipelineSection />
          </div>
        )}

        {/* About Project & Engineering Day Specs */}
        {activeTab === 'about' && (
          <div className="animate-fadeIn">
            <AboutProject />
          </div>
        )}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={setActiveTab} />
    </div>
  );
}
