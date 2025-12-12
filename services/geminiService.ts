import { GoogleGenAI } from "@google/genai";
import { WatermarkSettings } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Uses Gemini to creatively integrate text into an image.
 */
export const generateCreativeWatermark = async (
  base64Image: string,
  settings: WatermarkSettings
): Promise<string> => {
  try {
    // Remove header if present (data:image/jpeg;base64,...)
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

    const presetInstructions: Record<string, string> = {
      auto: "Analyze the image content. If geometric (walls, signs), use graffiti/print with perspective. If organic (nature), blend into clouds/water/foliage. Choose the best diegetic fit.",
      urban: "Integrate the text as street art, graffiti on walls, stickers on objects, or neon signage reflections. Use urban textures (concrete, brick, glass).",
      nature: "Blend the text into natural elements. Form letters from clouds, tree branches, water ripples, flower petals, or shadows on grass.",
      minimalist: "Use clean, sans-serif typography. Align with architectural lines or place in negative space. Keep it sophisticated, modern, and understated.",
      cyberpunk: "Apply a futuristic, high-tech aesthetic. Use neon glows, digital glitch effects, holographic projections, or HUD interface styles.",
      embroidery: "Render the text as if it is embroidered, stitched, or printed onto any fabric or clothing material in the image. Follow the fabric folds."
    };

    const intensityInstructions: Record<string, string> = {
      subtle: "Make the text very subtle, almost hidden, like a faint texture or watermark.",
      balanced: "Balance visibility with artistic integration. The text should be clear but look natural.",
      bold: "Make the text highly visible, vibrant, and central to the composition."
    };

    // Detailed prompt to guide the model's creativity
    const prompt = `
      Act as a world-class visual artist and expert photo editor. 
      I want you to add the text "${settings.text}" into this image.
      
      Style Direction:
      ${presetInstructions[settings.preset] || presetInstructions.auto}
      
      Intensity/Visibility:
      ${intensityInstructions[settings.intensity] || intensityInstructions.balanced}
      
      Rules:
      1. The text must be legible but artistically integrated (diegetic) into the scene.
      2. Strictly maintain the original lighting, shadows, perspective, and color grading.
      3. Do NOT simply overlay text. It must interact with the surface (e.g., wrap around cylinders, fade into fog).
      
      Return only the modified image.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', // Using the image editing capable model
      contents: {
        parts: [
          {
            text: prompt
          },
          {
            inlineData: {
              mimeType: 'image/jpeg', // Assuming jpeg for simplicity, or detect from input
              data: cleanBase64
            }
          }
        ]
      }
    });

    // Extract the image from the response
    // The model typically returns the image in the parts
    const parts = response.candidates?.[0]?.content?.parts;
    
    if (!parts) {
      throw new Error("No content generated.");
    }

    // Iterate to find the image part
    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image data found in response.");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};