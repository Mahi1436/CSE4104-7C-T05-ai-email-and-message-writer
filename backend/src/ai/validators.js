import { AIError, AI_ERROR } from './errors.js';

// Limits and allowed values. They match the frontend options (utils/options.js) and the Draft model.
export const MAX_INPUT_LENGTH = 1000;
export const MAX_TEXT_LENGTH = 5000;

export const MESSAGE_TYPES = ['email', 'message'];
export const PURPOSES = ['Application', 'Request', 'Follow-up', 'Complaint', 'Apology', 'Thank you', 'Job application'];
export const TONES = ['Formal', 'Professional', 'Friendly', 'Persuasive'];
export const LENGTHS = ['Short', 'Medium', 'Detailed'];
export const REFINE_ACTIONS = ['shorter', 'formal', 'friendlier', 'grammar'];
export const REPLY_TONES = ['Professional', 'Formal', 'Friendly'];
export const PROOF_LEVELS = ['fix', 'improve', 'rewrite'];

const fail = (message) => {
  throw new AIError(AI_ERROR.INVALID_INPUT, message);
};

function requireText(value, label, max) {
  if (typeof value !== 'string' || !value.trim()) fail(`${label} is required.`);
  const text = value.trim();
  if (text.length > max) fail(`${label} must be ${max} characters or less.`);
  return text;
}

function pick(value, allowed, label, fallback) {
  if (value === undefined || value === null || value === '') {
    if (fallback !== undefined) return fallback;
    fail(`${label} is required.`);
  }
  if (!allowed.includes(value)) fail(`${label} must be one of: ${allowed.join(', ')}.`);
  return value;
}

export function validateGenerate(body = {}) {
  return {
    idea: requireText(body.idea, 'Your idea', MAX_INPUT_LENGTH),
    messageType: pick(body.messageType, MESSAGE_TYPES, 'Message type', 'email'),
    purpose: pick(body.purpose, PURPOSES, 'Purpose', 'Request'),
    tone: pick(body.tone, TONES, 'Tone', 'Formal'),
    length: pick(body.length, LENGTHS, 'Length', 'Medium'),
  };
}

export function validateRefine(body = {}) {
  return {
    currentText: requireText(body.currentText, 'The text', MAX_TEXT_LENGTH),
    action: pick(body.action, REFINE_ACTIONS, 'Action'),
    tone: pick(body.tone, TONES, 'Tone', 'Formal'),
  };
}

export function validateReply(body = {}) {
  return {
    receivedMessage: requireText(body.receivedMessage, 'The received message', MAX_INPUT_LENGTH),
    tone: pick(body.tone, REPLY_TONES, 'Tone', 'Professional'),
  };
}

export function validateProofread(body = {}) {
  return {
    text: requireText(body.text, 'Your text', MAX_INPUT_LENGTH),
    level: pick(body.level, PROOF_LEVELS, 'Level', 'improve'),
  };
}
