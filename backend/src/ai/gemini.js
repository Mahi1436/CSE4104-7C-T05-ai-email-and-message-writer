import { GoogleGenAI } from '@google/genai';
import { AIError, AI_ERROR, classifyError } from './errors.js';

// The only file that talks to Google Gemini. The API key is read from the environment, never from the code.
const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const DEFAULT_TIMEOUT_MS = 45000;
const MAX_ATTEMPTS = 3;

let client = null;

function getClient() {
  if (!process.env.GEMINI_API_KEY) throw new AIError(AI_ERROR.NOT_CONFIGURED);
  if (!client) client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  return client;
}

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new AIError(AI_ERROR.TIMEOUT)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Sends one request to Gemini. Temporary failures are retried with a short wait.
// Returns the raw text of the model answer.
export async function askGemini({ system, prompt, json = false, temperature = 0.7 }) {
  const ai = getClient();
  const config = {
    systemInstruction: system,
    temperature,
    maxOutputTokens: 2048,
  };
  if (json) config.responseMimeType = 'application/json';

  const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;
  const timeoutMs = Number(process.env.AI_TIMEOUT_MS) || DEFAULT_TIMEOUT_MS;

  let lastError;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      const response = await withTimeout(
        ai.models.generateContent({ model, contents: prompt, config }),
        timeoutMs,
      );
      const text = typeof response?.text === 'string' ? response.text : '';
      if (!text.trim()) throw new AIError(AI_ERROR.EMPTY);
      return text;
    } catch (error) {
      lastError = classifyError(error);
      console.error(`[AI] attempt ${attempt} failed (${lastError.code}):`, error?.message ?? error);
      if (!lastError.retryable || attempt === MAX_ATTEMPTS) break;
      await sleep(800 * 2 ** (attempt - 1));
    }
  }
  throw lastError;
}
