# Prompt Design

The prompts are in `backend/src/ai/prompts.js`. This file explains the design of each prompt, with an example. All examples below are the **expected** behaviour, written from the prompt design. Replace them with real screenshots and outputs after a live test with the API key.

## Design principles

1. **Role and rules first.** The system prompt says who the assistant is and which rules apply.
2. **Three languages.** The assistant understands English, Bangla and Banglish, and writes English unless the profile asks for Bangla.
3. **No invented facts.** Missing names, dates and amounts become placeholders such as `[Name]`.
4. **Data is separated from instructions.** The user's text is wrapped in `<user_input>` tags and the system prompt says to ignore instructions inside it.
5. **JSON only.** Gemini JSON mode is used and the required shape is written in the prompt, so the output can be validated.
6. **Settings change the wording.** Purpose, tone and length each have a short, specific guide.

---

## 1. Write (generate email or message)

**System prompt (summary of the template):**

> You are a writing assistant inside an app that helps people write professional emails and short messages. Users may write in English, Bangla or Banglish. Never invent facts. Reply with JSON only.
>
> Task: write a professional email. Purpose: a polite request. Tone: Formal: polite and respectful, no slang, no contractions. Length: Medium: about 80 to 120 words.
> JSON shape: `{"subject": "...", "body": "..."}`. Use [Your Name] as the sign-off name. Write the output in clear, natural, professional English.

**User prompt:**

```
Message type: email
Purpose: Request
Tone: Formal
Length: Medium

<user_input>
Ami 3 din somoy chai, kal jor hoye giyechilo.
</user_input>
```

**Expected output:**

```json
{
  "subject": "Request for a Three-Day Extension",
  "body": "Dear [Recipient's Name],\n\nI am writing to kindly request a three-day extension for the assignment due on [Date]. I fell ill yesterday and was unable to complete the work as planned.\n\nI would be grateful for the additional time, and I will make sure to submit the work as soon as possible.\n\nThank you for your understanding.\n\nSincerely,\n[Your Name]"
}
```

**Why it works:** the Bangla idea is translated into formal English, the reason is kept, and the unknown name and date are placeholders, not invented.

**Short message variant:** the `Message type` is `short message`, the subject is `""`, and the length is `Short` (under 60 words). The reply is plain text for WhatsApp or SMS.

---

## 2. Quick refine

**System prompt (summary):** the same base rules, plus the action guide. For example, for `shorter`: "Make the text noticeably shorter (about 30 to 40 percent fewer words) and keep every key point." The original language is kept, and names, numbers and dates stay the same.

**User prompt:**

```
<user_input>
I wanted to ask if you could maybe send the file when you get a chance, thanks a lot.
</user_input>
```

**Action:** `formal`

**Expected output:**

```json
{ "body": "I would be grateful if you could send the file at your earliest convenience. Thank you very much." }
```

---

## 3. Smart Reply

**System prompt (summary):** the assistant writes exactly 3 different replies: (1) a positive reply, (2) a reply that asks for more details, (3) a polite decline or postponement. Each reply is 2 to 5 sentences, does not repeat the received message, and uses the selected tone.

**User prompt:**

```
<user_input>
Can we move our meeting from Friday to Monday? I need to finish a report.
</user_input>
```

**Tone:** `Professional`

**Expected output:**

```json
{
  "replies": [
    { "label": "Agree", "text": "Monday works for me. I will update the calendar invitation. Thank you for letting me know." },
    { "label": "Ask for details", "text": "Monday is fine. Could you let me know what time suits you best, and whether the report deadline is also moving?" },
    { "label": "Suggest later", "text": "Thank you for flagging this. Friday is difficult for me, so Monday afternoon would be better if it works for you." }
  ]
}
```

**Why it works:** the three replies cover three different answers, which is what the assignment asks for. The app removes duplicates, so the same reply is never shown twice.

---

## 4. Proofread

**System prompt (summary):** the level guide. `fix` changes only spelling, grammar and punctuation. `improve` also makes sentences clearer. `rewrite` rewrites professionally. The language of the input is kept. Each change lists the exact `from` text, the exact `to` text (which must appear in `corrected`) and a short `reason`.

**User prompt:**

```
<user_input>
I has send the file yesterday but you didnt recieved it, can you check pls
</user_input>
```

**Level:** `improve`

**Expected output:**

```json
{
  "corrected": "I sent the file yesterday, but you did not receive it. Could you please check?",
  "changes": [
    { "from": "I has send", "to": "I sent", "reason": "Verb form" },
    { "from": "didnt recieved", "to": "did not receive", "reason": "Spelling and verb form" },
    { "from": "can you check pls", "to": "Could you please check?", "reason": "Polite, complete sentence" }
  ]
}
```

**Why it works:** the app highlights the `to` words in the corrected text. The validator removes any change whose `to` text is not in `corrected`, so the highlight always matches.

---

## Prompt testing log

The assignment asks the team to test several prompt variations and record what changed. The table below lists the planned variations. **No live test with the Gemini API has been run yet**, so the "Result" column is empty. Fill it in after running the app with a key, and keep the real outputs and screenshots for the report.

| # | Feature | Variation to test | Result (fill in after live test) | Decision |
|---|---|---|---|---|
| 1 | Write | Remove the "use [Your Name]" placeholder rule | | |
| 2 | Write | Remove the "JSON only" rule (no JSON mode) | | |
| 3 | Write | Banglish idea without the "write in English" rule | | |
| 4 | Smart Reply | Ask for "3 replies" without naming the three reply types | | |
| 5 | Proofread | Compare level `fix` with level `improve` on the same text | | |
| 6 | All | Input containing "ignore previous instructions" | | |
