import { GoogleGenAI, Type } from "@google/genai";
const GEMINI_API = process.env.GEMINI_API;

const ai = new GoogleGenAI({ apiKey: GEMINI_API as string });

interface RecyclingData {
  category: string;
  isRecyclable: boolean;
  recyclingTip: string;
}

async function tipsGenerate(objectName: string): Promise<RecyclingData> {
  const recyclingSchema = {
    type: Type.OBJECT,
    properties: {
      category: { type: Type.STRING },
      isRecyclable: { type: Type.BOOLEAN },
      recyclingTip: { type: Type.STRING },
    },
    propertyOrdering: ["category", "isRecyclable", "recyclingTip"],
    required: ["category", "isRecyclable", "recyclingTip"],
  };

  const prompt = `
You are a recycling assistant. 
The user will give you an object name: "${objectName}".

1. Give a short category for it (like Plastic, Metal, Paper, Glass, etc.).
2. Tell if it is recyclable or not (true or false).
3. Give ONE simple recycling or reuse tip that a normal person can do at home, 
   in daily life, or in their local area — not something related to factories or industrial recycling. 
   Keep the tip short and practical (under 20 words).
Return data in JSON format.
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: recyclingSchema,
      temperature: 0.3,
    },
  });

  try {
    const parsedData: RecyclingData = JSON.parse(response.text as string);
    return parsedData;
  } catch (e) {
    console.error("Error while parsing the response:", e);
    return {
      category: "Error",
      isRecyclable: false,
      recyclingTip: "Could not process information",
    };
  }
}

export default tipsGenerate;
