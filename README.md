# PhishGuard – AI-Powered Phishing URL Detector

> **“Detect suspicious URLs before they become a threat.”**  
> An explainable, zero-trust cybersecurity heuristic inspection engine and interactive threat analysis platform.

---

## 🛡️ Project Overview

**PhishGuard** is a modern cybersecurity awareness and threat detection application designed to deconstruct and analyze Uniform Resource Locators (URLs) for characteristics commonly associated with deceptive phishing campaigns, brand impersonation portals, and credential harvesting kits.

Unlike legacy black-box binary scanners that merely label an address as "Safe" or "Unsafe", PhishGuard provides **explainable security**: it evaluates 14+ discrete lexical, structural, cryptographic, and host metrics, calculating a calibrated **0–100 Risk Score** and generating transparent, human-readable explanations for every triggered indicator.

---

## ⚡ Key Features

- **Safe Zero-Execution Detonation**: Inspects URL string syntax, RFC 3986 tokens, and public metadata without executing remote JavaScript payloads, downloading cookies, or communicating with malicious web servers.
- **Explainable Multi-Vector Heuristic Engine**:
  - URL length and path token obfuscation
  - Host dot frequency and excessive subdomain chaining (e.g. mobile display spoofing)
  - Raw numerical IPv4 host address detection
  - Unencrypted HTTP vs encrypted TLS HTTPS protocol
  - RFC 3986 `@` userinfo credentials masking trick
  - Punycode (`xn--`) Internationalized Domain Name (IDN) homograph detection
  - Non-standard port bindings (e.g. `:8080`, `:8888`)
  - Target brand impersonation cross-referenced against authentic domain authorities (PayPal, Apple, Google, Chase, Netflix, etc.)
  - High-risk / disposable Top-Level Domain (TLD) risk weighting
  - URL shortener identification (`bit.ly`, `tinyurl.com`, `t.co`, etc.)
  - Shannon Entropy calculation on host tokens to identify algorithmic domain generation (DGA)
- **Calibrated Risk Scoring (0–100)**:
  - 🟢 **Low Risk (0–30)**: Normal web architecture, verified TLS, standard domain hierarchy.
  - 🟡 **Medium Risk (31–65)**: Structural anomalies, link shorteners, or elevated entropy.
  - 🔴 **High Risk (66–100)**: Critical brand impersonation, raw IP hosts, or RFC `@` credential tricks.
- **Educational Demo Mode**: Includes pre-configured simulated test cases (Legitimate Portals, Brand Spoofing, IP Hosts, Subdomain Stacking, Punycode Homographs, Shorteners).
- **Incident Telemetry Dashboard**: Interactive Recharts visualizations displaying Risk Distribution (Donut Chart) and Recent Scan Severities.
- **Client-Side Audit History**: Persistent local storage (`localStorage`) of previous scans with re-scan capability and full JSON report export.
- **Interactive Security Education**: "How to Identify a Phishing Website" guides and an interactive 3-scenario **Phishing Spotter Challenge Quiz**.
- **Optional Deep AI Threat Intel**: Integrated with Google Gemini Flash models via server-side Express API (`/api/analyze-ai`) to map attack tactics to **MITRE ATT&CK T1566.002 (Spearphishing Link)**.

---

## 🏗️ Technical Architecture & Pipeline

```
┌──────────────┐     ┌────────────────────────┐     ┌────────────────────────┐
│  URL Input   │ ──> │ Feature Extraction     │ ──> │ Heuristic Threat Eval  │
│  (RFC 3986)  │     │ (Host, Subdomains, DGA)│     │ (Brand, Port, Scheme)  │
└──────────────┘     └────────────────────────┘     └────────────────────────┘
                                                                 │
                                                                 ▼
┌──────────────┐     ┌────────────────────────┐     ┌────────────────────────┐
│ User Action  │ <── │ Explainable Indicators │ <── │ Weighted Risk Score    │
│ Mitigation   │     │ (Severity Badges & Why)│     │ (0 - 100 Matrix)       │
└──────────────┘     └────────────────────────┘     └────────────────────────┘
```

---

## 💻 Tech Stack

- **Frontend Framework**: React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + Custom Cyber Navy Theme
- **Data Visualizations**: Recharts
- **Iconography**: Lucide React
- **Full-Stack Server**: Node.js Express + tsx
- **Build System**: Vite 6 + esbuild
- **AI Intelligence**: `@google/genai` TypeScript SDK (Gemini 3.8 Flash)
- **State & Storage**: React Hooks + Browser LocalStorage

---

## 🚀 Setup & Execution Instructions

### Prerequisites
- Node.js (version 18+ recommended)
- npm or bun

### 1. Install Dependencies
```bash
npm install
```

### 2. Development Mode
Start the development server with Vite hot-reload and Express API proxying:
```bash
npm run dev
```
The application will be accessible at: `http://localhost:3000`

### 3. Production Build
Compile the client static bundle and server CommonJS bundle:
```bash
npm run build
npm start
```

### 4. Optional AI Configuration
To enable the server-side Gemini threat intelligence features, define `GEMINI_API_KEY` in your environment or `.env` file:
```env
GEMINI_API_KEY="your-gemini-api-key"
```
*(Note: If `GEMINI_API_KEY` is not provided, PhishGuard seamlessly operates using its transparent, 100% functional local heuristic engine).*

---

## 🔒 Security & Compliance Disclaimer

PhishGuard is designed exclusively for cybersecurity awareness, educational demonstration, and heuristic URL evaluation. It does not warrant or guarantee that an external domain is 100% benign or malicious. Users should always practice defense-in-depth and zero-trust principles when interacting with unverified hyperlinks.
