/**
 * gemini.js — Google Gemini API integration placeholder.
 *
 * This service exposes a classifyEmergency() function that uses Gemini to
 * classify emergency report text into categories and assign a confidence score.
 *
 * SETUP:
 * 1. Enable the Generative Language API in Google Cloud Console.
 * 2. Get an API key from https://aistudio.google.com/
 * 3. Set VITE_GEMINI_API_KEY in your .env file
 * 4. Install the SDK: npm install @google/generative-ai
 * 5. Uncomment the real implementation below.
 *
 * IMPORTANT: For production, call Gemini from a backend service, NOT the
 * frontend, to protect your API key. Use a Cloud Function or Cloud Run endpoint.
 */

// ─── REAL IMPLEMENTATION (uncomment when ready) ───────────────────────────────
//
// import { GoogleGenerativeAI } from '@google/generative-ai';
//
// const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
//
// /**
//  * Classifies an emergency description using Gemini 1.5 Flash.
//  * @param {string} text — Emergency description text
//  * @returns {{ category: string, confidence: number, note: string }}
//  */
// export const classifyEmergency = async (text) => {
//   const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
//   const prompt = `
//     You are an emergency dispatcher AI. Classify the following emergency report.
//     Return ONLY a JSON object with:
//     - "category": one of [fire, medical, flood, earthquake, accident, violence, other]
//     - "confidence": a number between 0 and 1
//     - "note": a one-sentence triage note for first responders
//
//     Report: "${text}"
//   `;
//   const result = await model.generateContent(prompt);
//   const raw = result.response.text().replace(/```json|```/g, '').trim();
//   return JSON.parse(raw);
// };
// ─────────────────────────────────────────────────────────────────────────────


// ─── MOCK STUB (active while Gemini API is not configured) ───────────────────

const MOCK_CATEGORIES = [
  { category: 'fire',       keywords: ['fire', 'flame', 'smoke', 'burn', 'blaze'] },
  { category: 'medical',    keywords: ['injury', 'hurt', 'blood', 'hospital', 'ambulance', 'collapsed'] },
  { category: 'flood',      keywords: ['flood', 'water', 'rain', 'overflow', 'drain'] },
  { category: 'earthquake', keywords: ['earthquake', 'quake', 'tremor', 'shake', 'collapse'] },
  { category: 'accident',   keywords: ['accident', 'crash', 'collision', 'vehicle', 'car', 'truck'] },
  { category: 'violence',   keywords: ['fight', 'attack', 'weapon', 'shooting', 'violence'] },
];

/**
 * Mock Gemini classification that does keyword-based matching locally.
 * Replace with the real implementation above in production.
 *
 * @param {string} text — Emergency description text
 * @returns {Promise<{ category: string, confidence: number, note: string }>}
 */
export const classifyEmergency = async (text) => {
  // Simulate API latency
  await new Promise((resolve) => setTimeout(resolve, 900));

  const lower = text.toLowerCase();
  let bestMatch = { category: 'other', score: 0 };

  for (const { category, keywords } of MOCK_CATEGORIES) {
    const score = keywords.filter((kw) => lower.includes(kw)).length;
    if (score > bestMatch.score) {
      bestMatch = { category, score };
    }
  }

  const confidence = bestMatch.score > 0
    ? Math.min(0.95, 0.65 + bestMatch.score * 0.1)
    : 0.42;

  const notes = {
    fire:       'Dispatch fire brigade and ensure nearby residents evacuate immediately.',
    medical:    'Priority response required. Pre-alert nearest trauma center.',
    flood:      'Monitor water levels and coordinate evacuation of low-lying zones.',
    earthquake: 'Deploy structural assessment teams. Check for gas leaks.',
    accident:   'Dispatch EMS and traffic management to the scene.',
    violence:   'Alert law enforcement. Establish perimeter and ensure civilian safety.',
    other:      'Incident logged. Assign nearest available unit for assessment.',
  };

  console.info(`[Gemini Stub] Classified as "${bestMatch.category}" (${(confidence * 100).toFixed(0)}% confidence)`);

  return {
    category: bestMatch.category,
    confidence,
    note: notes[bestMatch.category],
  };
};
