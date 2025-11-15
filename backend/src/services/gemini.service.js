import { GoogleGenerativeAI } from '@google/generative-ai';
import { config } from '../config/env.js';

// Initialize the AI model
const genAI = new GoogleGenerativeAI(config.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

const getLanguageName = (code) => {
  if (code === 'en') return 'English';
  if (code === 'sw') return 'plain Swahili';
  return 'English';
};

const generateSimplifiedText = async (officialText, languageCode) => {
  const languageName = getLanguageName(languageCode);

  // This is our "Magic Prompt"
  const prompt = `
    You are a helpful assistant for Kenyan citizens. You translate complex official government text into simple, easy-to-understand instructions.

    TASK: Rewrite the following text into a simple, step-by-step list in ${languageName}.
    Use clear, simple words as if you are explaining it to a Standard 6 student.
    Do NOT add any extra greeting or sign-off, just provide the simplified text.

    OFFICIAL TEXT:
    """
    ${officialText}
    """

    YOUR SIMPLIFIED ${languageName.toUpperCase()} RESPONSE:
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    return text.trim();
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error('Failed to generate AI response');
  }
};

export const geminiService = {
  generateSimplifiedText,
};