
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generatePetRecipe = async (petType: string, ingredients: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Gere uma receita saudável para um ${petType} usando preferencialmente: ${ingredients}. 
    A receita deve ser segura para animais. 
    Retorne apenas o JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
          instructions: { type: Type.ARRAY, items: { type: Type.STRING } },
          benefit: { type: Type.STRING },
          warning: { type: Type.STRING, description: 'Aviso de segurança nutricional' }
        },
        required: ["name", "ingredients", "instructions", "benefit"]
      },
      systemInstruction: "Você é um especialista em nutrição animal (veterinário nutrólogo). Suas receitas devem ser seguras, sem temperos tóxicos como alho ou cebola, e focadas em ingredientes naturais."
    }
  });

  return JSON.parse(response.text);
};

export const getPetNutritionTip = async (query: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Responda de forma curta e profissional sobre nutrição de pets: ${query}`,
    config: {
      systemInstruction: "Você é um assistente de nutrição pet. Responda em português brasileiro, seja gentil e foque na saúde e bem-estar animal."
    }
  });
  return response.text;
};
