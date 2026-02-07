
import { GoogleGenAI, Type } from "@google/genai";
import { LessonContext, FullLessonPlan } from "./types";

const getAi = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateLessonPlan = async (context: LessonContext): Promise<FullLessonPlan> => {
  const ai = getAi();
  
  const prompt = `Actúa como un experto en diseño instruccional pedagógico. Genera un plan de clase detallado para:
    Nivel: ${context.gradeLevel}
    Asignatura: ${context.subject}
    Tema: ${context.topic}
    Duración: ${context.duration}
    Conocimientos previos: ${context.previousKnowledge}

    El plan debe incluir:
    1. Un modelo ABCD (Audiencia, Conducta, Condición, Grado).
    2. Un objetivo general y al menos 3 específicos.
    3. Una secuencia de actividades (Inicio, Desarrollo, Cierre).
    4. Una rúbrica de evaluación con al menos 3 criterios.

    Responde estrictamente en formato JSON.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          abcd: {
            type: Type.OBJECT,
            properties: {
              audience: { type: Type.STRING },
              behavior: { type: Type.STRING },
              condition: { type: Type.STRING },
              degree: { type: Type.STRING }
            },
            required: ["audience", "behavior", "condition", "degree"]
          },
          objectives: {
            type: Type.OBJECT,
            properties: {
              general: { type: Type.STRING },
              specifics: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["general", "specifics"]
          },
          activities: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                materials: { type: Type.ARRAY, items: { type: Type.STRING } },
                timing: { type: Type.STRING }
              },
              required: ["title", "description", "materials", "timing"]
            }
          },
          rubric: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                aspect: { type: Type.STRING },
                excellent: { type: Type.STRING },
                good: { type: Type.STRING },
                needsImprovement: { type: Type.STRING }
              },
              required: ["aspect", "excellent", "good", "needsImprovement"]
            }
          }
        },
        required: ["abcd", "objectives", "activities", "rubric"]
      }
    }
  });

  if (!response.text) throw new Error("No response from AI");
  return JSON.parse(response.text.trim());
};
