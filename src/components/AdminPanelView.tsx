import { useEffect, useState } from 'react';
import {
  Activity,
  Download,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import type { AdminOverviewData, PublicUser, UserPlan, UserStatus } from '../types/worksheet.ts';
import { getTopicMeta } from '../lib/engine.ts';

interface AdminPanelViewProps {
  authToken: string | null;
  currentUser: PublicUser | null;
  onAdminAuthSuccess: (token: string, user: PublicUser) => void;
  onLogout: () => void;
}

export function AdminPanelView({
  authToken,
  currentUser,
  onAdminAuthSuccess,
  onLogout,
}: AdminPanelViewProps) {
  const [adminStatus, setAdminStatus] = useState<{
    claimed: boolean;
    envConfigured: boolean;
  } | null>(null);

  // Setup / Login form state
  const [setupEmail, setSetupEmail] = useState('admin@problemforgeai.com');
  const [setupPassword, setSetupPassword] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  // Admin dashboard state
  const [tab, setTab] = useState<'overview' | 'users' | 'waitlist' | 'activity'>('overview');
  const [overview, setOverview] = useState<AdminOverviewData | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');

  // Filters
  const [userSearch, setUserSearch] = useState('');
  const [planFilter, setPlanFilter] = useState<'all' | UserPlan>('all');
  const [waitlistSearch, setWaitlistSearch] = useState('');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [pwdUpdateMsg, setPwdUpdateMsg] = useState('');

  const isAdminAuthenticated = Boolean(authToken && currentUser?.role === 'admin');

  const checkAdminStatus = async () => {
    try {
      const res = await fetch('/api/admin/status');
      if (res.ok) {
        const data = (await res.json()) as { claimed: boolean; envConfigured: boolean };
        setAdminStatus(data);
      }
    } catch {}
  };

  const fetchAdminOverview = async (token: string) => {
    setLoading(true);
    setLoadError('');
    try {
      const res = await fetch('/api/admin/overview', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = (await res.json()) as AdminOverviewData & { error?: string };
      if (!res.ok) {
        setLoadError(data.error || 'Could not load admin overview.');
        return;
      }
      setOverview(data);
    } catch {
      setLoadError('Network error loading admin data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAdminStatus();
  }, []);

  useEffect(() => {
    if (isAdminAuthenticated && authToken) {
      fetchAdminOverview(authToken);
    }
  }, [isAdminAuthenticated, authToken]);

  const handleFirstRunSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: setupEmail, password: setupPassword }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        token?: string;
        user?: PublicUser;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.token || !data.user) {
        setAuthError(data.error || 'Could not claim admin setup.');
        return;
      }
      setSetupPassword('');
      onAdminAuthSuccess(data.token, data.user);
      checkAdminStatus();
    } catch {
      setAuthError('Network error during admin setup.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const res = await fetch('/api/auth/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        token?: string;
        user?: PublicUser;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.token || !data.user) {
        setAuthError(data.error || 'Invalid admin credentials.');
        return;
      }
      setLoginPassword('');
      onAdminAuthSuccess(data.token, data.user);
    } catch {
      setAuthError('Network error signing into admin.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleUpdateUser = async (
    userId: string,
    patch: { plan?: UserPlan; status?: UserStatus; resetQuota?: boolean }
  ) => {
    if (!authToken) return;
    const res = await fetch(`/api/admin/users/${encodeURIComponent(userId)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      fetchAdminOverview(authToken);
    }
  };

  const handleDeleteWaitlist = async (email: string) => {
    if (!authToken) return;
    const res = await fetch(`/api/admin/waitlist/${encodeURIComponent(email)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (res.ok) {
      fetchAdminOverview(authToken);
    }
  };

  const handleExportWaitlistCsv = () => {
    if (!overview) return;
    const escape = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const rows = ['Email,Role,JoinedAt'];
    overview.waitlist.forEach((w) => {
      rows.push([escape(w.email), escape(w.role || 'Educator'), escape(w.createdAt)].join(','));
    });
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'problemforge_waitlist.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleChangeAdminPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    setPwdUpdateMsg('');
    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ newPassword: newAdminPassword }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setPwdUpdateMsg(data.error || 'Could not update password.');
        return;
      }
      setNewAdminPassword('');
      setPwdUpdateMsg('Admin password updated.');
      setTimeout(() => setPwdUpdateMsg(''), 3000);
    } catch {
      setPwdUpdateMsg('Network error updating password.');
    }
  };

  // Auth Gate for Admin Panel
  if (!isAdminAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-14">
        <div className="bg-white border border-slate-200 rounded-xl p-8">
          <div className="flex items-center gap-2 text-xs font-medium text-blue-800 mb-1">
            <Lock className="w-3.5 h-3.5" />
            <span>Admin Operations Console</span>
          </div>

          {currentUser && currentUser.role !== 'admin' && (
            <p className="text-xs bg-slate-100 border border-slate-200 rounded-lg px-3 py-2 text-slate-700 mb-4">
              Signed in as {currentUser.email} (teacher account). Sign in with administrator
              credentials below to access the Admin Panel.
            </p>
          )}

          {adminStatus && !adminStatus.claimed ? (
            <>
              <h1 className="text-2xl font-bold tracking-tight text-slate-950">
                Claim First-Run Admin Access
              </h1>
              <p className="text-sm text-slate-600 mt-1.5">
                Set your administrator password once to secure the Admin Panel. You can also
                override this anytime via <span className="font-mono-math text-xs">ADMIN_PASSCODE</span> in Settings → Secrets.
              </p>

              <form onSubmit={handleFirstRunSetup} className="mt-5 space-y-3.5">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Admin Email
                  </label>
                  <input
                    type="email"
                    required
                    value={setupEmail}
                    onChange={(e) => setSetupEmail(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Choose Admin Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={setupPassword}
                    onChange={(e) => setSetupPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                  />
                </div>
                {authError && <p className="text-xs font-medium text-red-700">{authError}</p>}
                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-2.5 px-4 bg-blue-800 hover:bg-blue-900 disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  {authBusy ? 'Claiming Admin...' : 'Claim & Open Admin Panel'}
                </button>
              </form>
            </>
          ) : (
            <>
              <h1 className="text-2xl font-bold tracking-tight text-slate-950">
                Administrator Sign In
              </h1>
              <p className="text-sm text-slate-600 mt-1.5">
                Enter your administrator password or configured server passcode.
              </p>

              <form onSubmit={handleAdminLogin} className="mt-5 space-y-3.5">
                {!adminStatus?.envConfigured && (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Admin Email (optional)
                    </label>
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="admin@problemforgeai.com"
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Admin Password / Passcode
                  </label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                  />
                </div>
                {authError && <p className="text-xs font-medium text-red-700">{authError}</p>}
                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  {authBusy ? 'Verifying...' : 'Sign In to Admin'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    );
  }

  const filteredUsers = (overview?.users ?? []).filter((u) => {
    const matchesPlan = planFilter === 'all' || u.plan === planFilter;
    const q = userSearch.trim().toLowerCase();
    const matchesQuery =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.schoolName.toLowerCase().includes(q);
    return matchesPlan && matchesQuery;
  });

  const filteredWaitlist = (overview?.waitlist ?? []).filter((w) => {
    const q = waitlistSearch.trim().toLowerCase();
    return !q || w.email.toLowerCase().includes(q) || (w.role ?? '').toLowerCase().includes(q);
  });

  const maxTopicCount = overview?.topicBreakdown[0]?.count ?? 1;

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Admin Sidebar */}
        <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-4 space-y-5">
          <div className="border-b border-slate-100 pb-4">
            <p className="text-xs font-medium text-blue-800">Admin Console</p>
            <p className="text-sm font-semibold text-slate-950 truncate mt-1">
              {currentUser?.name || 'Administrator'}
            </p>
            <p className="text-xs text-slate-500 truncate">{currentUser?.email}</p>
          </div>

          <nav className="space-y-1">
            {(
              [
                { id: 'overview', label: 'Metrics & MRR', icon: LayoutDashboard },
                { id: 'users', label: `Users & Plans (${overview?.metrics.totalUsers ?? 0})`, icon: Users },
                { id: 'waitlist', label: `Waitlist (${overview?.metrics.waitlistCount ?? 0})`, icon: Mail },
                { id: 'activity', label: 'Generation Log', icon: Activity },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                    tab === item.id
                      ? 'bg-blue-50 text-blue-800 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={onLogout}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-600 hover:text-red-700 hover:bg-red-50/60 rounded-lg transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Admin Viewport */}
        <main className="lg:col-span-9 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-slate-500">Admin / {tab.charAt(0).toUpperCase() + tab.slice(1)}</p>
              <h1 className="text-xl font-bold text-slate-950 mt-0.5">
                {tab === 'overview' && 'Platform Revenue, Usage & Topic Demand'}
                {tab === 'users' && 'User Accounts & Plan Management'}
                {tab === 'waitlist' && 'Founding Launch Waitlist'}
                {tab === 'activity' && 'Worksheet Generation Log'}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => authToken && fetchAdminOverview(authToken)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>

          {loadError && (
            <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl px-4 py-3 text-xs">
              {loadError}
            </div>
          )}

          {tab === 'overview' && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">Estimated MRR</p>
                  <p className="text-2xl font-bold text-slate-950 mt-1.5 tabular-nums">
                    ${overview?.metrics.estimatedMrrUsd ?? 0}
                  </p>
                  <p className="text-xs text-slate-500 mt-1 tabular-nums">
                    {overview?.metrics.proUsers ?? 0} Pro · {overview?.metrics.freeUsers ?? 0} Free
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">Registered Users</p>
                  <p className="text-2xl font-bold text-slate-950 mt-1.5 tabular-nums">
                    {overview?.metrics.totalUsers ?? 0}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Teacher & tutor accounts</p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">Sheets Generated</p>
                  <p className="text-2xl font-bold text-slate-950 mt-1.5 tabular-nums">
                    {overview?.metrics.totalSheetsGenerated ?? 0}
                  </p>
                  <p className="text-xs text-slate-500 mt-1 tabular-nums">
                    {overview?.metrics.totalQuestionsGenerated ?? 0} questions total
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">Waitlist Leads</p>
                  <p className="text-2xl font-bold text-blue-800 mt-1.5 tabular-nums">
                    {overview?.metrics.waitlistCount ?? 0}
                  </p>
                  <p className="text-xs text-slate-500 mt-1 tabular-nums">
                    {overview?.metrics.savedWorksheetsCount ?? 0} sheets saved
                  </p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h2 className="text-base font-semibold text-slate-950 mb-4">
                  Top Requested Topics
                </h2>
                {!overview || overview.topicBreakdown.length === 0 ? (
                  <p className="text-xs text-slate-500 py-6">
                    No worksheet generation events recorded yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {overview.topicBreakdown.slice(0, 8).map((item) => {
                      const pct = Math.max(8, Math.round((item.count / maxTopicCount) * 100));
                      return (
                        <div key={item.topic} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-800">{item.label}</span>
                            <span className="font-mono-math text-slate-500 tabular-nums">
                              {item.count} sheets
                            </span>
                          </div>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-800 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h2 className="text-base font-semibold text-slate-950">Update Admin Password</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Change your administrator sign-in password anytime.
                </p>
                <form onSubmit={handleChangeAdminPassword} className="mt-4 flex flex-wrap items-center gap-3">
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={newAdminPassword}
                    onChange={(e) => setNewAdminPassword(e.target.value)}
                    placeholder="New password (min 8 characters)"
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800 w-64"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                  >
                    Update Password
                  </button>
                  {pwdUpdateMsg && (
                    <span className="text-xs font-medium text-emerald-700">{pwdUpdateMsg}</span>
                  )}
                </form>
              </div>
            </>
          )}

          {tab === 'users' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Search name, email, school..."
                    className="pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800 w-64"
                  />
                </div>

                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(['all', 'free', 'pro'] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPlanFilter(p)}
                      className={`px-3 py-1 text-xs font-medium rounded-md capitalize cursor-pointer ${
                        planFilter === p ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {filteredUsers.length === 0 ? (
                <p className="text-xs text-slate-500 py-8 text-center">
                  No user accounts match your filter. Teachers can register in the User Panel.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-2.5 font-medium">User</th>
                        <th className="py-2.5 font-medium">Role / Plan</th>
                        <th className="py-2.5 font-medium">Status</th>
                        <th className="py-2.5 font-medium text-right">Month Usage</th>
                        <th className="py-2.5 font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredUsers.map((u) => (
                        <tr key={u.id} className="hover:bg-slate-50/80">
                          <td className="py-3">
                            <p className="font-semibold text-slate-900">{u.name}</p>
                            <p className="text-slate-500">{u.email}</p>
                          </td>
                          <td className="py-3">
                            <span className="font-medium text-slate-800 capitalize">
                              {u.role} · {u.plan}
                            </span>
                          </td>
                          <td className="py-3">
                            <span
                              className={`font-medium capitalize ${
                                u.status === 'active' ? 'text-emerald-700' : 'text-red-700'
                              }`}
                            >
                              {u.status}
                            </span>
                          </td>
                          <td className="py-3 text-right font-mono-math tabular-nums text-slate-700">
                            {u.worksheetsThisMonth} / {u.plan === 'pro' ? '∞' : '5'}
                          </td>
                          <td className="py-3 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateUser(u.id, {
                                    plan: u.plan === 'pro' ? 'free' : 'pro',
                                  })
                                }
                                className="px-2 py-1 text-[11px] font-semibold text-blue-800 hover:bg-blue-50 rounded cursor-pointer"
                              >
                                {u.plan === 'pro' ? 'Set Free' : 'Set Pro'}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleUpdateUser(u.id, { resetQuota: true })}
                                className="px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 rounded cursor-pointer"
                              >
                                Reset Quota
                              </button>
                              {u.id !== currentUser?.id && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleUpdateUser(u.id, {
                                      status: u.status === 'active' ? 'suspended' : 'active',
                                    })
                                  }
                                  className="px-2 py-1 text-[11px] font-medium text-red-700 hover:bg-red-50 rounded cursor-pointer"
                                >
                                  {u.status === 'active' ? 'Suspend' : 'Activate'}
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === 'waitlist' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={waitlistSearch}
                    onChange={(e) => setWaitlistSearch(e.target.value)}
                    placeholder="Filter waitlist emails..."
                    className="pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800 w-64"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleExportWaitlistCsv}
                  disabled={!overview || overview.waitlist.length === 0}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 disabled:opacity-50 rounded-lg cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>

              {filteredWaitlist.length === 0 ? (
                <p className="text-xs text-slate-500 py-8 text-center">No waitlist signups recorded yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-2.5 font-medium">Email</th>
                        <th className="py-2.5 font-medium">Role</th>
                        <th className="py-2.5 font-medium text-right">Joined</th>
                        <th className="py-2.5 font-medium text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredWaitlist.map((w) => (
                        <tr key={w.email} className="hover:bg-slate-50/80">
                          <td className="py-2.5 font-medium text-slate-900">{w.email}</td>
                          <td className="py-2.5 text-slate-600">{w.role || 'Educator'}</td>
                          <td className="py-2.5 text-right tabular-nums text-slate-500">
                            {new Date(w.createdAt).toLocaleDateString()}
                          </td>
                          <td className="py-2.5 text-right">
                            <button
                              type="button"
                              onClick={() => handleDeleteWaitlist(w.email)}
                              aria-label={`Remove ${w.email}`}
                              className="p-1 text-slate-400 hover:text-red-700 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {tab === 'activity' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              {!overview || overview.recentEvents.length === 0 ? (
                <p className="text-xs text-slate-500 py-8 text-center">
                  No generation events recorded yet.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-2.5 font-medium">Topics</th>
                        <th className="py-2.5 font-medium">Mode</th>
                        <th className="py-2.5 font-medium text-right">Questions</th>
                        <th className="py-2.5 font-medium text-right">AI Framing</th>
                        <th className="py-2.5 font-medium text-right">Timestamp</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {overview.recentEvents.map((ev, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/80">
                          <td className="py-2.5 font-medium text-slate-900">
                            {ev.customTopic
                              ? `Custom: ${ev.customTopic}`
                              : ev.topics.map((t) => getTopicMeta(t).label).join(', ')}
                          </td>
                          <td className="py-2.5 text-slate-600">{ev.level}</td>
                          <td className="py-2.5 text-right font-mono-math tabular-nums">
                            {ev.questionCount}
                          </td>
                          <td className="py-2.5 text-right text-slate-600">
                            {ev.aiContextualized ? 'Yes' : 'Standard'}
                          </td>
                          <td className="py-2.5 text-right tabular-nums text-slate-500">
                            {new Date(ev.createdAt).toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
