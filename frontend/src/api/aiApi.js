import api from './axios';

// AI requests can take a few seconds, so they get a longer timeout.
const AI_TIMEOUT = 60000;

export const generateMessage = (data) =>
  api.post('/ai/generate', data, { timeout: AI_TIMEOUT }).then((res) => res.data);

export const refineMessage = (data) =>
  api.post('/ai/refine', data, { timeout: AI_TIMEOUT }).then((res) => res.data);

export const suggestReplies = (data) =>
  api.post('/ai/reply', data, { timeout: AI_TIMEOUT }).then((res) => res.data);

export const proofreadText = (data) =>
  api.post('/ai/proofread', data, { timeout: AI_TIMEOUT }).then((res) => res.data);
