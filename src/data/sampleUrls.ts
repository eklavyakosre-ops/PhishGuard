export interface SampleUrlItem {
  id: string;
  category: 'Safe / Legitimate' | 'Brand Spoofing' | 'IP Address Host' | 'Excessive Subdomains' | 'Homograph Punycode' | 'URL Shortener' | 'RFC Redirection';
  url: string;
  expectedRisk: 'Low' | 'Medium' | 'High';
  title: string;
  description: string;
  highlightedPattern: string;
}

export const SAMPLE_URLS: SampleUrlItem[] = [
  {
    id: 'sample-safe',
    category: 'Safe / Legitimate',
    url: 'https://www.github.com/security/overview',
    expectedRisk: 'Low',
    title: 'Legitimate Standard Web Portal',
    description: 'Standard enterprise URL with verified HTTPS TLS encryption, concise hierarchy, and authentic domain authority.',
    highlightedPattern: 'Clean official domain hierarchy, standard ports, no credential traps',
  },
  {
    id: 'sample-brand-spoof',
    category: 'Brand Spoofing',
    url: 'http://secure-login-paypal.com.verify-account.info/auth/login.php?session=update',
    expectedRisk: 'High',
    title: 'Compound Brand Impersonation & Plain HTTP',
    description: 'Deceptive domain pairing high-profile brand "paypal" inside an unauthorized root domain with unencrypted HTTP.',
    highlightedPattern: 'Spoofed "paypal" in compound hostname, plain HTTP, multi-token credential triggers',
  },
  {
    id: 'sample-ip-host',
    category: 'IP Address Host',
    url: 'http://192.168.1.105:8080/secure/banking/signin.php?token=verify',
    expectedRisk: 'High',
    title: 'Raw Numerical IP Host with Non-Standard Port',
    description: 'Direct numeric IPv4 address host instead of registered domain, bound to non-standard administrative port :8080.',
    highlightedPattern: 'Raw IPv4 address host, unencrypted HTTP, custom port :8080, credential path',
  },
  {
    id: 'sample-subdomains',
    category: 'Excessive Subdomains',
    url: 'https://signin.account.update.security.bankofamerica.com.redirect-portal.xyz/token',
    expectedRisk: 'High',
    title: 'Excessive Subdomain Stacking with Disposable TLD',
    description: 'Chains 5 nested subdomains to push the real destination root domain (.xyz) off-screen on smartphone mobile browsers.',
    highlightedPattern: '5+ stacked subdomains, high-risk .xyz TLD, brand spoofing in subdomain prefix',
  },
  {
    id: 'sample-punycode',
    category: 'Homograph Punycode',
    url: 'https://xn--appl-43d.com/support/login/verification',
    expectedRisk: 'High',
    title: 'IDN Homograph Punycode Attack',
    description: 'Utilizes Internationalized Domain Name (IDN) Punycode "xn--" with Cyrillic lookalike characters mimicking Apple.',
    highlightedPattern: 'Punycode "xn--" homograph indicator, visual lookalike glyph substitution',
  },
  {
    id: 'sample-shortener',
    category: 'URL Shortener',
    url: 'https://bit.ly/3xY9zQ?redirect=urgent_verify_account',
    expectedRisk: 'Medium',
    title: 'Shortened Link Concealing Destination',
    description: 'Third-party redirect proxy service obscuring the ultimate target server before user clicks.',
    highlightedPattern: 'Known shortening service (bit.ly), urgent redirection parameter query',
  },
  {
    id: 'sample-rfc-masking',
    category: 'RFC Redirection',
    url: 'https://google.com@auth-verify-security-check.net/portal/login',
    expectedRisk: 'High',
    title: 'RFC 3986 "@" Credentials Redirection',
    description: 'Uses the "@" symbol to fool the eye into seeing "google.com", while standard browser routing directs to the attacker server.',
    highlightedPattern: 'RFC 3986 "@" userinfo masking trick, deceptive preceding brand authority',
  },
];
