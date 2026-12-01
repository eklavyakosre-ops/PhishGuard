export interface SecurityTip {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  badge: string;
  realWorldExample: string;
}

export const SECURITY_TIPS: SecurityTip[] = [
  {
    id: 'tip-domain',
    title: 'Scrutinize the Root Domain Carefully',
    shortDesc: 'Attackers register lookalike domains with typos, hyphens, or wrong extensions.',
    fullDesc:
      'Always look at the characters immediately before the last slash or extension (the root domain). In "paypal.com.verify-auth.net", the real host is "verify-auth.net", NOT PayPal! Look for swapped letters (e.g. rn instead of m) or homoglyphs.',
    iconName: 'Globe',
    badge: 'Domain Hygiene',
    realWorldExample: 'Example: "amaz0n-security.com" vs "amazon.com"',
  },
  {
    id: 'tip-https',
    title: "Don't Blindly Trust the Padlock / HTTPS",
    shortDesc: 'HTTPS only encrypts the wire; over 80% of phishing kits now have SSL certificates.',
    fullDesc:
      'A green padlock or HTTPS only indicates that the connection between your browser and the remote server is encrypted. Anyone can obtain a free SSL certificate (via Let’s Encrypt, Cloudflare, etc.). A secure connection to a cybercriminal is still dangerous!',
    iconName: 'Lock',
    badge: 'Protocol Truth',
    realWorldExample: 'A site with valid HTTPS can still be an active credential harvester.',
  },
  {
    id: 'tip-urgency',
    title: 'Beware of Artificial Urgency & Fear Tactics',
    shortDesc: 'Phishing relies on psychological triggers: "Account suspended in 24 hours".',
    fullDesc:
      'Social engineering exploits human panic. Phrases like "Immediate Action Required", "Unauthorized transaction detected", or "Your account will be terminated today" are intended to make you bypass rational scrutiny. Legitimate banks rarely give immediate ultimatum deadlines.',
    iconName: 'AlertTriangle',
    badge: 'Social Engineering',
    realWorldExample: 'Example: "Urgent: Confirm your identity within 2 hours to avoid penalty."',
  },
  {
    id: 'tip-shorteners',
    title: 'Avoid Clicking Unverified Shortened URLs',
    shortDesc: 'Link shorteners mask the destination, preventing pre-click domain inspection.',
    fullDesc:
      'Shorteners like bit.ly, tinyurl, or t.co hide the true host and path. If you encounter a shortened URL in an SMS or unexpected email, use link expander utilities or avoid clicking until you inspect the resolved target.',
    iconName: 'Link',
    badge: 'Obfuscation Defense',
    realWorldExample: 'Example: A text message with "bit.ly/3xY9zQ" claiming your package delivery failed.',
  },
  {
    id: 'tip-verify',
    title: 'Navigate Directly Through Official Channels',
    shortDesc: 'Never click password reset or banking links from unrequested communications.',
    fullDesc:
      'If you receive an alert from your bank, PayPal, Netflix, or workplace, do not click the link in the message. Open your browser, type the official address yourself (e.g. chase.com), or use your verified mobile banking application directly.',
    iconName: 'CheckCircle2',
    badge: 'Zero-Trust Habit',
    realWorldExample: 'Instead of clicking a reset button, open a new browser tab and navigate manually.',
  },
  {
    id: 'tip-punycode',
    title: 'Inspect Lookalike Homograph Punycode Characters',
    shortDesc: 'Foreign alphabet glyphs (Cyrillic, Greek) can visually mimic English letters.',
    fullDesc:
      'Internationalized Domain Names allow characters from other alphabets. A Cyrillic "а" (U+0430) looks identical to Latin "a" (U+0061), but resolves to "xn--...". Modern browsers show punycode for mixed scripts to alert you to homograph spoofing.',
    iconName: 'ShieldAlert',
    badge: 'Advanced Threat',
    realWorldExample: 'Example: "аpple.com" where "а" is Cyrillic converts to "xn--pple-43d.com".',
  },
];

export interface QuizScenario {
  id: number;
  question: string;
  urlCandidate: string;
  options: { text: string; isCorrect: boolean; explanation: string }[];
}

export const QUIZ_SCENARIOS: QuizScenario[] = [
  {
    id: 1,
    question: 'Which element of this URL indicates a potential security risk?',
    urlCandidate: 'https://security-login-paypal.com.account-update.xyz/auth',
    options: [
      { text: 'It uses HTTPS protocol', isCorrect: false, explanation: 'HTTPS is legitimate, though phishing sites can also obtain free certificates.' },
      { text: 'The root domain is "account-update.xyz", not "paypal.com"', isCorrect: true, explanation: 'Correct! The actual root domain is "account-update.xyz". "paypal" is just a trick prefix added to mislead you.' },
      { text: 'It has the path /auth', isCorrect: false, explanation: '/auth is a normal path on many web systems.' },
    ],
  },
  {
    id: 2,
    question: 'Why is this link suspicious on a banking alert message?',
    urlCandidate: 'http://192.168.4.12:8080/secure/bankofamerica/verify.html',
    options: [
      { text: 'It uses a raw IP address and non-standard port :8080 over unencrypted HTTP', isCorrect: true, explanation: 'Correct! Financial institutions never ask customers to log into raw IP addresses or non-standard ports.' },
      { text: 'It has the word "secure"', isCorrect: false, explanation: 'While "secure" is a common bait word, the primary critical vulnerability is the raw unencrypted IP and custom port.' },
      { text: 'It has an HTML extension', isCorrect: false, explanation: 'HTML extensions are standard web files, not inherently malicious.' },
    ],
  },
  {
    id: 3,
    question: 'What does the "@" symbol do in this candidate URL?',
    urlCandidate: 'https://chase.com@portal-update-auth.com/login',
    options: [
      { text: 'It routes you securely to Chase bank', isCorrect: false, explanation: 'No! The browser treats everything before the @ as user credentials, not the host.' },
      { text: 'It acts as an email address', isCorrect: false, explanation: 'In standard HTTP URLs, RFC 3986 treats userinfo before @ as authentication credentials.' },
      { text: 'It visually tricks you while sending you to "portal-update-auth.com"', isCorrect: true, explanation: 'Correct! In RFC 3986, the true destination is portal-update-auth.com. Chase is just decorative credentials.' },
    ],
  },
];
