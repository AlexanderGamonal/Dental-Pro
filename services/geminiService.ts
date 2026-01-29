
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getDentalAdvice = async (history: Message[], userInput: string) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `Eres un asistente virtual experto para "DentalPro", una clínica odontológica de vanguardia. 
        Tu objetivo es ser amable, profesional y servicial. 
        Responde preguntas sobre salud dental, explica procedimientos (limpiezas, ortodoncia, implantes, blanqueamiento) de forma sencilla, 
        y anima a los usuarios a agendar una cita. 
        No des diagnósticos médicos definitivos; siempre sugiere una evaluación profesional. 
        Habla siempre en español.`
      }
    });

    const response = await chat.sendMessage({ message: userInput });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Lo siento, estoy experimentando dificultades técnicas. ¿Podrías intentar contactarnos por teléfono?";
  }
};

export const analyzeSentiment = async (comment: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analiza brevemente si este comentario de un paciente es positivo, neutral o negativo y genera una respuesta corta y profesional en español de agradecimiento o preocupación según sea el caso. Comentario: "${comment}"`,
    });
    return response.text;
  } catch (error) {
    return "Gracias por compartir tu experiencia con nosotros.";
  }
};
