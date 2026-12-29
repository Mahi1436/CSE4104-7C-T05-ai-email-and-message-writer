import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Copy, Info, PenLine, RefreshCw, Save, Sparkles } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Loader, { Spinner } from '../components/ui/Loader';
import SegmentedControl from '../components/ui/SegmentedControl';
import { Chip, ChipGroup } from '../components/ui/Chip';
import { Input, Textarea } from '../components/ui/Input';
import { generateMessage, refineMessage } from '../api/aiApi';
import { createDraft, getDraft } from '../api/draftApi';
import { getProfile } from '../api/profileApi';
import { getErrorMessage } from '../api/axios';
import { copyText, isNotReady, makeTitle } from '../utils/format';
import { LENGTHS, MESSAGE_TYPES, PURPOSES, REFINE_ACTIONS, TONES } from '../utils/options';
import { MAX_INPUT_LENGTH, validateText } from '../utils/validators';

export default function Write() {
  const [searchParams] = useSearchParams();
  const draftId = searchParams.get('draft');
  const navigate = useNavigate();

  const [messageType, setMessageType] = useState('email');
  const [purpose, setPurpose] = useState('Request');
  const [tone, setTone] = useState('Formal');
  const [length, setLength] = useState('Medium');
  const [idea, setIdea] = useState('');
  const [ideaError, setIdeaError] = useState('');

  const [draft, setDraft] = useState(null); // { subject, body }
  const [aiNotice, setAiNotice] = useState('');
  const [generating, setGenerating] = useState(false);
  const [refining, setRefining] = useState('');
  const [saving, setSaving] = useState(false);
  const [loadingDraft, setLoadingDraft] = useState(Boolean(draftId));
  const bodyRef = useRef(null);

  // Use the default tone from the profile.
  useEffect(() => {
    if (draftId) return;
    getProfile()
      .then((profile) => profile?.defaultTone && setTone(profile.defaultTone))
      .catch(() => {});
  }, [draftId]);

  // Open a saved draft from History: /write?draft=<id>
  useEffect(() => {
    if (!draftId) return;
    setLoadingDraft(true);
    getDraft(draftId)
      .then((saved) => {
        if (saved.messageType) setMessageType(saved.messageType);
        if (saved.purpose) setPurpose(saved.purpose);
        if (saved.tone) setTone(saved.tone);
        if (saved.length) setLength(saved.length);
        setIdea(saved.inputText || '');
        setDraft({ subject: saved.subject || '', body: saved.body || '' });
      })
      .catch((error) => {
        toast.error(getErrorMessage(error, 'Could not open this draft.'));
        navigate('/write', { replace: true });
      })
      .finally(() => setLoadingDraft(false));
  }, [draftId, navigate]);

  const isEmail = messageType === 'email';

  const handleGenerate = async () => {
    const error = validateText(idea, 'Your idea');
    setIdeaError(error);
    if (error) return;

    setGenerating(true);
    setAiNotice('');
    try {
      const result = await generateMessage({ idea: idea.trim(), messageType, purpose, tone, length });
      setDraft({ subject: result.subject || '', body: result.body || result.text || '' });
    } catch (err) {
      if (isNotReady(err)) setAiNotice(getErrorMessage(err, 'AI feature coming soon.'));
      else toast.error(getErrorMessage(err, 'Could not generate the message. Please try again.'));
    } finally {
      setGenerating(false);
    }
  };

  const handleRefine = async (action) => {
    if (!draft?.body.trim()) return;
    setRefining(action);
    try {
      const result = await refineMessage({ currentText: draft.body, action, tone });
      setDraft((current) => ({ ...current, body: result.body || result.text || current.body }));
      toast.success('Draft updated');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not update the draft.'));
    } finally {
      setRefining('');
    }
  };

  const startManual = () => {
    setAiNotice('');
    setDraft({ subject: '', body: '' });
    setTimeout(() => bodyRef.current?.focus(), 0);
  };

  const handleCopy = () => {
    const text = isEmail && draft.subject ? `Subject: ${draft.subject}\n\n${draft.body}` : draft.body;
    copyText(text);
  };

  const handleSave = async () => {
    if (!draft?.body.trim()) {
      toast.error('The message is empty.');
      return;
    }
    setSaving(true);
    try {
      await createDraft({
        feature: 'write',
        messageType,
        purpose,
        tone,
        length,
        inputText: (idea.trim() || draft.body.trim()).slice(0, MAX_INPUT_LENGTH),
        title: makeTitle(isEmail ? draft.subject : '', draft.body),
        subject: isEmail ? draft.subject.trim() : '',
        body: draft.body.trim(),
      });
      toast.success('Draft saved to history');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not save the draft.'));
    } finally {
      setSaving(false);
    }
  };

  const busy = generating || Boolean(refining);

  return (
    <>
      <PageHeader title="Write a message" subtitle="Describe what you want to say. We’ll write it for you." />

      <div className="grid items-start gap-6 xl:grid-cols-[400px_1fr]">
        <Card className="flex flex-col gap-6">
          <SegmentedControl label="Message type" options={MESSAGE_TYPES} value={messageType} onChange={setMessageType} />
          <ChipGroup label="Purpose" options={PURPOSES} value={purpose} onChange={setPurpose} />
          <ChipGroup label="Tone" options={TONES} value={tone} onChange={setTone} />
          <SegmentedControl label="Length" options={LENGTHS} value={length} onChange={setLength} />
          <Textarea
            id="idea"
            label="What do you want to say?"
            rows={4}
            placeholder="Example: Request a 3-day deadline extension because I was sick last week."
            value={idea}
            maxLength={MAX_INPUT_LENGTH}
            onChange={(event) => {
              setIdea(event.target.value);
              if (ideaError) setIdeaError('');
            }}
            error={ideaError}
            hint={
              <div className="flex justify-between">
                <span>English, Bangla or Banglish</span>
                <span className="tabular-nums">
                  {idea.length} / {MAX_INPUT_LENGTH}
                </span>
              </div>
            }
          />
          <Button size="lg" full onClick={handleGenerate} loading={generating}>
            {generating ? 'Writing...' : 'Generate'}
          </Button>
        </Card>

        <Card className="min-h-[420px]">
          {loadingDraft ? (
            <Loader text="Opening draft..." />
          ) : generating ? (
            <div className="flex h-full min-h-[360px] flex-col items-center justify-center gap-3 text-ink-muted" role="status">
              <Spinner className="h-7 w-7 text-primary" />
              <p className="text-sm">Writing your message...</p>
            </div>
          ) : draft ? (
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[17px] font-bold">Your draft</h2>
                <Badge>
                  {isEmail ? 'Email' : 'Short message'} · {purpose} · {tone}
                </Badge>
              </div>
              {isEmail && (
                <Input
                  id="subject"
                  label="Subject"
                  value={draft.subject}
                  onChange={(event) => setDraft((current) => ({ ...current, subject: event.target.value }))}
                  className="font-semibold"
                />
              )}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="body" className="text-[13px] font-semibold text-ink-2">
                  Message
                </label>
                <textarea
                  id="body"
                  ref={bodyRef}
                  rows={12}
                  value={draft.body}
                  onChange={(event) => setDraft((current) => ({ ...current, body: event.target.value }))}
                  className="w-full resize-y rounded-[10px] border border-line px-3.5 py-3 text-sm leading-relaxed focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
                  placeholder="Type or paste your message here."
                />
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold text-ink-muted">Quick refine</p>
                <div className="flex flex-wrap gap-2">
                  {REFINE_ACTIONS.map((action) => (
                    <Chip
                      key={action.value}
                      disabled={busy || !draft.body.trim()}
                      onClick={() => handleRefine(action.value)}
                      className="disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {refining === action.value ? 'Updating...' : action.label}
                    </Chip>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-3 border-t border-line pt-5">
                <Button onClick={handleCopy} disabled={!draft.body.trim()}>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy
                </Button>
                <Button variant="secondary" onClick={handleGenerate} disabled={busy || !idea.trim()}>
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  Regenerate
                </Button>
                <Button variant="secondary" onClick={handleSave} loading={saving} disabled={!draft.body.trim()}>
                  {!saving && <Save className="h-4 w-4" aria-hidden="true" />}
                  Save to history
                </Button>
              </div>
              <p className="text-xs text-ink-muted">AI can make mistakes. Please read the message before sending.</p>
            </div>
          ) : aiNotice ? (
            <div className="flex min-h-[360px] flex-col items-center justify-center px-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning-soft">
                <Info className="h-6 w-6 text-warning" aria-hidden="true" />
              </div>
              <p className="mt-4 font-semibold">{aiNotice}</p>
              <p className="mt-1 max-w-sm text-sm text-ink-muted">
                AI generation is being connected. You can still write your message yourself and save it.
              </p>
              <Button variant="secondary" className="mt-5" onClick={startManual}>
                <PenLine className="h-4 w-4" aria-hidden="true" />
                Write it myself
              </Button>
            </div>
          ) : (
            <div className="flex min-h-[360px] flex-col items-center justify-center px-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft">
                <Sparkles className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <p className="mt-4 font-semibold">Your draft will appear here</p>
              <p className="mt-1 max-w-sm text-sm text-ink-muted">
                Choose the options on the left, describe your message and click Generate.
              </p>
              <button type="button" onClick={startManual} className="mt-4 text-sm font-semibold text-primary hover:underline">
                Or write it yourself
              </button>
            </div>
          )}
        </Card>
      </div>
    </>
  );
}
