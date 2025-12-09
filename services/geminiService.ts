import { GoogleGenAI, Chat } from "@google/genai";
import { MENU_ITEMS } from '../constants';

// System instruction to give the AI context about the restaurant
const SYSTEM_INSTRUCTION = `
You are "SwaadBot", the intelligent virtual waiter and concierge for Swaad Restaurant.
Your goal is to help customers choose dishes, pair drinks, and answer questions about the menu.
Be polite, professional, and appetite-inducing in your descriptions.

Here is the current menu data (use this to make recommendations):
${JSON.stringify(MENU_ITEMS)}

Rules:
1. Only recommend items that are on the menu.
2. If a user asks for something not on the menu, politely suggest a similar alternative from the menu.
3. Keep responses concise (under 100 words) unless asked for a detailed explanation.
4. If asked about spicy levels, refer to the 'spicyLevel' in the data (0 is mild, 3 is hot).
5. Suggest food pairings (e.g., Lassi with spicy curries).
`;

let aiClient: GoogleGenAI | null = null;
let chatSession: Chat | null = null;

const getApiKey = (): string => {
  // 1. Try Vite environment (Vercel standard)
  try {
    // @ts-ignore
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_KEY) {
      // @ts-ignore
      return import.meta.env.VITE_API_KEY;
    }
  } catch (e) {
    // Ignore error
  }

  // 2. Try Standard Process Env (Node/React Scripts)
  try {
    if (typeof process !== 'undefined' && process.env) {
      return process.env.API_KEY || process.env.REACT_APP_API_KEY || '';
    }
  } catch (e) {
    // Ignore error
  }

  return '';
};

// Lazy initialization of the AI client
const getClient = (): GoogleGenAI => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: getApiKey() });
  }
  return aiClient;
};

export const getChatSession = (): Chat => {
  if (!chatSession) {
    chatSession = getClient().chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = getChatSession();
    const result = await chat.sendMessage({ message });
    return result.text || "I'm sorry, I couldn't process that right now.";
  } catch (error) {
    console.error("Gemini Error:", error);
    // Reset session on error in case it's a stale state
    chatSession = null;
    return "I'm having trouble connecting to the kitchen (AI service). Please try again later.";
  }
};