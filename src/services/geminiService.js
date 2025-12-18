import { GoogleGenAI } from "@google/genai";
import { GEMINI_CONFIG } from '../utils/constants';

export class GeminiService {
    constructor() {
        this.apiKey = GEMINI_CONFIG.API_KEY;
        if (this.apiKey) {
            this.genAI = new GoogleGenAI({ apiKey: this.apiKey });
        }
    }

    createLocationAwarePrompt(userInput, location) {
        return `You are a helpful assistant providing location-specific information for ${location}. 

User Question: ${userInput}

Please provide a detailed, accurate answer specifically tailored to ${location}. Include local context, regional specifics, and relevant information for this location.`;
    }

    async sendMessage(userInput, location) {
        if (!this.apiKey) {
            throw new Error('Gemini API key is not configured. Please add VITE_GEMINI_API_KEY to your .env file');
        }

        const prompt = this.createLocationAwarePrompt(userInput, location);

        try {
            const response = await this.genAI.models.generateContent({
                model: GEMINI_CONFIG.MODEL,
                contents: prompt,
            });

            const text = response.text;

            if (!text) {
                throw new Error('Invalid response from Gemini API');
            }

            return text;
        } catch (error) {
            throw new Error(`Gemini API Error: ${error.message || error}`);
        }
    }
}