
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateRomanticPoem = async (name: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a short, beautiful, and deeply romantic poem for a girl. Use the name if appropriate, but keep it timeless. Focus on love, beauty, and shared futures. Keep it under 6 lines.`,
      config: {
        temperature: 0.9,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            poem: { type: Type.STRING }
          },
          required: ["poem"]
        }
      }
    });

    const data = JSON.parse(response.text);
    return data.poem || "My love for you grows stronger with every passing day...";
  } catch (error) {
    console.error("Error generating poem:", error);
    return "Your eyes are like the stars above,\nI'm captured by your perfect love.\nEvery second spent with you,\nIs a dream that's finally come true.";
  }
};
