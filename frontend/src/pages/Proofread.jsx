import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { ArrowRight, Copy, Info, Save, SpellCheck } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { Spinner } from '../components/ui/Loader';
import { Textarea } from '../components/ui/Input';
import { proofreadText, refineMessage } from '../api/aiApi';
import { createDraft } from '../api/draftApi';
import { getErrorMessage } from '../api/axios';
import { copyText, isNotReady, makeTitle } from '../utils/format';
import { PROOF_LEVELS } from '../utils/options';
import { MAX_INPUT_LENGTH, validateText } from '../utils/validators';

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Highlights the corrected words inside the corrected text.
function HighlightedText({ text, changes }) {
  const parts = useMemo(() => {
    const words = [...new Set(changes.map((change) => change.to).filter(Boolean))].sort((a, b) => b.length - a.length);
    if (!words.length) return [text];
    const pattern = new RegExp(`(${words.map(escapeRegExp).join('|')})`, 'g');
    return text.split(pattern);
  }, [text, changes]);

  const targets = new Set(changes.map((change) => change.to));
  return (
    <p className="whitespace-pre-line text-sm leading-[1.9]">
      {parts.map((part, index) =>
        targets.has(part) ? (
          <mark key={index} className="border-b-2 border-primary bg-primary-soft px-0.5 text-ink">
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </p>
  );
}

export default function Proofread() {
  const [text, setText] = useState('');
  const [textError, setTextError] = useState('');
  const [level, setLevel] = useState('improve');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null); // { corrected, changes }
  const [aiNotice, setAiNotice] = useState('');
  const [formalLoading, setFormalLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleCheck = async () => {
    const error = validateText(text, 'Your text');
    setTextError(error);
    if (error) return;

    setLoading(true);
    setAiNotice('');
    try {
      const data = await proofreadText({ text: text.trim(), level });
      setResult({ corrected: data.corrected ?? data.text ?? '', changes: data.changes ?? [] });
    } catch (err) {
      setResult(null);
      if (isNotReady(err)) setAiNotice(getErrorMessage(err, 'AI feature coming soon.'));
      else toast.error(getErrorMessage(err, 'Could not check your text. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  const handleMoreFormal = async () => {
    setFormalLoading(true);
    try {
      const data = await refineMessage({ currentText: result.corrected, action: 'formal' });
      setResult({ corrected: data.body || data.text || result.corrected, changes: [] });
      toast.success('Text updated');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not update the text.'));
    } finally {
      setFormalLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await createDraft({
        feature: 'proofread',
        messageType: 'message',
        inputText: text.trim().slice(0, MAX_INPUT_LENGTH),
        title: makeTitle('', result.corrected),
        body: result.corrected.trim(),
      });
      toast.success('Corrected text saved to history');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not save.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader title="Proofread" subtitle="Paste your own draft. We’ll fix mistakes and keep your meaning." />

      <div className="grid items-start gap-6 xl:grid-cols-[400px_1fr]">
        <Card className="flex flex-col gap-6">
          <Textarea
            id="text"
            label="Your text"
            rows={9}
            placeholder="Paste the text you want to check."
            value={text}
            maxLength={MAX_INPUT_LENGTH}
            onChange={(event) => {
              setText(event.target.value);
              if (textError) setTextError('');
            }}
            error={textError}
            hint={
              <span className="tabular-nums">
                {text.length} / {MAX_INPUT_LENGTH}
              </span>
            }
          />
          <fieldset>
            <legend className="mb-2 text-[13px] font-semibold text-ink-2">How much should we change?</legend>
            <div className="flex flex-col gap-2">
              {PROOF_LEVELS.map((option) => {
                const selected = option.value === level;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setLevel(option.value)}
                    className={`rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                      selected ? 'border-2 border-primary bg-primary-selected' : 'border border-line-input bg-white hover:border-primary'
                    }`}
                  >
                    <span className="block text-sm font-semibold">{option.label}</span>
                    <span className="block text-xs text-ink-muted">{option.hint}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
          <Button size="lg" full onClick={handleCheck} loading={loading}>
            {loading ? 'Checking...' : 'Check my text'}
          </Button>
        </Card>

        <Card className="min-h-[420px]">
          {loading ? (
            <div className="flex min-h-[360px] flex-col items-center justify-center gap-3 text-ink-muted" role="status">
              <Spinner className="h-7 w-7 text-primary" />
              <p className="text-sm">Checking your text...</p>
            </div>
          ) : result ? (
            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[17px] font-bold">Corrected version</h2>
                <Badge>
                  {result.changes.length} {result.changes.length === 1 ? 'change' : 'changes'}
                </Badge>
              </div>
              <div className="rounded-xl border border-line p-4">
                <HighlightedText text={result.corrected} changes={result.changes} />
              </div>
              {result.changes.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-semibold text-ink-muted">What changed</p>
                  <ul className="flex flex-col gap-1.5">
                    {result.changes.map((change, index) => (
                      <li key={index} className="flex flex-wrap items-center gap-2 rounded-lg bg-page px-3 py-2 text-[13px]">
                        <span className="text-ink-muted line-through">{change.from}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-ink-muted" aria-label="changed to" />
                        <span className="font-semibold">{change.to}</span>
                        <span className="ml-auto text-xs text-ink-muted">{change.reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="flex flex-wrap gap-3 border-t border-line pt-5">
                <Button onClick={() => copyText(result.corrected)}>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy corrected text
                </Button>
                <Button variant="secondary" onClick={handleMoreFormal} loading={formalLoading}>
                  Make more formal
                </Button>
                <Button variant="secondary" onClick={handleSave} loading={saving}>
                  {!saving && <Save className="h-4 w-4" aria-hidden="true" />}
                  Save
                </Button>
              </div>
            </div>
          ) : aiNotice ? (
            <div className="flex min-h-[360px] flex-col items-center justify-center px-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning-soft">
                <Info className="h-6 w-6 text-warning" aria-hidden="true" />
              </div>
              <p className="mt-4 font-semibold">{aiNotice}</p>
              <p className="mt-1 max-w-sm text-sm text-ink-muted">Proofreading will be available once the AI service is connected.</p>
            </div>
          ) : (
            <div className="flex min-h-[360px] flex-col items-center justify-center px-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft">
                <SpellCheck className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <p className="mt-4 font-semibold">The corrected text will appear here</p>
              <p className="mt-1 max-w-sm text-sm text-ink-muted">
                Paste your text, choose how much to change and click Check my text.
              </p>
            </div>
          )}
        </Card>
      </div>
    </>
  );
}
