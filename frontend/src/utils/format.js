import toast from 'react-hot-toast';

const dayStart = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

// "Today", "Yesterday" or "28 Nov"
export function relativeDate(value) {
  if (!value) return '';
  const date = new Date(value);
  const now = new Date();
  const days = Math.round((dayStart(now) - dayStart(date)) / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  const options = { day: '2-digit', month: 'short' };
  if (date.getFullYear() !== now.getFullYear()) options.year = 'numeric';
  return date.toLocaleDateString('en-GB', options);
}

export const fullDate = (value) =>
  value ? new Date(value).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '';

// Title shown in History: saved title, email subject or the first few words.
export function makeTitle(subject, body) {
  if (subject?.trim()) return subject.trim().slice(0, 120);
  const words = (body || '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return 'Untitled draft';
  return words.slice(0, 7).join(' ') + (words.length > 7 ? '…' : '');
}

export const draftTitle = (draft) => draft.title || makeTitle(draft.subject, draft.body || draft.inputText);

export function preview(text = '', length = 120) {
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > length ? `${clean.slice(0, length)}…` : clean;
}

export const firstName = (name = '') => name.trim().split(/\s+/)[0] || 'there';

export async function copyText(text, message = 'Copied to clipboard') {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(message);
  } catch {
    toast.error('Could not copy. Please select the text and copy it manually.');
  }
}

// The backend answers 501 while the Gemini API is not connected yet (planned for Week 08).
export const isNotReady = (error) => error?.response?.status === 501;
