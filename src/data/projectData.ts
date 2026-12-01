export interface PipelineStage {
  step: number;
  title: string;
  shortDesc: string;
  detailedExplanation: string;
  technologies: string;
  iconName: string;
  sampleInput: string;
  sampleOutput: string;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: 1,
    title: 'URL Input & Normalization',
    shortDesc: 'Validates structure and normalizes protocols according to RFC 3986.',
    detailedExplanation:
      'Sanitizes user input string, strips dangerous whitespace or invisible null bytes, prepends implicit scheme headers (https/http), parses standard URI components, and validates valid hostname syntax.',
    technologies: 'RFC 3986 Standard, URL API Parser, Input Sanitizer',
    iconName: 'Terminal',
    sampleInput: 'secure-paypal.com.verify-login.xyz/token',
    sampleOutput: 'https://secure-paypal.com.verify-login.xyz/token',
  },
  {
    step: 2,
    title: 'Feature Extraction (Lexical & Host)',
    shortDesc: 'Deconstructs URL into discrete syntactic and mathematical features.',
    detailedExplanation:
      'Extracts 14+ signal vectors: hostname dot count, subdomain nesting depth, path length, special delimiter ratio, character entropy (Shannon formula), userinfo "@" masking, numeric IPv4 detection, and punycode flags.',
    technologies: 'Shannon Entropy Algorithm, Hostname Tokenizer, Regex Lexers',
    iconName: 'Layers',
    sampleInput: 'Host: "secure-paypal.com.verify-login.xyz"',
    sampleOutput: 'Subdomains: 3, Entropy: 4.12, Dots: 3, Length: 52 chars',
  },
  {
    step: 3,
    title: 'Heuristic Threat Evaluation',
    shortDesc: 'Evaluates extraction vectors against cybersecurity threat patterns.',
    detailedExplanation:
      'Compares extracted tokens against brand spoofing targets (PayPal, Apple, Bank of America), unencrypted HTTP channels, known URL shortening pools, malicious top-level domains, and non-standard network ports.',
    technologies: 'Cyber Threat Intelligence Heuristics, Pattern Rule Matching',
    iconName: 'Cpu',
    sampleInput: 'Brand: "paypal" detected, Root Domain: "verify-login.xyz"',
    sampleOutput: 'Violation: Brand Spoofing detected (+35 weight)',
  },
  {
    step: 4,
    title: 'Weighted Risk Score Calculation',
    shortDesc: 'Aggregates weighted threat vectors into a calibrated 0–100 risk score.',
    detailedExplanation:
      'Applies a non-linear weighted sum model capping scores between 0 and 100. Categorizes into Low Risk (0–30), Medium Risk (31–65), or High Risk (66–100) with confidence intervals.',
    technologies: 'Dynamic Weighting Matrix, Threshold Classifier',
    iconName: 'Gauge',
    sampleInput: 'Weights: +35 (Brand) + 15 (HTTP) + 20 (Subdomains)',
    sampleOutput: 'Final Score: 70/100 (High Risk)',
  },
  {
    step: 5,
    title: 'Explainable Indicator Generation',
    shortDesc: 'Produces plain-language security explanations for every flag.',
    detailedExplanation:
      'Rather than a black-box binary verdict, PhishGuard generates clear human-readable explanations detailing exactly why an attribute is considered dangerous, alongside verified safe attributes.',
    technologies: 'Explainable Security Logic, Severity Badging',
    iconName: 'FileSearch',
    sampleInput: 'Raw Indicator Flag: is_ip_host = true',
    sampleOutput: '"Raw numerical IP address host detected instead of registered domain."',
  },
  {
    step: 6,
    title: 'Actionable Safety Guidance',
    shortDesc: 'Translates technical risk assessment into clear user actions.',
    detailedExplanation:
      'Delivers immediate incident guidance: advice on credential safety, reporting procedures, safe alternate navigation paths, and educational context to prevent social engineering compromise.',
    technologies: 'Zero-Trust Protocol Recommendations',
    iconName: 'ShieldCheck',
    sampleInput: 'Risk Level: High',
    sampleOutput: 'Recommendation: "CRITICAL: Do NOT enter credentials or payment info."',
  },
];

export const PROJECT_DETAILS = {
  problem:
    'Phishing remains the #1 initial compromise vector in cybersecurity breaches, causing over $10 billion in annual global losses. Modern attackers employ deceptive subdomains, homoglyphs, and URL shorteners that easily deceive casual users on mobile displays.',
  solution:
    'PhishGuard is a zero-trust, explainable client-side heuristic inspection engine. It deconstructs and analyzes URL string features without executing potentially malicious payloads on the user machine, providing instant, transparent risk metrics and educational guidance.',
  methodology: [
    'Lexical Analysis: Character count, dot density, and special symbol ratios.',
    'Host Decomposition: Root domain extraction, compound TLD handling, and subdomain chaining.',
    'Brand Impersonation Matching: Cross-referencing high-value targets against unauthorized domains.',
    'Entropy Modeling: Shannon entropy calculations to identify machine-generated DGA domains.',
    'Protocol & Port Validation: Flagging plain HTTP and non-standard web application ports.',
    'Deceptive Syntax Detection: RFC 3986 userinfo masking (@) and Punycode (xn--) homographs.',
  ],
  technologies: [
    'Frontend: React 19, TypeScript, Tailwind CSS, Lucide Icons',
    'Data Visualization: Recharts (Donut, Timeline, Bar metrics)',
    'Motion & Animation: Motion (Smooth interactive transitions)',
    'Full-Stack API: Node.js Express, Vite dev middleware',
    'AI Intelligence: @google/genai TypeScript SDK (Gemini 3.8 Flash)',
    'Local Persistence: Browser LocalStorage (Zero server tracking)',
  ],
  limitations: [
    'Static URL Analysis: Analyzes URL metadata and lexical patterns without executing or rendering live DOM payloads (preserving user safety).',
    'WHOIS Domain Age: Without an external paid threat-intelligence subscription (like VirusTotal or DomainTools), exact domain creation dates are estimated via heuristic signals.',
    'Evolving Obfuscation: Highly sophisticated zero-day redirection chains may require sandbox runtime detonation.',
  ],
  futureImprovements: [
    'Supervised ML Model: Train Random Forest or XGBoost classifiers on 500,000+ PhishTank & OpenPhish datasets.',
    'Threat Intel Feeds: Direct integration with Google Safe Browsing API and VirusTotal v3.',
    'Browser Extension: Real-time Chrome/Firefox pre-navigation link inspection.',
    'QR Code Scanner: Optical decoding of physical QR codes to intercept Quishing (QR phishing).',
    'Email Header Analyzer: Parse SPF, DKIM, and DMARC alignment on raw email headers.',
    'Multilingual Interface: Localized security education in 12+ international languages.',
  ],
};
