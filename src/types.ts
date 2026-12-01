export type RiskLevel = 'Low' | 'Medium' | 'High';

export type IndicatorSeverity = 'low' | 'medium' | 'high';

export interface ThreatIndicator {
  name: string;
  severity: IndicatorSeverity;
  explanation: string;
  category: 'protocol' | 'host' | 'structure' | 'keywords' | 'encoding' | 'reputation';
  weight: number;
}

export interface URLComponents {
  original: string;
  normalized: string;
  protocol: string;
  hostname: string;
  domain: string;
  subdomains: string[];
  subdomainCount: number;
  tld: string;
  path: string;
  query: string;
  port: string;
  isIP: boolean;
  length: number;
  entropy: number;
  specialCharCount: number;
  hasAtSymbol: boolean;
  hasPunycode: boolean;
  isShortener: boolean;
}

export interface AIAnalysisResult {
  assessment: string;
  targetedBrand?: string;
  socialEngineeringTactics: string[];
  mitreAttackTechnique?: string;
  safeguards: string[];
  heuristicAgreement: 'concurs' | 'elevates' | 'lowers';
}

export interface URLAnalysisResult {
  url: string;
  normalizedUrl: string;
  score: number; // 0 - 100
  riskLevel: RiskLevel;
  confidence: string;
  indicators: ThreatIndicator[];
  safeIndicators: string[];
  recommendation: string;
  summary: string;
  components: URLComponents;
  aiAnalysis?: AIAnalysisResult;
  timestamp: number;
}

export interface ScanHistoryItem {
  id: string;
  url: string;
  score: number;
  riskLevel: RiskLevel;
  timestamp: number;
  indicatorsCount: number;
  topIndicator?: string;
}

export interface ScanStats {
  totalScans: number;
  lowRiskCount: number;
  mediumRiskCount: number;
  highRiskCount: number;
  averageScore: number;
}
