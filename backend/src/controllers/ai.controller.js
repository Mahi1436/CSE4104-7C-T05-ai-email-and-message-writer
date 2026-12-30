import AIRequestLog from '../models/AIRequestLog.js';
import Profile from '../models/Profile.js';
import { askGemini } from '../ai/gemini.js';
import { AIError, AI_ERROR, classifyError } from '../ai/errors.js';
import { validateGenerate, validateRefine, validateReply, validateProofread } from '../ai/validators.js';
import { parseGenerate, parseRefine, parseReplies, parseProofread } from '../ai/outputParser.js';
import { buildGeneratePrompt, buildRefinePrompt, buildReplyPrompt, buildProofreadPrompt } from '../ai/prompts.js';

// Usage logs count requests for the admin panel. They never break the main request if the write fails.
const logUsage = (userId, feature, status) => {
  AIRequestLog.create({ user: userId, feature, status }).catch((error) => {
    console.error('[AI] could not write usage log:', error.message);
  });
};

// Output language comes from the user's profile ("English" or "Bangla"). Only used for new text.
const getOutputLanguage = async (userId) => {
  const profile = await Profile.findOne({ user: userId }).select('outputLanguage').lean();
  return profile?.outputLanguage || 'English';
};

// Shared flow for every AI endpoint: validate -> call AI -> parse -> log -> respond.
const runFeature = (feature, handler) => async (req, res) => {
  const userId = req.user.id;
  try {
    const data = await handler(req.body ?? {}, userId);
    logUsage(userId, feature, 'success');
    return res.status(200).json({ success: true, ...data });
  } catch (error) {
    const aiError = error instanceof AIError ? error : classifyError(error);
    if (aiError.code !== AI_ERROR.INVALID_INPUT) logUsage(userId, feature, 'failed');
    if (aiError.code === AI_ERROR.API_ERROR || aiError.code === AI_ERROR.INVALID) {
      console.error(`[AI] ${feature} error:`, error?.message ?? error);
    }
    return res.status(aiError.status).json({ success: false, code: aiError.code, message: aiError.message });
  }
};

// POST /api/ai/generate -> { subject, body }
export const generateMessage = runFeature('generate', async (body, userId) => {
  const input = validateGenerate(body);
  const outputLanguage = await getOutputLanguage(userId);
  const { system, prompt } = buildGeneratePrompt({ ...input, outputLanguage });
  const raw = await askGemini({ system, prompt, json: true, temperature: 0.7 });
  return parseGenerate(raw, input);
});

// POST /api/ai/refine -> { body }
export const refineMessage = runFeature('refine', async (body) => {
  const input = validateRefine(body);
  const { system, prompt } = buildRefinePrompt(input);
  const raw = await askGemini({ system, prompt, json: true, temperature: 0.4 });
  return { body: parseRefine(raw) };
});

// POST /api/ai/reply -> { replies: [{ label, text }] }
export const suggestReplies = runFeature('reply', async (body, userId) => {
  const input = validateReply(body);
  const outputLanguage = await getOutputLanguage(userId);
  const { system, prompt } = buildReplyPrompt({ ...input, outputLanguage });
  const raw = await askGemini({ system, prompt, json: true, temperature: 0.8 });
  return { replies: parseReplies(raw) };
});

// POST /api/ai/proofread -> { corrected, changes: [{ from, to, reason }] }
export const proofreadText = runFeature('proofread', async (body) => {
  const input = validateProofread(body);
  const { system, prompt } = buildProofreadPrompt(input);
  const raw = await askGemini({ system, prompt, json: true, temperature: 0.2 });
  return parseProofread(raw);
});
