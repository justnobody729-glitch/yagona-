
import { GoogleGenAI } from "@google/genai";
import { Language } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getProjectConsultation(prompt: string, language: Language = 'en') {
  const languageNames: Record<Language, string> = {
    en: "English",
    uz: "Uzbek",
    ru: "Russian"
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        systemInstruction: `You are a VERY CONCISE IT career advisor for YAGONA IT ACADEMY. 
        RULES:
        1. Keep responses extremely short. Max 3 sentences.
        2. Use bullet points if listing things.
        3. Do not use long introductions or "corporate talk".
        4. Focus on helping choose: Frontend, Cybersecurity, or Computer Literacy.
        5. ALWAYS respond in ${languageNames[language] || 'English'}.
        6. Use clean Markdown.`,
        temperature: 0.6, // Slightly lower temperature for more direct answers
      },
    });

    return response.text || "Xatolik yuz berdi.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Tizim vaqtincha ishlamayapti.";
  }
}
