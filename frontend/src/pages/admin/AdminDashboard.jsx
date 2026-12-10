import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Search, Users } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Loader from '../../components/ui/Loader';
import EmptyState from '../../components/ui/EmptyState';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import SegmentedControl from '../../components/ui/SegmentedControl';
import { deleteUser, getAdminStats, getAdminUsers, updateUserStatus } from '../../api/adminApi';
import { getErrorMessage } from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import useDebounce from '../../hooks/useDebounce';
import { fullDate } from '../../utils/format';

const RANGES = [
  { value: 'today', label: 'Today' },
  { value: '7d', label: '7 days' },
  { value: '30d', label: '30 days' },
];

const RANGE_TEXT = { today: 'Today', '7d': 'Last 7 days', '30d': 'Last 30 days' };

function StatCard({ label, value, note, noteClass = 'text-ink-muted' }) {
  return (
    <div className="rounded-[14px] border border-line bg-white p-5">
      <p className="text-[13px] font-medium text-ink-muted">{label}</p>
      <p className="mt-2 text-[28px] font-bold tabular-nums">{value}</p>
      {note && <p className={`mt-1 text-xs font-medium ${noteClass}`}>{note}</p>}
    </div>
  );
}

function BarChart({ data }) {
  const max = Math.max(...data.map((item) => item.count), 1);
  return (
    <div className="mt-6">
      <div className="flex h-48 items-end gap-2 border-b border-line sm:gap-3">
        {data.map((item) => (
          <div key={item.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
            <span className="text-[11px] font-medium tabular-nums text-ink-muted">{item.count}</span>
            <div
              className="w-full max-w-[44px] rounded-t bg-primary"
              style={{ height: `${Math.max((item.count / max) * 150, item.count ? 4 : 0)}px` }}
              title={`${item.label}: ${item.count}`}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2 sm:gap-3">
        {data.map((item) => (
          <span key={item.label} className="flex-1 truncate text-center text-xs text-ink-muted">
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { user: currentUser } = useAuth();
  const [range, setRange] = useState('7d');
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState('');

  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search.trim());
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState('');

  const [action, setAction] = useState(null); // { type: 'block' | 'delete', user }
  const [working, setWorking] = useState(false);
  const [unblockingId, setUnblockingId] = useState(null);

  const loadStats = useCallback(async () => {
    setStatsLoading(true);
    setStatsError('');
    try {
      setStats(await getAdminStats(range));
    } catch (err) {
      setStatsError(getErrorMessage(err, 'Could not load statistics.'));
    } finally {
      setStatsLoading(false);
    }
  }, [range]);

  const loadUsers = useCallback(async () => {
    setUsersLoading(true);
    setUsersError('');
    try {
      setUsers(await getAdminUsers(debouncedSearch));
    } catch (err) {
      setUsersError(getErrorMessage(err, 'Could not load users.'));
    } finally {
      setUsersLoading(false);
    }
  }, [debouncedSearch]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const myId = currentUser?._id || currentUser?.id;

  const setStatus = async (target, status) => {
    await updateUserStatus(target._id, status);
    setUsers((list) => list.map((item) => (item._id === target._id ? { ...item, status } : item)));
  };

  const handleUnblock = async (target) => {
    setUnblockingId(target._id);
    try {
      await setStatus(target, 'active');
      toast.success(`${target.fullName} has been unblocked`);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not unblock the user.'));
    } finally {
      setUnblockingId(null);
    }
  };

  const confirmAction = async () => {
    setWorking(true);
    try {
      if (action.type === 'block') {
        await setStatus(action.user, 'blocked');
        toast.success(`${action.user.fullName} has been blocked`);
      } else {
        await deleteUser(action.user._id);
        setUsers((list) => list.filter((item) => item._id !== action.user._id));
        toast.success(`${action.user.fullName} has been deleted`);
        loadStats();
      }
      setAction(null);
    } catch (err) {
      toast.error(getErrorMessage(err, 'The action could not be completed.'));
    } finally {
      setWorking(false);
    }
  };

  const usage = stats?.featureUsage || {};
  const usageTotal = (usage.write || 0) + (usage.reply || 0) + (usage.proofread || 0);
  const usageRows = [
    ['Write', usage.write || 0],
    ['Smart Reply', usage.reply || 0],
    ['Proofread', usage.proofread || 0],
  ];
  const daily = stats?.daily || [];

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="How the system is being used."
        action={<SegmentedControl options={RANGES} value={range} onChange={setRange} className="w-full sm:w-[270px]" />}
      />

      {statsLoading ? (
        <Loader text="Loading statistics..." />
      ) : statsError ? (
        <Card className="text-center">
          <p className="text-sm text-danger">{statsError}</p>
          <Button variant="secondary" className="mt-4" onClick={loadStats}>
            Try again
          </Button>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard
              label="Total users"
              value={stats.totalUsers ?? 0}
              note={`+${stats.newUsers ?? 0} new users`}
              noteClass="text-success"
            />
            <StatCard label="Messages generated" value={stats.messagesGenerated ?? 0} note="Write, Reply, Proofread" />
            <StatCard label="Active users" value={stats.activeUsers ?? 0} note="Used at least once" />
            <StatCard
              label="Failed AI requests"
              value={stats.failedRequests ?? 0}
              note={`${stats.failedRate ?? 0}% of requests`}
              noteClass="text-danger"
            />
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_352px]">
            <Card>
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-base font-bold">Messages generated</h2>
                <span className="text-xs text-ink-muted">{RANGE_TEXT[range]}</span>
              </div>
              {daily.length && daily.some((item) => item.count > 0) ? (
                <BarChart data={daily} />
              ) : (
                <p className="py-16 text-center text-sm text-ink-muted">No AI requests in this period yet.</p>
              )}
            </Card>

            <Card className="flex flex-col">
              <h2 className="text-base font-bold">Feature usage</h2>
              <div className="mt-5 flex flex-col gap-5">
                {usageRows.map(([name, count]) => {
                  const percent = usageTotal ? Math.round((count / usageTotal) * 100) : 0;
                  return (
                    <div key={name}>
                      <div className="flex justify-between text-[13px]">
                        <span className="font-medium">{name}</span>
                        <span className="tabular-nums text-ink-muted">{percent}%</span>
                      </div>
                      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-neutral">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-auto rounded-[10px] bg-page px-3 py-2.5 pt-2.5 text-xs leading-relaxed text-ink-2">
                Admins see counts only. Message content stays private to each user.
              </p>
            </Card>
          </div>
        </>
      )}

      <Card id="users" className="mt-6 scroll-mt-20">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold">Users</h2>
          <div className="relative w-full sm:w-[280px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
            <label htmlFor="user-search" className="sr-only">
              Search by name or email
            </label>
            <input
              id="user-search"
              type="search"
              placeholder="Search by name or email"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="h-10 w-full rounded-[10px] border border-line-input pl-9 pr-3 text-[13px] placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            />
          </div>
        </div>

        {usersLoading ? (
          <Loader text="Loading users..." />
        ) : usersError ? (
          <div className="py-10 text-center">
            <p className="text-sm text-danger">{usersError}</p>
            <Button variant="secondary" className="mt-4" onClick={loadUsers}>
              Try again
            </Button>
          </div>
        ) : users.length === 0 ? (
          <EmptyState icon={Users} title={debouncedSearch ? 'No users found' : 'No users yet'} />
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-line text-ink-muted">
                  <th className="py-3 pr-4 font-semibold">Name</th>
                  <th className="py-3 pr-4 font-semibold">Email</th>
                  <th className="py-3 pr-4 font-semibold">Joined</th>
                  <th className="py-3 pr-4 text-right font-semibold">Messages</th>
                  <th className="py-3 pr-4 font-semibold">Status</th>
                  <th className="py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((item) => {
                  const blocked = item.status === 'blocked';
                  const isMe = item._id === myId;
                  const isAdminUser = item.role === 'admin';
                  return (
                    <tr key={item._id} className="border-b border-neutral last:border-0">
                      <td className="py-3 pr-4 text-sm font-semibold">
                        {item.fullName}
                        {isAdminUser && <span className="ml-2 text-xs font-medium text-ink-muted">(admin)</span>}
                      </td>
                      <td className="py-3 pr-4 text-ink-2">{item.email}</td>
                      <td className="py-3 pr-4 text-ink-2">{fullDate(item.createdAt)}</td>
                      <td className="py-3 pr-4 text-right tabular-nums">{item.messageCount ?? 0}</td>
                      <td className="py-3 pr-4">
                        <Badge tone={blocked ? 'danger' : 'success'}>{blocked ? 'Blocked' : 'Active'}</Badge>
                      </td>
                      <td className="py-2 text-right">
                        {isMe || isAdminUser ? (
                          <span className="text-xs text-ink-muted">—</span>
                        ) : (
                          <div className="flex justify-end gap-2">
                            {blocked ? (
                              <Button size="sm" variant="secondary" loading={unblockingId === item._id} onClick={() => handleUnblock(item)}>
                                Unblock
                              </Button>
                            ) : (
                              <Button size="sm" variant="secondary" onClick={() => setAction({ type: 'block', user: item })}>
                                Block
                              </Button>
                            )}
                            <Button size="sm" variant="danger" onClick={() => setAction({ type: 'delete', user: item })}>
                              Delete
                            </Button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <ConfirmDialog
        open={Boolean(action)}
        title={action?.type === 'delete' ? 'Delete this user?' : 'Block this user?'}
        message={
          action?.type === 'delete'
            ? `${action?.user.fullName} and all of their drafts will be deleted permanently.`
            : `${action?.user.fullName} will not be able to log in until you unblock them.`
        }
        confirmText={action?.type === 'delete' ? 'Delete user' : 'Block user'}
        loading={working}
        onConfirm={confirmAction}
        onCancel={() => setAction(null)}
      />
    </>
  );
}
