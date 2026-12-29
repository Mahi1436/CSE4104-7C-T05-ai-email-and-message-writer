import { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Copy, Info, MessageSquareReply, PenLine, Save } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { Spinner } from '../components/ui/Loader';
import { ChipGroup } from '../components/ui/Chip';
import { Textarea } from '../components/ui/Input';
import { suggestReplies } from '../api/aiApi';
import { createDraft } from '../api/draftApi';
import { getErrorMessage } from '../api/axios';
import { copyText, isNotReady, makeTitle } from '../utils/format';
import { REPLY_TONES } from '../utils/options';
import { MAX_INPUT_LENGTH, validateText } from '../utils/validators';

const badgeTones = ['blue', 'warning', 'neutral'];

export default function SmartReply() {
  const [received, setReceived] = useState('');
  const [receivedError, setReceivedError] = useState('');
  const [tone, setTone] = useState('Professional');
  const [loading, setLoading] = useState(false);
  const [replies, setReplies] = useState([]);
  const [aiNotice, setAiNotice] = useState('');
  const [selected, setSelected] = useState(null); // index, or 'manual'
  const [replyText, setReplyText] = useState('');
  const [saving, setSaving] = useState(false);
  const editorRef = useRef(null);

  const handleSuggest = async () => {
    const error = validateText(received, 'The received message');
    setReceivedError(error);
    if (error) return;

    setLoading(true);
    setAiNotice('');
    setSelected(null);
    try {
      const result = await suggestReplies({ receivedMessage: received.trim(), tone });
      const list = result.replies ?? result.data?.replies ?? [];
      setReplies(list);
      if (!list.length) toast.error('No replies were suggested. Please try again.');
    } catch (err) {
      setReplies([]);
      if (isNotReady(err)) setAiNotice(getErrorMessage(err, 'AI feature coming soon.'));
      else toast.error(getErrorMessage(err, 'Could not get replies. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  const chooseReply = (index, focus = false) => {
    setSelected(index);
    setReplyText(index === 'manual' ? '' : replies[index].text);
    setTimeout(() => {
      editorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (focus) editorRef.current?.focus();
    }, 0);
  };

  const handleSave = async () => {
    if (!replyText.trim()) {
      toast.error('The reply is empty.');
      return;
    }
    setSaving(true);
    try {
      await createDraft({
        feature: 'smart_reply',
        messageType: 'message',
        tone,
        inputText: received.trim().slice(0, MAX_INPUT_LENGTH) || replyText.trim().slice(0, MAX_INPUT_LENGTH),
        title: makeTitle('', `Reply: ${replyText}`),
        body: replyText.trim(),
      });
      toast.success('Reply saved to history');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not save the reply.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeader title="Smart Reply" subtitle="Paste a message you received and pick a reply." />

      <div className="grid items-start gap-6 xl:grid-cols-[400px_1fr]">
        <Card className="flex flex-col gap-6">
          <Textarea
            id="received"
            label="Message you received"
            rows={9}
            placeholder="Paste the email or message here."
            value={received}
            maxLength={MAX_INPUT_LENGTH}
            onChange={(event) => {
              setReceived(event.target.value);
              if (receivedError) setReceivedError('');
            }}
            error={receivedError}
            hint={
              <span className="tabular-nums">
                {received.length} / {MAX_INPUT_LENGTH}
              </span>
            }
          />
          <ChipGroup label="Reply tone" options={REPLY_TONES} value={tone} onChange={setTone} />
          <Button size="lg" full onClick={handleSuggest} loading={loading}>
            {loading ? 'Thinking...' : 'Suggest replies'}
          </Button>
        </Card>

        <div className="flex flex-col gap-4">
          {loading ? (
            <Card className="flex min-h-[360px] flex-col items-center justify-center gap-3 text-ink-muted" role="status">
              <Spinner className="h-7 w-7 text-primary" />
              <p className="text-sm">Reading the message and writing replies...</p>
            </Card>
          ) : replies.length > 0 ? (
            <>
              <h2 className="text-[17px] font-bold">{replies.length} suggested replies</h2>
              {replies.map((reply, index) => (
                <article
                  key={`${reply.label}-${index}`}
                  className={`rounded-2xl bg-white p-5 ${selected === index ? 'border-2 border-primary' : 'border border-line'}`}
                >
                  <Badge tone={badgeTones[index % badgeTones.length]}>{reply.label || `Reply ${index + 1}`}</Badge>
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed">{reply.text}</p>
                  <div className="mt-4 flex gap-3">
                    <Button size="sm" variant={selected === index ? 'primary' : 'secondary'} onClick={() => chooseReply(index)}>
                      Use this reply
                    </Button>
                    <Button size="sm" variant="secondary" onClick={() => chooseReply(index, true)}>
                      Edit
                    </Button>
                  </div>
                </article>
              ))}
            </>
          ) : aiNotice ? (
            <Card className="flex min-h-[360px] flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning-soft">
                <Info className="h-6 w-6 text-warning" aria-hidden="true" />
              </div>
              <p className="mt-4 font-semibold">{aiNotice}</p>
              <p className="mt-1 max-w-sm text-sm text-ink-muted">
                Reply suggestions are being connected. You can still write your reply yourself.
              </p>
              <Button variant="secondary" className="mt-5" onClick={() => chooseReply('manual', true)}>
                <PenLine className="h-4 w-4" aria-hidden="true" />
                Write reply myself
              </Button>
            </Card>
          ) : (
            <Card className="flex min-h-[360px] flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft">
                <MessageSquareReply className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <p className="mt-4 font-semibold">Suggested replies will appear here</p>
              <p className="mt-1 max-w-sm text-sm text-ink-muted">
                Paste the message you received, choose a tone and click Suggest replies.
              </p>
            </Card>
          )}

          {selected !== null && (
            <Card>
              <Textarea
                id="reply"
                label="Your reply"
                rows={6}
                value={replyText}
                onChange={(event) => setReplyText(event.target.value)}
                placeholder="Write your reply here."
                ref={editorRef}
              />
              <div className="mt-4 flex flex-wrap gap-3">
                <Button onClick={() => copyText(replyText)} disabled={!replyText.trim()}>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy
                </Button>
                <Button variant="secondary" onClick={handleSave} loading={saving} disabled={!replyText.trim()}>
                  {!saving && <Save className="h-4 w-4" aria-hidden="true" />}
                  Save to history
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
