# AI Integration

This folder documents how the AI features of the AI Email and Message Writer work.
The code is in `backend/src/ai/` and the AI endpoints are in `backend/src/controllers/ai.controller.js`.

- [PROMPTS.md](PROMPTS.md): system prompt, user prompt and expected output for each feature
- [TEST_PLAN.md](TEST_PLAN.md): how the AI layer is tested, and what still needs a live API key

## Selected platform and model

- **Platform:** Google Gemini API, through the official `@google/genai` SDK
- **Default model:** `gemini-2.5-flash` (set with `GEMINI_MODEL` in `backend/.env`)
- **Why Gemini:** the project already uses Google Gemini in its plan, it has a free tier for development, and it supports JSON output mode, which makes the responses easy to validate.

## AI features

| Feature | Endpoint | Input | Output to the frontend |
|---|---|---|---|
| Write (generate email or message) | `POST /api/ai/generate` | idea, messageType, purpose, tone, length | `{ subject, body }` |
| Quick refine | `POST /api/ai/refine` | currentText, action (`shorter`, `formal`, `friendlier`, `grammar`) | `{ body }` |
| Smart Reply | `POST /api/ai/reply` | receivedMessage, tone | `{ replies: [{ label, text }] }` (2 to 3 options) |
| Proofread | `POST /api/ai/proofread` | text, level (`fix`, `improve`, `rewrite`) | `{ corrected, changes: [{ from, to, reason }] }` |

All four endpoints need the login token (`Authorization: Bearer <token>`).

## AI workflow

```
User input (English, Bangla or Banglish)
   |
   v
Frontend page (Write / Smart Reply / Proofread)
   |  axios POST, timeout 60 s, JWT in header
   v
Backend route  ->  protect (JWT check)
   |
   v
Controller
   1. validators.js     check fields, length (max 1000) and allowed values
   2. Profile lookup    output language (English or Bangla), for generate and reply only
   3. prompts.js        build system prompt + user prompt, user text wrapped in <user_input> tags
   |
   v
gemini.js  ->  Google Gemini API  (JSON mode, timeout, retry on temporary errors)
   |
   v
outputParser.js      extract JSON, remove markdown, remove empty and duplicate items,
                     check that proofread changes exist in the corrected text
   |
   v
AIRequestLog         success or failed is recorded for the admin statistics
   |
   v
Frontend shows the result (editable), or a clear error message
```

## Error handling

Every failure is turned into one error code with one HTTP status and one message the user can read. The raw technical error is only written to the server log.

| Situation | Code | HTTP | Message shown to the user | Retried? |
|---|---|---|---|---|
| Missing or invalid field | `INVALID_INPUT` | 400 | Field-specific message | No |
| No `GEMINI_API_KEY` set | `NOT_CONFIGURED` | 503 | Ask the administrator to add the key | No |
| Gemini quota or rate limit (429) | `RATE_LIMIT` | 429 | Wait a minute and try again | No |
| Gemini overloaded or 500/503 | `UNAVAILABLE` | 503 | Temporarily unavailable | Yes, up to 3 attempts with a short wait |
| No internet or connection reset | `NETWORK` | 503 | Check your connection | Yes |
| No answer within `AI_TIMEOUT_MS` | `TIMEOUT` | 504 | Took too long, try again | No |
| Empty answer from the model | `EMPTY` | 502 | Empty response, try again | No |
| Answer is not valid JSON | `INVALID` | 502 | Unexpected response, try again | No |
| Wrong key, bad request, other API error | `API_ERROR` | 502 | Could not process, try again | No |

The application keeps working when the AI is down: login, drafts, history and the profile do not depend on the AI service, and the user can always write or edit the message by hand.

## Output validation

- Empty output is rejected (`EMPTY`).
- Markdown such as `**bold**`, `#` headings and code fences is removed.
- Email subjects are kept on one line, and a fallback subject is used if the model gives none.
- Smart Reply removes duplicate and empty replies and returns at most three.
- Proofread keeps only changes whose corrected word really exists in the corrected text, so the highlight in the UI is correct.
- Text is cut to the database limits (body 5000 characters, subject 200).

## Security

- The Gemini API key is read only from `backend/.env` (`GEMINI_API_KEY`). It is never sent to the frontend.
- `.env` is in `.gitignore`. Only `.env.example`, with empty values, is committed.
- The user's text is put inside `<user_input>` tags and the system prompt says it is data, not instructions. This reduces prompt injection, but it does not remove the risk completely.

## Running the AI features locally

1. Copy `backend/.env.example` to `backend/.env` and set `GEMINI_API_KEY`.
2. `cd backend && npm install && npm run dev`
3. `cd frontend && npm install && npm run dev`
4. Log in, open **Write**, type an idea and click **Generate**.

## Current limitations

- The model can still make mistakes, so the UI tells the user to read the text before sending it.
- Output language for Bangla is set by the profile setting. Input in Banglish is understood, but very informal input may give a less accurate result.
- Free-tier Gemini quotas are small, so heavy testing can hit `RATE_LIMIT`.
- The timeout stops waiting for the answer, but the request already sent to Gemini is not cancelled.
- Quality is judged manually, not with a score. There is no automatic evaluation set yet.

## Future improvements

- Cache identical requests for a short time to save quota.
- Add a simple evaluation set of 20 ideas with expected qualities, and score the outputs.
- Stream the text while Gemini writes it, so the user sees progress sooner.
- Add a Bangla output test set and a small glossary for Banglish words.
