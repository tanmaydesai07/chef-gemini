import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

// Initialize the API client
// Note: In a real production app, ensure the key is restricted or proxied.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeFridge = async (base64Image: string, userIntent?: string): Promise<AnalysisResult> => {
  // Remove the data URL prefix to get raw base64
  const cleanBase64 = base64Image.replace(/^data:image\/(png|jpg|jpeg|webp);base64,/, "");

  const prompt = userIntent 
    ? `User wants: "${userIntent}". List fridge ingredients. Check if possible. List missing items. Suggest 2 alternatives.`
    : `List fridge ingredients. Suggest 3 recipes. List minor missing items.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: cleanBase64 } },
          { text: prompt }
        ]
      },
      config: {
        systemInstruction: "Chef Gemini. Concise. Accurate ingredients. Prioritize Indian cuisine.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            ingredients: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  confidence: { type: Type.STRING, enum: ["high", "medium", "low"] }
                }
              }
            },
            recipes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  name: { type: Type.STRING },
                  description: { type: Type.STRING },
                  missingIngredients: { 
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  matchPercentage: { type: Type.INTEGER },
                  isUserIntent: { type: Type.BOOLEAN }
                }
              }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AnalysisResult;
    }
    throw new Error("No response");

  } catch (error) {
    console.error("Gemini Failed:", error);
    return {
      ingredients: [{ name: "Tomatoes", confidence: "high" }],
      recipes: [{
        id: "1",
        name: userIntent || "Simple Recipe",
        description: "Quick dish",
        missingIngredients: [],
        matchPercentage: 80,
        isUserIntent: !!userIntent
      }]
    };
  }
};