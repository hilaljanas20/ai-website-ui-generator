import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedWebsite } from "../types";

// The platform automatically injects this key for the frontend
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateWebsiteUI(prompt: string): Promise<GeneratedWebsite> {
  const model = "gemini-3.1-pro-preview";
  
  const systemInstruction = `You are an expert web designer and React developer. 
  Generate a complete website UI structure based on the user's idea.
  The output must be a JSON object following the specified schema.
  
  For each section, provide:
  1. A descriptive title.
  2. Content specific to the business/idea.
  3. A clean, modern React component code using Tailwind CSS.
  
  The sections should include: navbar, hero, about, services, contact, and footer.
  Use 'lucide-react' for icons.
  Ensure the code is responsive and follows modern startup design principles.
  Do not include imports in the section code, assume standard React and lucide-react icons are available.
  The code should be a functional component body or a full component if needed, but keep it concise.
  IMPORTANT: Ensure the code is valid JSX that can be rendered. Use standard Tailwind classes.
  Focus on high-quality, professional startup aesthetics.`;

  const response = await ai.models.generateContent({
    model,
    contents: `Generate a website for: ${prompt}`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING },
          theme: {
            type: Type.OBJECT,
            properties: {
              primaryColor: { type: Type.STRING },
              fontFamily: { type: Type.STRING }
            },
            required: ["primaryColor", "fontFamily"]
          },
          sections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                type: { type: Type.STRING },
                title: { type: Type.STRING },
                content: { type: Type.OBJECT },
                code: { type: Type.STRING }
              },
              required: ["id", "type", "title", "code"]
            }
          }
        },
        required: ["name", "description", "theme", "sections"]
      }
    }
  });

  if (!response.text) {
    throw new Error("No response received from AI");
  }

  return JSON.parse(response.text);
}
