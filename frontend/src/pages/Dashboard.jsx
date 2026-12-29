import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, FileText, PenLine, Reply } from 'lucide-react';
import PageHeader from '../components/layout/PageHeader';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Loader from '../components/ui/Loader';
import EmptyState from '../components/ui/EmptyState';
import { getDraftSummary } from '../api/draftApi';
import { getProfile } from '../api/profileApi';
import { getErrorMessage } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { draftTitle, firstName, relativeDate } from '../utils/format';
import { typeLabel } from '../utils/options';

const actions = [
  { to: '/write', icon: PenLine, title: 'Write a message', text: 'Turn a short idea into a full email or message.', cta: 'Start writing' },
  { to: '/smart-reply', icon: Reply, title: 'Smart Reply', text: 'Paste a message you received and get ready replies.', cta: 'Get replies' },
  { to: '/proofread', icon: Check, title: 'Proofread', text: 'Fix grammar and improve your own text.', cta: 'Check text' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [recent, setRecent] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    const [summaryResult, profileResult] = await Promise.allSettled([getDraftSummary(), getProfile()]);
    if (summaryResult.status === 'fulfilled') {
      const data = summaryResult.value;
      setSummary(data.summary ?? data.data?.summary ?? {});
      setRecent(data.recent ?? data.data?.recent ?? []);
    } else {
      setError(getErrorMessage(summaryResult.reason, 'Could not load your dashboard.'));
    }
    if (profileResult.status === 'fulfilled') setProfile(profileResult.value);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const stats = [
    { label: 'Drafts saved', value: summary?.total ?? 0 },
    { label: 'Emails', value: summary?.emails ?? 0 },
    { label: 'Short messages', value: summary?.messages ?? 0 },
    { label: 'This week', value: summary?.thisWeek ?? 0 },
  ];

  return (
    <>
      <PageHeader title={`Welcome back, ${firstName(user?.fullName)}`} subtitle="What would you like to write today?" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {actions.map(({ to, icon: Icon, title, text, cta }) => (
          <Link
            key={to}
            to={to}
            className="group rounded-2xl border border-line bg-white p-6 transition-shadow hover:shadow-md"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft">
              <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-[17px] font-bold">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{text}</p>
            <p className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-primary">
              {cta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </p>
          </Link>
        ))}
      </div>

      {loading ? (
        <Loader text="Loading your dashboard..." />
      ) : error ? (
        <Card className="mt-6 text-center">
          <p className="text-sm text-danger">{error}</p>
          <Button variant="secondary" className="mt-4" onClick={load}>
            Try again
          </Button>
        </Card>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-line bg-white p-5">
                <p className="text-[13px] font-medium text-ink-muted">{stat.label}</p>
                <p className="mt-2 text-[28px] font-bold tabular-nums">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_312px]">
            <Card>
              <div className="flex items-center justify-between">
                <h2 className="text-[17px] font-bold">Recent drafts</h2>
                {recent.length > 0 && (
                  <Link to="/history" className="text-sm font-semibold text-primary hover:underline">
                    View all
                  </Link>
                )}
              </div>
              {recent.length === 0 ? (
                <EmptyState
                  icon={FileText}
                  title="No drafts yet"
                  text="Messages you save will appear here."
                  action={<Button onClick={() => navigate('/write')}>Write your first message</Button>}
                />
              ) : (
                <ul className="mt-4 divide-y divide-neutral border-t border-neutral">
                  {recent.slice(0, 5).map((draft) => (
                    <li key={draft._id}>
                      <Link
                        to={`/write?draft=${draft._id}`}
                        className="-mx-2 flex items-center justify-between gap-4 rounded-lg px-2 py-3.5 hover:bg-page"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">{draftTitle(draft)}</p>
                          <p className="mt-0.5 text-xs font-medium text-ink-muted">{typeLabel(draft.messageType)}</p>
                        </div>
                        <span className="shrink-0 text-xs text-ink-muted">{relativeDate(draft.createdAt)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            <div className="flex flex-col gap-6">
              <div className="rounded-2xl bg-primary-soft p-6">
                <p className="text-[13px] font-bold text-primary-dark">Tip</p>
                <p className="mt-2 text-[15px] font-medium leading-relaxed">
                  You can type your idea in Bangla or Banglish. We’ll write the message in English.
                </p>
                <Button size="sm" className="mt-4" onClick={() => navigate('/write')}>
                  Try it now
                </Button>
              </div>
              <Card>
                <h2 className="text-[17px] font-bold">Your defaults</h2>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-ink-muted">Tone</dt>
                    <dd className="font-semibold">{profile?.defaultTone || 'Formal'}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-ink-muted">Output language</dt>
                    <dd className="font-semibold">{profile?.outputLanguage || 'English'}</dd>
                  </div>
                </dl>
                <Link to="/profile" className="mt-5 inline-block text-sm font-semibold text-primary hover:underline">
                  Change in Profile Settings
                </Link>
              </Card>
            </div>
          </div>
        </>
      )}
    </>
  );
}
