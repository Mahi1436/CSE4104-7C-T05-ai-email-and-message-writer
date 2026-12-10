import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FileText, Plus, Search, Trash2 } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Loader from '../components/ui/Loader';
import EmptyState from '../components/ui/EmptyState';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { Chip } from '../components/ui/Chip';
import { deleteDraft, getDrafts } from '../api/draftApi';
import { getErrorMessage } from '../api/axios';
import useDebounce from '../hooks/useDebounce';
import { copyText, draftTitle, preview, relativeDate } from '../utils/format';
import { FEATURE_LABELS, typeLabel } from '../utils/options';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'email', label: 'Emails' },
  { value: 'message', label: 'Messages' },
];

export default function History() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [drafts, setDrafts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const debouncedSearch = useDebounce(search.trim());

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (debouncedSearch) params.search = debouncedSearch;
      if (filter !== 'all') params.type = filter;
      setDrafts(await getDrafts(params));
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load your drafts.'));
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, filter]);

  useEffect(() => {
    load();
  }, [load]);

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteDraft(toDelete._id);
      setDrafts((current) => current.filter((draft) => draft._id !== toDelete._id));
      toast.success('Draft deleted');
      setToDelete(null);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not delete the draft.'));
    } finally {
      setDeleting(false);
    }
  };

  const isFiltered = Boolean(debouncedSearch) || filter !== 'all';

  return (
    <>
      <PageHeader
        title="History"
        subtitle="Your saved drafts. Open one to reuse or edit it."
        action={
          <Button onClick={() => navigate('/write')}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            New message
          </Button>
        }
      />

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[240px] flex-1 sm:max-w-[520px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
          <label htmlFor="search" className="sr-only">
            Search drafts
          </label>
          <input
            id="search"
            type="search"
            placeholder="Search drafts"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-11 w-full rounded-[10px] border border-line-input bg-white pl-10 pr-3.5 text-sm placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>
        <div className="flex gap-2" role="group" aria-label="Filter drafts">
          {FILTERS.map((item) => (
            <Chip key={item.value} selected={filter === item.value} onClick={() => setFilter(item.value)}>
              {item.label}
            </Chip>
          ))}
        </div>
      </div>

      {loading ? (
        <Loader text="Loading drafts..." />
      ) : error ? (
        <Card className="text-center">
          <p className="text-sm text-danger">{error}</p>
          <Button variant="secondary" className="mt-4" onClick={load}>
            Try again
          </Button>
        </Card>
      ) : drafts.length === 0 ? (
        <Card>
          {isFiltered ? (
            <EmptyState icon={Search} title="No drafts found" text="Try a different search word or filter." />
          ) : (
            <EmptyState
              icon={FileText}
              title="No drafts yet"
              text="Start writing your first message. Saved drafts will appear here."
              action={<Button onClick={() => navigate('/write')}>Start writing</Button>}
            />
          )}
        </Card>
      ) : (
        <ul className="flex flex-col gap-3">
          {drafts.map((draft) => (
            <li key={draft._id} className="rounded-[14px] border border-line bg-white p-4 sm:px-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-center">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-[15px] font-semibold">{draftTitle(draft)}</h2>
                    <Badge>{typeLabel(draft.messageType)}</Badge>
                    {draft.tone && <Badge tone="neutral">{draft.tone}</Badge>}
                    {draft.feature && draft.feature !== 'write' && (
                      <Badge tone="neutral">{FEATURE_LABELS[draft.feature]}</Badge>
                    )}
                  </div>
                  <p className="mt-1.5 truncate text-[13px] text-ink-muted">{preview(draft.body, 140)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="mr-2 text-xs text-ink-muted md:w-20 md:text-right">{relativeDate(draft.createdAt)}</span>
                  <Button size="sm" variant="secondary" onClick={() => navigate(`/write?draft=${draft._id}`)}>
                    Open
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => copyText(draft.subject ? `Subject: ${draft.subject}\n\n${draft.body}` : draft.body)}
                  >
                    Copy
                  </Button>
                  <button
                    type="button"
                    onClick={() => setToDelete(draft)}
                    className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-line-input text-ink-muted hover:border-danger-line hover:bg-danger-soft hover:text-danger"
                    aria-label={`Delete ${draftTitle(draft)}`}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Delete this draft?"
        message={toDelete ? `“${draftTitle(toDelete)}” will be deleted permanently.` : ''}
        confirmText="Delete"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  );
}
