const fs = require('fs');
const env = fs.readFileSync('Source/.env.local', 'utf8');
const key = env.match(/GEMINI_API_KEY="([^"]+)"/)[1];

const { GoogleGenAI } = require('Source/node_modules/@google/genai');
const ai = new GoogleGenAI({ apiKey: key });

async function test() {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Correct spelling: helo doctor i have a hedache",
    });
    console.log('Response:', response.text);
  } catch (err) {
    console.error('Error:', err.message);
  }
}
test();
