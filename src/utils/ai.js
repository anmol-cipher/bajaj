const axios = require('axios');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

async function askAI(question) {
  if (!GEMINI_API_KEY) throw new Error('Missing GEMINI_API_KEY');

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

  const body = {
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: `Answer in ONE word only. No explanation.\nQuestion: ${question}`,
          },
        ],
      },
    ],
    generationConfig: {
      temperature: 0,
      maxOutputTokens: 8,
    },
    safetySettings: [
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
    ],
  };

  const resp = await axios.post(url, body, {
    headers: { 'Content-Type': 'application/json' },
    timeout: 15000,
  });

  const candidates = resp.data?.candidates;

  if (!candidates || candidates.length === 0) {
    return '';
  }

  const parts = candidates[0]?.content?.parts;

  if (!parts || parts.length === 0) {
    return '';
  }

  return (parts[0].text || '').trim();
}

module.exports = { askAI };
