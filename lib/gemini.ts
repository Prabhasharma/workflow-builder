// Google Gemini API integration
import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';

let genAI: GoogleGenerativeAI | null = null;

if (API_KEY) {
  genAI = new GoogleGenerativeAI(API_KEY);
}

export interface GeminiRequest {
  prompt: string;
  model?: string;
  temperature?: number;
}

export async function generateText(request: GeminiRequest) {
  if (!genAI) {
    throw new Error('Gemini API key not configured');
  }

  const model = genAI.getGenerativeModel({ 
    model: request.model || 'gemini-pro' 
  });

  const result = await model.generateContent(request.prompt);
  const response = await result.response;
  const text = response.text();

  return {
    success: true,
    text,
  };
}

export async function generateTextWithImage(
  prompt: string,
  imageData: string
) {
  if (!genAI) {
    throw new Error('Gemini API key not configured');
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-pro-vision' });

  const result = await model.generateContent([prompt, imageData]);
  const response = await result.response;
  const text = response.text();

  return {
    success: true,
    text,
  };
}
