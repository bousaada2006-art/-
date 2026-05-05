import { GoogleGenAI, Type } from "@google/genai";
import { Phone } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function suggestSpecs(phoneName: string): Promise<Partial<Phone>> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest technical specifications for a mobile phone named "${phoneName}". Provide realistic values based on current technology or known specs if it exists.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            brand: { type: Type.STRING, description: "e.g., Samsung, Apple, Google" },
            ram: { type: Type.STRING, description: "e.g., 12GB LPDDR5X" },
            storage: { type: Type.STRING, description: "e.g., 256GB UFS 4.0" },
            battery: { type: Type.STRING, description: "e.g., 5000mAh" },
            cpu: { type: Type.STRING, description: "e.g., Snapdragon 8 Gen 3" },
            screen: { type: Type.STRING, description: "e.g., 6.7\" LTPO AMOLED" },
            description: { type: Type.STRING, description: "A brief marketing description" },
          },
          required: ["brand", "ram", "storage", "battery", "cpu", "screen"],
        },
      },
    });

    const result = JSON.parse(response.text);
    return result as Partial<Phone>;
  } catch (error) {
    console.error("Error suggesting specs:", error);
    return {};
  }
}

export async function generateInitialData(): Promise<Phone[]> {
  try {
     const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate a list of 5 popular modern smartphones with their full technical specifications (RAM, storage, battery, CPU, screen).",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              brand: { type: Type.STRING },
              ram: { type: Type.STRING },
              storage: { type: Type.STRING },
              battery: { type: Type.STRING },
              cpu: { type: Type.STRING },
              screen: { type: Type.STRING },
              description: { type: Type.STRING },
            },
            required: ["id", "name", "brand", "ram", "storage", "battery", "cpu", "screen"],
          },
        },
      },
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error generating initial data:", error);
    return [
      {
        id: '1',
        name: 'Pixel 8 Pro',
        brand: 'Google',
        ram: '12GB',
        storage: '128GB',
        battery: '5050mAh',
        cpu: 'Google Tensor G3',
        screen: '6.7" LTPO OLED',
        description: 'The helpful phone from Google.'
      }
    ];
  }
}
