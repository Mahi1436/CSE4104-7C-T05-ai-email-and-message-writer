// Options shown in the UI. They match the allowed values in the database.
export const MESSAGE_TYPES = [
  { value: 'email', label: 'Email' },
  { value: 'message', label: 'Short message' },
];

export const PURPOSES = ['Application', 'Request', 'Follow-up', 'Complaint', 'Apology', 'Thank you', 'Job application'];

export const TONES = ['Formal', 'Professional', 'Friendly', 'Persuasive'];

export const LENGTHS = ['Short', 'Medium', 'Detailed'];

export const LANGUAGES = ['English', 'Bangla'];

export const REFINE_ACTIONS = [
  { value: 'shorter', label: 'Make shorter' },
  { value: 'formal', label: 'More formal' },
  { value: 'friendlier', label: 'Friendlier' },
  { value: 'grammar', label: 'Fix grammar' },
];

export const REPLY_TONES = ['Professional', 'Formal', 'Friendly'];

export const PROOF_LEVELS = [
  { value: 'fix', label: 'Fix mistakes only', hint: 'Spelling, grammar and punctuation' },
  { value: 'improve', label: 'Fix and improve', hint: 'Also makes sentences clearer' },
  { value: 'rewrite', label: 'Rewrite professionally', hint: 'Keeps the meaning, polished tone' },
];

export const FEATURE_LABELS = { write: 'Write', smart_reply: 'Smart Reply', proofread: 'Proofread' };

export const typeLabel = (value) => (value === 'email' ? 'Email' : 'Message');
