import { GoogleGenAI, Type } from "@google/genai";
import { Slide } from "../types";
import { getApiKey } from "./apiKey";

const createClient = (): GoogleGenAI => {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("Add a Gemini API key before generating a presentation.");
  }
  return new GoogleGenAI({ apiKey });
};

export const generatePresentationContent = async (topic: string): Promise<Slide[]> => {
  try {
    const ai = createClient();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Create a professional presentation about: ${topic}. 
      Generate 5 to 7 slides. 
      For each slide, provide a catchy title, 3-5 concise bullet points, comprehensive speaker notes, and a single keyword describing the visual theme of that slide (for image search).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              content: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              speakerNotes: { type: Type.STRING },
              imageKeyword: { type: Type.STRING }
            },
            required: ["title", "content", "speakerNotes", "imageKeyword"],
            propertyOrdering: ["title", "content", "speakerNotes", "imageKeyword"]
          }
        }
      }
    });

    if (response.text) {
      const rawSlides = JSON.parse(response.text);
      // Add unique IDs to slides for React keys
      return rawSlides.map((slide: any, index: number) => ({
        ...slide,
        id: `slide-${index}-${Date.now()}`
      }));
    } else {
      throw new Error("No content generated from Gemini.");
    }

  } catch (error) {
    console.error("Error generating presentation:", error);
    throw error;
  }
};
