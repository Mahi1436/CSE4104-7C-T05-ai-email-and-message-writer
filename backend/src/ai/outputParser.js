import { AIError, AI_ERROR } from './errors.js';

// Output validation: the AI response is checked and cleaned before the frontend sees it.
const MAX_BODY_LENGTH = 5000;
const MAX_REPLIES = 3;
const MAX_CHANGES = 20;

// Removes markdown and code-fence noise that the model sometimes adds (**bold**, ```, # headings).
export function cleanText(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/```[a-zA-Z]*\n?/g, '')
    .replace(/\*\*(.+?)\*\*/gs, '$1')
    .replace(/__(.+?)__/gs, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// Reads a JSON object from the model output. Falls back to the first {...} block if extra text was added.
export function extractJson(raw) {
  if (typeof raw !== 'string' || !raw.trim()) throw new AIError(AI_ERROR.EMPTY);
  const stripped = raw.replace(/```(?:json)?/gi, '').trim();

  const candidates = [stripped];
  const start = stripped.indexOf('{');
  const end = stripped.lastIndexOf('}');
  if (start !== -1 && end > start) candidates.push(stripped.slice(start, end + 1));

  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed;
    } catch {
      // try the next candidate
    }
  }
  throw new AIError(AI_ERROR.INVALID);
}

const normalize = (text) => text.toLowerCase().replace(/\s+/g, ' ').trim();

const singleLine = (value, max) => cleanText(value).replace(/\s*\n\s*/g, ' ').slice(0, max);

export function parseGenerate(raw, { messageType, purpose }) {
  const data = extractJson(raw);
  const body = cleanText(data.body).slice(0, MAX_BODY_LENGTH);
  if (!body) throw new AIError(AI_ERROR.EMPTY);

  let subject = singleLine(data.subject, 200).replace(/^subject:\s*/i, '');
  if (messageType === 'message') subject = '';
  else if (!subject) subject = purpose; // emails always need a subject line

  return { subject, body };
}

export function parseRefine(raw) {
  const data = extractJson(raw);
  const body = cleanText(data.body).slice(0, MAX_BODY_LENGTH);
  if (!body) throw new AIError(AI_ERROR.EMPTY);
  return body;
}

// Removes empty and duplicate replies, and keeps at most three.
export function parseReplies(raw) {
  const data = extractJson(raw);
  const list = Array.isArray(data.replies) ? data.replies : [];

  const seen = new Set();
  const replies = [];
  for (const item of list) {
    const text = cleanText(item?.text).slice(0, MAX_BODY_LENGTH);
    const key = normalize(text);
    if (!text || seen.has(key)) continue;
    seen.add(key);

    const label = singleLine(item?.label, 30) || `Reply ${replies.length + 1}`;
    replies.push({ label, text });
    if (replies.length === MAX_REPLIES) break;
  }

  if (!replies.length) throw new AIError(AI_ERROR.EMPTY);
  return replies;
}

// Keeps only changes whose corrected word really exists in the corrected text, so the UI can highlight it.
export function parseProofread(raw) {
  const data = extractJson(raw);
  const corrected = cleanText(data.corrected).slice(0, MAX_BODY_LENGTH);
  if (!corrected) throw new AIError(AI_ERROR.EMPTY);

  const seen = new Set();
  const changes = [];
  const list = Array.isArray(data.changes) ? data.changes : [];
  for (const change of list) {
    const from = singleLine(change?.from, 200);
    const to = singleLine(change?.to, 200);
    if (!to || from === to || !corrected.includes(to)) continue;

    const key = `${from}=>${to}`;
    if (seen.has(key)) continue;
    seen.add(key);

    changes.push({ from, to, reason: singleLine(change?.reason, 160) });
    if (changes.length === MAX_CHANGES) break;
  }

  return { corrected, changes };
}
