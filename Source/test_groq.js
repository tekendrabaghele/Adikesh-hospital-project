require('dotenv').config({ path: '.env.local' });
require('dotenv').config({ path: '.env' });

const Groq = require('groq-sdk');

const apiKey = process.env.GROQ_API_KEY;
if (!apiKey) {
  console.error("Missing GROQ_API_KEY in .env");
  process.exit(1);
}

const groq = new Groq({ apiKey });

async function test() {
  const data = {
    designation: "cardic splst",
    qualifications: "mbbs ms ent",
    about_bio: "i am very good doctur. i treat ptients wel.",
  };

  try {
    console.log("Sending prompt to Groq (Llama 3)...");
    const response = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are an expert medical data formatter. You receive a JSON object of a doctor's profile. Your job is to smartly expand medical shorthand (e.g. 'cardic splst' -> 'Cardiology Specialist', 'mbbs ms ent' -> 'MBBS MS (ENT)') and correct all spelling, grammar, and capitalization. Do not change the JSON keys. Return ONLY a valid JSON object without any markdown formatting, quotes, or conversational filler."
        },
        {
          role: "user",
          content: JSON.stringify(data)
        }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.1,
      response_format: { type: "json_object" }
    });
    
    console.log("Raw Response:");
    console.log(response.choices[0]?.message?.content);
  } catch (err) {
    console.error('Error:', err.message);
  }
}

test();
