import { GoogleGenAI } from "@google/genai";

// Initialize the Google GenAI client directly with the environment variable as per strict guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateInteriorDesign = async (
  base64Image: string,
  mimeType: string,
  userPrompt: string
): Promise<string> => {
  // Ensure base64 string doesn't have the data URL prefix for the payload data
  const base64Data = base64Image.split(',')[1] || base64Image;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: `Actúa como un experto diseñador de interiores. Tienes la tarea de rediseñar la habitación de la imagen proporcionada.
            
            Instrucciones del usuario: "${userPrompt}"
            
            Reglas:
            1. Mantén la estructura arquitectónica básica (paredes, ventanas, puertas) a menos que se pida explícitamente cambiarla.
            2. Mejora la iluminación, texturas y realismo.
            3. Si la imagen está vacía, amuéblala según el estilo solicitado.
            4. Si ya tiene muebles, reemplázalos o modifícalos según la instrucción.
            
            Devuelve SOLAMENTE una imagen de alta calidad con el nuevo diseño.`
          },
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          }
        ]
      }
    });

    // Extract the image from the response
    let generatedImageBase64 = '';

    // The Gemini 2.5 Flash Image model might return text or image parts. We scan for inlineData.
    if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          generatedImageBase64 = `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
          break;
        }
      }
    }

    if (!generatedImageBase64) {
       // Fallback checking if it returned text describing why it failed (safety filters, etc)
       const textPart = response.candidates?.[0]?.content?.parts?.find(p => p.text);
       if(textPart) {
         throw new Error(`El modelo devolvió texto en lugar de imagen: ${textPart.text}`);
       }
       throw new Error("No se generó ninguna imagen. Intenta con un prompt diferente.");
    }

    return generatedImageBase64;

  } catch (error) {
    console.error("Error generating design:", error);
    throw error;
  }
};