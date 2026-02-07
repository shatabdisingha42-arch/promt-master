
import { GoogleGenAI, Type } from "@google/genai";
import { PromptRequest, GeneratedPrompt } from "../types";
import { SYSTEM_INSTRUCTION } from "../constants";

export const generateMasterPrompt = async (request: PromptRequest): Promise<GeneratedPrompt> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Generate a master prompt for the following request:
    App Description: ${request.description}
    Tech Stack: ${request.techStack}
    Complexity: ${request.complexity}
    UI Style: ${request.uiStyle}
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-flash-lite-latest',
    contents: prompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          fullPrompt: { type: Type.STRING },
          metadata: {
            type: Type.OBJECT,
            properties: {
              suggestedModel: { type: Type.STRING },
              estimatedTokens: { type: Type.NUMBER },
              keyFeatures: { 
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ['suggestedModel', 'estimatedTokens', 'keyFeatures']
          }
        },
        required: ['title', 'fullPrompt', 'metadata']
      }
    },
  });

  const resultText = response.text || '';
  try {
    return JSON.parse(resultText) as GeneratedPrompt;
  } catch (error) {
    console.error("Failed to parse Gemini response", error);
    throw new Error("Failed to generate a valid prompt. Please try again.");
  }
};
