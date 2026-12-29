// Error codes used by the AI layer. Each code has one HTTP status and one message the user can read.
// The raw SDK or network error is only logged on the server, never sent to the browser.

export const AI_ERROR = {
  INVALID_INPUT: 'INVALID_INPUT',
  NOT_CONFIGURED: 'NOT_CONFIGURED',
  RATE_LIMIT: 'RATE_LIMIT',
  TIMEOUT: 'TIMEOUT',
  UNAVAILABLE: 'UNAVAILABLE',
  NETWORK: 'NETWORK',
  EMPTY: 'EMPTY',
  INVALID: 'INVALID',
  API_ERROR: 'API_ERROR',
};

export const HTTP_STATUS = {
  INVALID_INPUT: 400,
  NOT_CONFIGURED: 503,
  RATE_LIMIT: 429,
  TIMEOUT: 504,
  UNAVAILABLE: 503,
  NETWORK: 503,
  EMPTY: 502,
  INVALID: 502,
  API_ERROR: 502,
};

export const USER_MESSAGES = {
  INVALID_INPUT: 'Please check your input and try again.',
  NOT_CONFIGURED: 'The AI service is not configured yet. Please ask the administrator to add the Gemini API key.',
  RATE_LIMIT: 'Too many AI requests right now. Please wait a minute and try again.',
  TIMEOUT: 'The AI took too long to respond. Please try again.',
  UNAVAILABLE: 'The AI service is temporarily unavailable. Please try again shortly.',
  NETWORK: 'Could not reach the AI service. Please check your connection and try again.',
  EMPTY: 'The AI returned an empty response. Please try again.',
  INVALID: 'The AI returned an unexpected response. Please try again.',
  API_ERROR: 'The AI service could not process this request. Please try again.',
};

export class AIError extends Error {
  constructor(code, message = USER_MESSAGES[code] ?? USER_MESSAGES.API_ERROR) {
    super(message);
    this.name = 'AIError';
    this.code = code;
    this.status = HTTP_STATUS[code] ?? 502;
    // Only temporary problems are retried. Rate limits and bad keys are not retried.
    this.retryable = code === AI_ERROR.UNAVAILABLE || code === AI_ERROR.NETWORK;
  }
}

// Turns any error from the SDK, the network or our own code into an AIError with a clear code.
export function classifyError(error) {
  if (error instanceof AIError) return error;

  const status = Number(error?.status ?? error?.code ?? error?.error?.code) || undefined;
  const text = `${error?.message ?? ''} ${error?.name ?? ''} ${error?.cause?.code ?? ''}`;

  if (error?.name === 'AbortError' || /timed? ?out|timeout/i.test(text)) return new AIError(AI_ERROR.TIMEOUT);
  if (status === 429 || /RESOURCE_EXHAUSTED|rate.?limit|quota/i.test(text)) return new AIError(AI_ERROR.RATE_LIMIT);
  if (status === 500 || status === 503 || /UNAVAILABLE|overloaded|high demand/i.test(text)) {
    return new AIError(AI_ERROR.UNAVAILABLE);
  }
  if (/ECONNRESET|ECONNREFUSED|ENOTFOUND|EAI_AGAIN|fetch failed|network/i.test(text)) {
    return new AIError(AI_ERROR.NETWORK);
  }
  return new AIError(AI_ERROR.API_ERROR);
}
