import Groq from "groq-sdk";

const apiKey = process.env.GROQ_API_KEY;
const groq = apiKey ? new Groq({ apiKey }) : null;

export async function processProfileData(data: Record<string, any>): Promise<Record<string, any>> {
  if (!groq) return data;
  
  // Filter out empty or non-string values to save tokens
  const textData: Record<string, string> = {};
  for (const [key, val] of Object.entries(data)) {
    if (typeof val === 'string' && val.trim().length > 0) {
      textData[key] = val;
    }
  }

  if (Object.keys(textData).length === 0) return data;

  try {
    const response = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are an expert medical data formatter. You receive a JSON object of a doctor's profile. Your job is to smartly expand medical shorthand (e.g. 'cardic splst' -> 'Cardiology Specialist', 'mbbs ms ent' -> 'MBBS MS (ENT)') and correct all spelling, grammar, and capitalization. Do not change the JSON keys. Return ONLY a valid JSON object without any markdown formatting, quotes, or conversational filler."
        },
        {
          role: "user",
          content: JSON.stringify(textData)
        }
      ],
      model: "llama-3.3-70b-versatile", // Fast and highly intelligent
      temperature: 0.1,
      response_format: { type: "json_object" }
    });
    
    const rawJson = response.choices[0]?.message?.content || '{}';
    const parsed = JSON.parse(rawJson);
    
    // Merge corrected fields back into original data
    return { ...data, ...parsed };
  } catch (error) {
    console.error('Groq AI Formatting failed, falling back to original data:', error);
    return data;
  }
}
