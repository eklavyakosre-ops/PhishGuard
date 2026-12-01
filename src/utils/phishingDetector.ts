import { URLAnalysisResult, ThreatIndicator, URLComponents, RiskLevel } from '../types';

// Common URL shorteners
const SHORTENER_DOMAINS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'is.gd',
  'ow.ly',
  'cutt.ly',
  'goo.gl',
  'buff.ly',
  'rebrand.ly',
  'shorte.st',
  'adf.ly',
  'tiny.cc',
  'rb.gy',
]);

// Suspicious/abused TLDs commonly seen in low-cost automated phishing campaigns
const HIGH_RISK_TLDS = new Set([
  'xyz',
  'top',
  'click',
  'loan',
  'work',
  'gq',
  'cf',
  'tk',
  'ml',
  'ga',
  'fit',
  'buzz',
  'racing',
  'cam',
  'country',
  'stream',
  'download',
  'review',
  'party',
]);

// High-target brand keywords often impersonated
const TARGET_BRANDS = [
  { name: 'paypal', officialDomain: 'paypal.com' },
  { name: 'apple', officialDomain: 'apple.com' },
  { name: 'microsoft', officialDomain: 'microsoft.com' },
  { name: 'google', officialDomain: 'google.com' },
  { name: 'amazon', officialDomain: 'amazon.com' },
  { name: 'netflix', officialDomain: 'netflix.com' },
  { name: 'chase', officialDomain: 'chase.com' },
  { name: 'bankofamerica', officialDomain: 'bankofamerica.com' },
  { name: 'wellsfargo', officialDomain: 'wellsfargo.com' },
  { name: 'binance', officialDomain: 'binance.com' },
  { name: 'coinbase', officialDomain: 'coinbase.com' },
  { name: 'metamask', officialDomain: 'metamask.io' },
  { name: 'facebook', officialDomain: 'facebook.com' },
  { name: 'instagram', officialDomain: 'instagram.com' },
  { name: 'dropbox', officialDomain: 'dropbox.com' },
  { name: 'steam', officialDomain: 'steampowered.com' },
];

// Suspicious security & credential tokens
const SUSPICIOUS_KEYWORDS = [
  'login',
  'verify',
  'verification',
  'account',
  'secure',
  'security',
  'update',
  'banking',
  'confirm',
  'confirmation',
  'signin',
  'sign-in',
  'wallet',
  'support',
  'billing',
  'auth',
  'authentication',
  'password',
  'token',
  'recover',
  'recovery',
  'identity',
  'credential',
  'validate',
  'validation',
  'reactivate',
  'unusual-activity',
  'suspend',
  'suspension',
];

/**
 * Calculates Shannon Entropy of a string (measures randomness/unpredictability).
 * Useful for detecting Domain Generation Algorithms (DGA) or random token hosts.
 */
function calculateShannonEntropy(str: string): number {
  if (!str || str.length === 0) return 0;
  const frequencies: Record<string, number> = {};
  for (const char of str.toLowerCase()) {
    frequencies[char] = (frequencies[char] || 0) + 1;
  }
  let entropy = 0;
  const len = str.length;
  for (const char in frequencies) {
    const p = frequencies[char] / len;
    entropy -= p * Math.log2(p);
  }
  return Number(entropy.toFixed(3));
}

/**
 * Parses and normalizes a candidate URL safely without throwing fatal exceptions.
 */
export function parseAndNormalizeURL(input: string): { parsed: URL | null; raw: string; error?: string } {
  const trimmed = input.trim();
  if (!trimmed) {
    return { parsed: null, raw: trimmed, error: 'URL input cannot be empty' };
  }

  let formatted = trimmed;
  // If user omitted protocol, prepend https:// for standard parsing
  if (!/^https?:\/\//i.test(formatted) && !/^ftp:\/\//i.test(formatted)) {
    formatted = 'http://' + formatted;
  }

  try {
    const parsed = new URL(formatted);
    // Basic host check
    if (!parsed.hostname || parsed.hostname.length === 0) {
      return { parsed: null, raw: trimmed, error: 'URL must contain a valid domain or host' };
    }
    return { parsed, raw: trimmed };
  } catch {
    return { parsed: null, raw: trimmed, error: 'Invalid URL syntax. Please enter a valid web address' };
  }
}

/**
 * Deconstructs hostname into root domain, TLD, and subdomains
 */
function extractHostParts(hostname: string) {
  const parts = hostname.split('.');
  if (parts.length <= 1) {
    return { domain: hostname, tld: '', subdomains: [] };
  }

  // Handle common compound TLDs like .co.uk, .com.au, .gov.uk
  const compoundTLDs = ['co.uk', 'org.uk', 'gov.uk', 'com.au', 'net.au', 'co.nz', 'co.jp'];
  const lastTwo = parts.slice(-2).join('.');
  let tld = parts[parts.length - 1];
  let domain = '';
  let subdomains: string[] = [];

  if (compoundTLDs.includes(lastTwo) && parts.length >= 3) {
    tld = lastTwo;
    domain = parts[parts.length - 3] + '.' + lastTwo;
    subdomains = parts.slice(0, -3);
  } else {
    tld = parts[parts.length - 1];
    domain = parts.slice(-2).join('.');
    subdomains = parts.slice(0, -2);
  }

  return { domain, tld, subdomains };
}

/**
 * Primary URL phishing heuristic analysis engine.
 * Pure, transparent, explainable rule-based security scoring.
 */
export function analyzeURL(inputUrl: string): URLAnalysisResult {
  const { parsed, raw } = parseAndNormalizeURL(inputUrl);

  if (!parsed) {
    throw new Error('Invalid URL format');
  }

  const indicators: ThreatIndicator[] = [];
  const safeIndicators: string[] = [];
  let accumulatedScore = 0;

  const original = raw;
  const normalized = parsed.href;
  const protocol = parsed.protocol.replace(':', '').toLowerCase();
  const hostname = parsed.hostname.toLowerCase();
  const path = parsed.pathname;
  const query = parsed.search;
  const port = parsed.port;
  const fullUrl = parsed.href;

  const { domain, tld, subdomains } = extractHostParts(hostname);
  const subdomainCount = subdomains.length;

  // 1. IP Address Detection
  const ipv4Regex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
  const isIP = ipv4Regex.test(hostname);
  if (isIP) {
    indicators.push({
      name: 'IP Address as Hostname',
      severity: 'high',
      weight: 35,
      category: 'host',
      explanation:
        'The URL uses a raw numerical IP address instead of a registered domain name. Legitimate public services almost never ask users to browse directly to raw IP addresses.',
    });
    accumulatedScore += 35;
  } else {
    safeIndicators.push('Standard Domain Name used (not a raw numerical IP address)');
  }

  // 2. HTTP vs HTTPS Protocol
  if (protocol === 'http') {
    indicators.push({
      name: 'Insecure Plain HTTP Protocol',
      severity: 'medium',
      weight: 15,
      category: 'protocol',
      explanation:
        'The connection uses unencrypted HTTP. Modern trusted services mandate HTTPS (TLS encryption) to safeguard user credentials in transit.',
    });
    accumulatedScore += 15;
  } else if (protocol === 'https') {
    safeIndicators.push('Encrypted HTTPS protocol in use');
  }

  // 3. Userinfo (@) Symbol RFC 3986 Redirection
  // When an @ symbol appears in the authority section before the host, browsers treat everything before it as credentials.
  const hasAtSymbol = raw.includes('@');
  if (hasAtSymbol) {
    indicators.push({
      name: 'Credentials Redirection (@ Symbol)',
      severity: 'high',
      weight: 35,
      category: 'structure',
      explanation:
        'The URL contains an "@" symbol. In standard URL parsing, everything before the "@" can be used to visually mimic a legitimate brand (e.g. google.com@attacker.com) while directing you to a completely different server.',
    });
    accumulatedScore += 35;
  } else {
    safeIndicators.push('No authorization redirect symbols (@) detected');
  }

  // 4. Excessive Subdomains
  if (subdomainCount >= 3) {
    indicators.push({
      name: 'Excessive Subdomain Stacking',
      severity: subdomainCount >= 4 ? 'high' : 'medium',
      weight: subdomainCount >= 4 ? 25 : 18,
      category: 'structure',
      explanation: `The URL contains ${subdomainCount} nested subdomains (${subdomains.join(
        '.'
      )}). Phishing kits frequently chain subdomains together to obfuscate the real target domain on mobile displays.`,
    });
    accumulatedScore += subdomainCount >= 4 ? 25 : 18;
  } else if (subdomainCount <= 1) {
    safeIndicators.push('Standard, clean subdomain hierarchy');
  }

  // 5. Total URL Length & Path Length
  const urlLength = fullUrl.length;
  if (urlLength > 100) {
    indicators.push({
      name: 'Abnormally Long URL (>100 characters)',
      severity: 'medium',
      weight: 15,
      category: 'structure',
      explanation: `The URL length is ${urlLength} characters. Excessively long URLs are frequently used to hide the true destination or encode payload parameters.`,
    });
    accumulatedScore += 15;
  } else if (urlLength > 75) {
    indicators.push({
      name: 'Elevated URL Length (>75 characters)',
      severity: 'low',
      weight: 8,
      category: 'structure',
      explanation: `The URL is ${urlLength} characters long, slightly higher than standard navigation links.`,
    });
    accumulatedScore += 8;
  } else {
    safeIndicators.push('Standard URL length (concise and legible)');
  }

  // 6. Dot Count Analysis
  const hostDotCount = (hostname.match(/\./g) || []).length;
  if (hostDotCount >= 4) {
    indicators.push({
      name: 'Unusual Dot Frequency in Hostname',
      severity: 'medium',
      weight: 12,
      category: 'structure',
      explanation: `The hostname contains ${hostDotCount} dots. High dot counts in the domain authority indicate fragmented namespace spoofing.`,
    });
    accumulatedScore += 12;
  }

  // 7. Special Characters & Suspicious Delimiters
  const specialChars = (fullUrl.match(/[-_~%&=?]/g) || []).length;
  const specialCharRatio = specialChars / Math.max(1, urlLength);
  if (specialChars > 8 || specialCharRatio > 0.15) {
    indicators.push({
      name: 'High Special Character Density',
      severity: 'low',
      weight: 10,
      category: 'encoding',
      explanation: `Contains ${specialChars} special characters (hyphens, underscores, percent signs), which may indicate token obfuscation.`,
    });
    accumulatedScore += 10;
  }

  // 8. Suspicious URL Encoding (Hex, double percent, etc.)
  const percentMatches = fullUrl.match(/%[0-9a-fA-F]{2}/g) || [];
  const hasDoubleEncoding = fullUrl.includes('%25');
  const hasDotEncoding = fullUrl.toLowerCase().includes('%2e');
  if (hasDoubleEncoding || hasDotEncoding || percentMatches.length > 3) {
    indicators.push({
      name: 'Obfuscated Hex/Percent Encoding',
      severity: hasDoubleEncoding || hasDotEncoding ? 'high' : 'medium',
      weight: hasDoubleEncoding || hasDotEncoding ? 22 : 14,
      category: 'encoding',
      explanation:
        'Detected suspicious percent-encoding (such as double encoding or hex encoded dots) often designed to evade signature-based web filters and security scanners.',
    });
    accumulatedScore += hasDoubleEncoding || hasDotEncoding ? 22 : 14;
  } else {
    safeIndicators.push('Clean URL encoding without obfuscation tricks');
  }

  // 9. Punycode & IDN Homograph Attack
  const hasPunycode = hostname.includes('xn--');
  if (hasPunycode) {
    indicators.push({
      name: 'Punycode / IDN Homograph Indicator',
      severity: 'high',
      weight: 30,
      category: 'encoding',
      explanation:
        'Hostname contains "xn--", denoting Internationalized Domain Name (IDN) Punycode. Attackers use lookalike Cyrillic/Greek characters (homographs) to visually impersonate trusted brands.',
    });
    accumulatedScore += 30;
  } else {
    safeIndicators.push('Standard ASCII character set (no Punycode homograph)');
  }

  // 10. Suspicious / Non-Standard Web Ports
  const isSuspiciousPort = port !== '' && port !== '80' && port !== '443';
  if (isSuspiciousPort) {
    indicators.push({
      name: `Non-Standard Web Port (:${port})`,
      severity: 'medium',
      weight: 20,
      category: 'host',
      explanation: `The URL specifies a non-standard port :${port}. Legitimate web services operate on standard 80 (HTTP) or 443 (HTTPS) ports unless internal or test environments.`,
    });
    accumulatedScore += 20;
  } else {
    safeIndicators.push('Standard web port (80/443)');
  }

  // 11. URL Shortening Services
  const isShortener = SHORTENER_DOMAINS.has(hostname) || SHORTENER_DOMAINS.has(domain);
  if (isShortener) {
    indicators.push({
      name: 'URL Shortener Service Detected',
      severity: 'medium',
      weight: 18,
      category: 'reputation',
      explanation: `The URL uses a known link shortening service (${hostname}). Shortened URLs conceal the ultimate destination, preventing pre-click domain verification.`,
    });
    accumulatedScore += 18;
  }

  // 12. Suspicious TLD
  if (HIGH_RISK_TLDS.has(tld)) {
    indicators.push({
      name: `High-Risk Top-Level Domain (.${tld})`,
      severity: 'medium',
      weight: 16,
      category: 'reputation',
      explanation: `The top-level domain ".${tld}" exhibits statistically elevated abuse rates in phishing intelligence datasets due to ultra-low registration costs.`,
    });
    accumulatedScore += 16;
  }

  // 13. Brand Spoofing / Impersonation Analysis
  let brandSpoofed = false;
  for (const brand of TARGET_BRANDS) {
    const brandName = brand.name;
    const isExactBrand = domain === brand.officialDomain;

    // Check if brand is in subdomains, compound domain, or path while NOT being the official domain
    const appearsInHost = hostname.includes(brandName);
    const appearsInPath = path.toLowerCase().includes(brandName);

    if ((appearsInHost || appearsInPath) && !isExactBrand) {
      indicators.push({
        name: `Brand Impersonation Vector: "${brandName.toUpperCase()}"`,
        severity: 'high',
        weight: 35,
        category: 'keywords',
        explanation: `The URL incorporates the high-value brand name "${brandName}", but the registered root domain is "${domain}" (not the verified official "${
          brand.officialDomain
        }"). This is a hallmark indicator of deceptive phishing portals.`,
      });
      accumulatedScore += 35;
      brandSpoofed = true;
      break;
    }
  }

  // 14. Suspicious Security & Credential Keywords in URL
  const matchedKeywords: string[] = [];
  const textToSearch = (hostname + path + query).toLowerCase();
  for (const kw of SUSPICIOUS_KEYWORDS) {
    // Look for whole token or hyphenated segment
    if (textToSearch.includes(kw)) {
      matchedKeywords.push(kw);
    }
  }

  if (matchedKeywords.length >= 3) {
    indicators.push({
      name: `Multiple Credential Bait Keywords (${matchedKeywords.slice(0, 4).join(', ')})`,
      severity: 'high',
      weight: 25,
      category: 'keywords',
      explanation: `The URL contains ${matchedKeywords.length} security/credential triggers (${matchedKeywords
        .slice(0, 5)
        .join(', ')}). Phishing kits use these keywords to trick users into urgent login or verification actions.`,
    });
    accumulatedScore += 25;
  } else if (matchedKeywords.length >= 1 && !brandSpoofed) {
    indicators.push({
      name: `Sensitive Action Keywords (${matchedKeywords.join(', ')})`,
      severity: 'low',
      weight: 10,
      category: 'keywords',
      explanation: `Contains keywords related to account credentials or security (${matchedKeywords.join(', ')}).`,
    });
    accumulatedScore += 10;
  }

  // 15. Shannon Entropy of Hostname (Detect DGA / random strings)
  const hostEntropy = calculateShannonEntropy(hostname.replace(/\./g, ''));
  if (hostEntropy > 3.9 && hostname.length > 12) {
    indicators.push({
      name: 'High Hostname Entropy (Randomness)',
      severity: 'medium',
      weight: 15,
      category: 'structure',
      explanation: `The hostname displays high Shannon entropy (${hostEntropy} bits/char), characteristic of algorithmic domain generation (DGA) or machine-randomized disposable hosts.`,
    });
    accumulatedScore += 15;
  }

  // 16. Hyphen Count in Domain
  const hyphenCount = (domain.match(/-/g) || []).length;
  if (hyphenCount >= 2) {
    indicators.push({
      name: 'Multiple Hyphens in Domain Name',
      severity: 'low',
      weight: 8,
      category: 'structure',
      explanation: `The domain name has ${hyphenCount} hyphens. Attackers frequently use hyphenated keywords to combine brands with deceptive service names (e.g. secure-login-center).`,
    });
    accumulatedScore += 8;
  }

  // Cap score between 0 and 100
  const finalScore = Math.min(100, Math.max(0, accumulatedScore));

  // Determine Risk Level
  let riskLevel: RiskLevel = 'Low';
  if (finalScore >= 66) {
    riskLevel = 'High';
  } else if (finalScore >= 31) {
    riskLevel = 'Medium';
  } else {
    riskLevel = 'Low';
  }

  // Determine Confidence and Recommendation
  let confidence = 'High Confidence';
  let recommendation = '';
  let summary = '';

  if (riskLevel === 'High') {
    confidence = 'High Confidence (Multiple Severe Vectors Detected)';
    recommendation =
      'CRITICAL: Do NOT visit this link or input passwords, one-time pins, or payment details. If you received this URL via an unsolicited SMS, email, or message, report it as phishing immediately.';
    summary = `High risk detected (${finalScore}/100). The URL exhibits ${indicators.length} suspicious characteristics strongly correlated with deceptive phishing kits.`;
  } else if (riskLevel === 'Medium') {
    confidence = 'Moderate Confidence (Anomalies Present)';
    recommendation =
      'CAUTION: This URL contains structural irregularities or masking techniques. Avoid providing sensitive personal information. If you need to access this organization, navigate directly via their verified official website.';
    summary = `Medium risk detected (${finalScore}/100). Identified ${indicators.length} warning indicators that warrant user caution before clicking or interacting.`;
  } else {
    confidence = 'High Confidence (Standard Structure)';
    recommendation =
      'STANDARD SAFETY: No prominent heuristic anomalies were detected on the URL string. Remember to always verify domain spelling and never enter credentials if anything appears unusual.';
    summary = `Low risk assessment (${finalScore}/100). The URL structure conforms to standard web practices with ${safeIndicators.length} verified safe indicators.`;
  }

  const components: URLComponents = {
    original,
    normalized,
    protocol,
    hostname,
    domain,
    subdomains,
    subdomainCount,
    tld,
    path,
    query,
    port: port || (protocol === 'https' ? '443' : '80'),
    isIP,
    length: urlLength,
    entropy: hostEntropy,
    specialCharCount: specialChars,
    hasAtSymbol,
    hasPunycode,
    isShortener,
  };

  return {
    url: original,
    normalizedUrl: normalized,
    score: finalScore,
    riskLevel,
    confidence,
    indicators,
    safeIndicators,
    recommendation,
    summary,
    components,
    timestamp: Date.now(),
  };
}
