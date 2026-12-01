import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini AI client
let geminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!geminiClient && process.env.GEMINI_API_KEY) {
    geminiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return geminiClient;
}

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: Date.now(),
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
  });
});

// Deep AI Threat Intelligence API
app.post('/api/analyze-ai', async (req, res) => {
  try {
    const { url, heuristicResult } = req.body;
    if (!url) {
      return res.status(400).json({ error: 'URL parameter is required' });
    }

    const ai = getGeminiClient();

    // If no GEMINI_API_KEY is configured on the server, return intelligent heuristic-grounded fallback response
    if (!ai) {
      return res.json({
        aiAnalysis: {
          assessment: `Heuristic assessment indicates ${heuristicResult?.riskLevel || 'evaluated'} risk profile with ${heuristicResult?.indicators?.length || 0} flagged signals. To enable live Gemini cyber threat intel synthesis, configure GEMINI_API_KEY in the environment secrets.`,
          targetedBrand: heuristicResult?.indicators?.find((i: any) => i.name.toLowerCase().includes('brand'))?.name || 'Generic / Unspecified',
          socialEngineeringTactics: [
            'Visual domain deception',
            'Credential urgency trigger',
            'Mobile screen truncation masking',
          ],
          mitreAttackTechnique: 'T1566.002 - Spearphishing Link',
          safeguards: [
            'Do not navigate to unverified links',
            'Verify organization using known official bookmark',
            'Enable multi-factor hardware keys (FIDO2/WebAuthn)',
          ],
          heuristicAgreement: 'concurs',
        },
      });
    }

    const prompt = `You are an expert cybersecurity threat intelligence analyst. Analyze the following URL and heuristic scanning results for phishing, deceptive brand mimicry, or credential harvesting risks:

Target URL: "${url}"
Heuristic Score: ${heuristicResult?.score ?? 'N/A'}/100
Risk Level: ${heuristicResult?.riskLevel ?? 'N/A'}
Flagged Indicators: ${JSON.stringify(heuristicResult?.indicators?.map((i: any) => i.name) || [])}
URL Components: ${JSON.stringify(heuristicResult?.components || {})}

Provide a concise, professional threat intelligence breakdown in valid JSON with these exact keys:
{
  "assessment": "2-3 sentences explaining the likely attack scenario, deceptive mechanisms, and risks.",
  "targetedBrand": "Name of the impersonated brand (or null if generic)",
  "socialEngineeringTactics": ["List", "of", "tactics", "e.g. Urgency, Visual Spoofing, Authority"],
  "mitreAttackTechnique": "Applicable MITRE ATT&CK technique (e.g. T1566.002 Spearphishing Link)",
  "safeguards": ["Key user safeguard 1", "Key user safeguard 2"],
  "heuristicAgreement": "concurs"
}
Respond ONLY with the JSON object. Do not include markdown code fences or backticks.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
    });

    const responseText = response.text || '';
    let parsedJson = null;

    try {
      // Clean up potential markdown formatting if returned
      const cleanJson = responseText.replace(/```json/gi, '').replace(/```/g, '').trim();
      parsedJson = JSON.parse(cleanJson);
    } catch {
      parsedJson = {
        assessment: responseText.trim(),
        targetedBrand: 'Suspected Spoof Entity',
        socialEngineeringTactics: ['Credential Trapping', 'Brand Mimicry'],
        mitreAttackTechnique: 'T1566.002 - Spearphishing Link',
        safeguards: ['Avoid credential input', 'Confirm official domain via search'],
        heuristicAgreement: 'concurs',
      };
    }

    return res.json({ aiAnalysis: parsedJson });
  } catch (err: any) {
    console.error('AI analysis error:', err);
    return res.status(500).json({
      error: 'Failed to process AI threat intelligence',
      details: err?.message,
    });
  }
});

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PhishGuard server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
