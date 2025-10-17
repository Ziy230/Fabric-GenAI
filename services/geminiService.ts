
import { GoogleGenAI, Type } from "@google/genai";
import type { FabricAnalysis, GeneratedPattern } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Utility to convert File to Base64
const fileToBase64 = (file: File): Promise<{mimeType: string, data: string}> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
        const result = reader.result as string;
        resolve({
            mimeType: file.type,
            data: result.split(',')[1]
        });
    }
    reader.onerror = error => reject(error);
  });
};

export const analyzeFabric = async (file: File): Promise<FabricAnalysis> => {
  try {
    const { mimeType, data: base64Data } = await fileToBase64(file);

    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        "fabricType": { "type": Type.STRING, "description": "e.g., 'Silk Crepe', 'Heavyweight Denim', 'Chiffon'" },
        "texture": { "type": Type.STRING, "description": "e.g., 'Smooth and flowing', 'Ribbed and structured', 'Sheer'" },
        "dominantColors": {
          "type": Type.ARRAY,
          "description": "2 to 3 main color hex codes from the image.",
          "items": { "type": Type.STRING }
        },
        "suitability": { "type": Type.STRING, "description": "A short note on what kind of patterns this fabric is best suited for." }
      },
      required: ["fabricType", "texture", "dominantColors", "suitability"]
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
          parts: [
              { text: "Analyze this fabric image. Provide the fabric type, texture, dominant color palette (in hex codes), and a short suitability note for fashion patterns." },
              {
                  inlineData: {
                      mimeType: mimeType,
                      data: base64Data
                  }
              }
          ]
      },
      config: {
        systemInstruction: "You are a professional textile and fashion consultant. Your task is to analyze the user-provided fabric image and provide a concise, high-quality analysis in the requested JSON format.",
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });
    
    const jsonText = response.text.trim();
    if (!jsonText) {
        throw new Error("AI analysis returned an empty response.");
    }
    
    return JSON.parse(jsonText) as FabricAnalysis;

  } catch (error) {
    console.error("Error in analyzeFabric:", error);
    throw new Error("Failed to analyze fabric with AI. Please try again.");
  }
};

export const generatePatterns = async (analysis: FabricAnalysis, category: string): Promise<GeneratedPattern[]> => {
    try {
        const { fabricType, texture, dominantColors } = analysis;
        const colorsText = dominantColors.join(', ');

        const imagePrompt = `A high-fashion, aesthetic, Pinterest-style full-body photo of a human model wearing a custom garment. The garment is a ${category} style, made from a premium ${fabricType} fabric with a ${texture} texture, in the primary colors ${colorsText}. The scene is a haute couture studio, cinematic lighting, ultra-detailed.`;

        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: imagePrompt,
            config: {
                numberOfImages: 3,
                outputMimeType: 'image/png',
                aspectRatio: '3:4',
            },
        });
        
        if (!response.generatedImages || response.generatedImages.length === 0) {
            throw new Error("Imagen failed to generate any images.");
        }

        return response.generatedImages.map((img, index) => {
            const base64ImageBytes: string = img.image.imageBytes;
            const imageUrl = `data:image/png;base64,${base64ImageBytes}`;
            return {
                id: `pattern-${index}-${Date.now()}`,
                imageUrl,
                title: `${category.charAt(0).toUpperCase() + category.slice(1)} Pattern ${index + 1}`,
                description: `Generated for ${fabricType} using colors: ${colorsText}.`,
            };
        });

    } catch (error) {
        console.error("Error in generatePatterns:", error);
        throw new Error("Failed to generate patterns with AI. Please try again.");
    }
};
