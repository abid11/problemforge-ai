import { useEffect, useState } from 'react';
import {
  Check,
  CreditCard,
  FolderOpen,
  LayoutDashboard,
  LogOut,
  Search,
  Settings,
  Trash2,
} from 'lucide-react';
import type { PublicUser, SavedWorksheet, TopicId } from '../types/worksheet.ts';
import { getTopicMeta } from '../lib/engine.ts';

interface UserPanelViewProps {
  authToken: string | null;
  currentUser: PublicUser | null;
  onAuthSuccess: (token: string, user: PublicUser) => void;
  onUserUpdated: (user: PublicUser) => void;
  onLogout: () => void;
  onOpenWorksheet: (sheet: SavedWorksheet) => void;
  onGoToGenerator: () => void;
}

interface RecentEvent {
  topics: TopicId[];
  customTopic?: string;
  level: string;
  questionCount: number;
  aiContextualized: boolean;
  createdAt: string;
}

export function UserPanelView({
  authToken,
  currentUser,
  onAuthSuccess,
  onUserUpdated,
  onLogout,
  onOpenWorksheet,
  onGoToGenerator,
}: UserPanelViewProps) {
  // Auth form state
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [schoolInput, setSchoolInput] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  // Signed-in workspace state
  const [tab, setTab] = useState<'overview' | 'library' | 'profile' | 'plan'>('overview');
  const [savedSheets, setSavedSheets] = useState<SavedWorksheet[]>([]);
  const [recentEvents, setRecentEvents] = useState<RecentEvent[]>([]);
  const [loadingOverview, setLoadingOverview] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Profile edit state
  const [profileName, setProfileName] = useState(currentUser?.name ?? '');
  const [profileTeacherTitle, setProfileTeacherTitle] = useState(currentUser?.teacherTitle ?? '');
  const [profileSchool, setProfileSchool] = useState(currentUser?.schoolName ?? '');
  const [profileMsg, setProfileMsg] = useState('');
  const [planMsg, setPlanMsg] = useState('');

  useEffect(() => {
    if (currentUser) {
      setProfileName(currentUser.name);
      setProfileTeacherTitle(currentUser.teacherTitle);
      setProfileSchool(currentUser.schoolName);
    }
  }, [currentUser]);

  const loadUserOverview = async (token: string) => {
    setLoadingOverview(true);
    try {
      const res = await fetch('/api/user/overview', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const data = (await res.json()) as {
        user?: PublicUser;
        savedWorksheets?: SavedWorksheet[];
        recentEvents?: RecentEvent[];
      };
      if (data.user) onUserUpdated(data.user);
      setSavedSheets(data.savedWorksheets ?? []);
      setRecentEvents(data.recentEvents ?? []);
    } finally {
      setLoadingOverview(false);
    }
  };

  useEffect(() => {
    if (authToken && currentUser) {
      loadUserOverview(authToken);
    }
  }, [authToken]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      const endpoint = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const body =
        authMode === 'login'
          ? { email, password }
          : { name, email, password, schoolName: schoolInput };
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        token?: string;
        user?: PublicUser;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.token || !data.user) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      onAuthSuccess(data.token, data.user);
      setPassword('');
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    setProfileMsg('');
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          name: profileName,
          teacherTitle: profileTeacherTitle,
          schoolName: profileSchool,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; user?: PublicUser; error?: string };
      if (!res.ok || !data.user) {
        setProfileMsg(data.error || 'Could not update profile.');
        return;
      }
      onUserUpdated(data.user);
      setProfileMsg('Profile and default worksheet branding saved.');
      setTimeout(() => setProfileMsg(''), 3000);
    } catch {
      setProfileMsg('Network error updating profile.');
    }
  };

  const handleStartTrial = async () => {
    if (!authToken) return;
    setPlanMsg('');
    try {
      const res = await fetch('/api/user/start-trial', {
        method: 'POST',
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const data = (await res.json()) as { ok?: boolean; user?: PublicUser; error?: string };
      if (!res.ok || !data.user) {
        setPlanMsg(data.error || 'Unable to activate trial.');
        return;
      }
      onUserUpdated(data.user);
      setPlanMsg('Teacher Pro trial activated on your account.');
    } catch {
      setPlanMsg('Network error activating trial.');
    }
  };

  const handleDeleteSheet = async (id: string) => {
    if (!authToken) return;
    const res = await fetch(`/api/worksheets/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (res.ok) {
      setSavedSheets((prev) => prev.filter((s) => s.id !== id));
    }
  };

  // Signed-out Auth Gate
  if (!authToken || !currentUser) {
    return (
      <div className="max-w-md mx-auto px-4 py-14">
        <div className="bg-white border border-slate-200 rounded-xl p-8">
          <p className="text-xs font-medium text-blue-800 mb-1">Teacher & Tutor Account</p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">
            {authMode === 'login' ? 'Sign in to your User Panel' : 'Create your Teacher Account'}
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            Save worksheets to your cloud library, manage your school branding, and track monthly sheets.
          </p>

          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg mt-6">
            <button
              type="button"
              onClick={() => {
                setAuthMode('login');
                setAuthError('');
              }}
              className={`py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                authMode === 'login' ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-600'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('register');
                setAuthError('');
              }}
              className={`py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                authMode === 'register' ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-600'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="mt-5 space-y-3.5">
            {authMode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ms. Sarah Patel"
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    School or Tutoring Studio (optional)
                  </label>
                  <input
                    type="text"
                    value={schoolInput}
                    onChange={(e) => setSchoolInput(e.target.value)}
                    placeholder="Oakridge High School"
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="teacher@school.edu"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Password</label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
              {authBusy
                ? 'Please wait...'
                : authMode === 'login'
                  ? 'Sign In'
                  : 'Create Free Account'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filteredSheets = savedSheets.filter((s) => {
    const q = searchQuery.trim().toLowerCase();
    return !q || s.title.toLowerCase().includes(q) || s.topicLabel.toLowerCase().includes(q);
  });

  const quotaRemaining =
    currentUser.plan === 'pro' || currentUser.role === 'admin'
      ? 'Unlimited'
      : `${Math.max(0, 5 - currentUser.worksheetsThisMonth)} of 5 left`;

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Sidebar Navigation (240px–280px equivalent) */}
        <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-4 space-y-5">
          <div className="border-b border-slate-100 pb-4">
            <p className="text-sm font-semibold text-slate-950 truncate">{currentUser.name}</p>
            <p className="text-xs text-slate-500 truncate mt-0.5">{currentUser.email}</p>
            <p className="text-xs font-medium text-blue-800 mt-2">
              {currentUser.plan === 'pro' ? 'Pro Plan · Unlimited' : 'Free Plan · 5 sheets/mo'}
            </p>
          </div>

          <nav className="space-y-1">
            {(
              [
                { id: 'overview', label: 'Overview', icon: LayoutDashboard },
                { id: 'library', label: `Saved Library (${savedSheets.length})`, icon: FolderOpen },
                { id: 'profile', label: 'Branding & Profile', icon: Settings },
                { id: 'plan', label: 'Plan & Usage', icon: CreditCard },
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

        {/* Main Content Area */}
        <main className="lg:col-span-9 space-y-6">
          {/* Top Breadcrumb Bar */}
          <div className="bg-white border border-slate-200 rounded-xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-slate-500">User Panel / {tab.charAt(0).toUpperCase() + tab.slice(1)}</p>
              <h1 className="text-xl font-bold text-slate-950 mt-0.5">
                {tab === 'overview' && 'Teacher Workspace Overview'}
                {tab === 'library' && 'Saved Worksheet Library'}
                {tab === 'profile' && 'Worksheet Branding & Profile'}
                {tab === 'plan' && 'Subscription & Monthly Quota'}
              </h1>
            </div>
            <button
              type="button"
              onClick={onGoToGenerator}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              New Worksheet
            </button>
          </div>

          {tab === 'overview' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">Monthly Allowance</p>
                  <p className="text-2xl font-bold text-slate-950 mt-1.5 tabular-nums">
                    {quotaRemaining}
                  </p>
                  <p className="text-xs text-slate-500 mt-1 tabular-nums">
                    Used {currentUser.worksheetsThisMonth} this month ({currentUser.usageMonth})
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">Saved Worksheets</p>
                  <p className="text-2xl font-bold text-slate-950 mt-1.5 tabular-nums">
                    {savedSheets.length}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Ready for instant reprint</p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">Total Created</p>
                  <p className="text-2xl font-bold text-slate-950 mt-1.5 tabular-nums">
                    {currentUser.totalWorksheetsCreated}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Lifetime sheets generated</p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h2 className="text-base font-semibold text-slate-950 mb-4">Recent Activity</h2>
                {loadingOverview ? (
                  <p className="text-xs text-slate-500 py-4">Loading activity...</p>
                ) : recentEvents.length === 0 ? (
                  <div className="py-6 text-center space-y-2">
                    <p className="text-sm text-slate-600">No worksheets generated under this account yet.</p>
                    <button
                      type="button"
                      onClick={onGoToGenerator}
                      className="text-xs font-semibold text-blue-800 hover:underline cursor-pointer"
                    >
                      Generate your first worksheet →
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500">
                          <th className="py-2.5 font-medium">Topics</th>
                          <th className="py-2.5 font-medium">Mode</th>
                          <th className="py-2.5 font-medium text-right">Questions</th>
                          <th className="py-2.5 font-medium text-right">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {recentEvents.map((ev, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/80">
                            <td className="py-2.5 font-medium text-slate-800">
                              {ev.customTopic
                                ? `Custom: ${ev.customTopic}`
                                : ev.topics.map((t) => getTopicMeta(t).label).join(', ')}
                            </td>
                            <td className="py-2.5 text-slate-600">{ev.level}</td>
                            <td className="py-2.5 text-right font-mono-math tabular-nums text-slate-700">
                              {ev.questionCount}
                            </td>
                            <td className="py-2.5 text-right tabular-nums text-slate-500">
                              {new Date(ev.createdAt).toLocaleDateString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}

          {tab === 'library' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search saved sheets..."
                    className="pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800 w-64"
                  />
                </div>
                <span className="text-xs text-slate-500 tabular-nums">
                  {filteredSheets.length} worksheets
                </span>
              </div>

              {filteredSheets.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <p className="text-sm font-medium text-slate-800">Your cloud library is empty</p>
                  <p className="text-xs text-slate-500">
                    Click Save Sheet in the Generator while signed in to store sheets in your account.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-2.5 font-medium">Title</th>
                        <th className="py-2.5 font-medium">Topic</th>
                        <th className="py-2.5 font-medium text-right">Questions</th>
                        <th className="py-2.5 font-medium text-right">Saved</th>
                        <th className="py-2.5 font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredSheets.map((sheet) => (
                        <tr key={sheet.id} className="hover:bg-slate-50/80">
                          <td className="py-3 font-semibold text-slate-900">{sheet.title}</td>
                          <td className="py-3 text-slate-600">{sheet.topicLabel}</td>
                          <td className="py-3 text-right font-mono-math tabular-nums">
                            {sheet.questionCount}
                          </td>
                          <td className="py-3 text-right tabular-nums text-slate-500">
                            {new Date(sheet.createdAt).toLocaleDateString()}
                          </td>
                          <td className="py-3 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onOpenWorksheet(sheet)}
                                className="px-2.5 py-1 text-xs font-semibold text-blue-800 hover:bg-blue-50 rounded cursor-pointer"
                              >
                                Open
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteSheet(sheet.id)}
                                aria-label={`Delete ${sheet.title}`}
                                className="p-1 text-slate-400 hover:text-red-700 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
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

          {tab === 'profile' && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 max-w-xl">
              <h2 className="text-base font-semibold text-slate-950 mb-1">
                Default Worksheet Header Branding
              </h2>
              <p className="text-xs text-slate-500 mb-5">
                These details automatically pre-fill the Teacher and School lines on new worksheets.
              </p>

              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Teacher Header Label (printed on sheets)
                  </label>
                  <input
                    type="text"
                    value={profileTeacherTitle}
                    onChange={(e) => setProfileTeacherTitle(e.target.value)}
                    placeholder="Mr. Aabid · GCSE Maths"
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    School or Tutoring Studio
                  </label>
                  <input
                    type="text"
                    value={profileSchool}
                    onChange={(e) => setProfileSchool(e.target.value)}
                    placeholder="Northgate Academy"
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                  />
                </div>

                {profileMsg && (
                  <p className="text-xs font-medium text-emerald-700">{profileMsg}</p>
                )}

                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors cursor-pointer"
                >
                  Save Profile
                </button>
              </form>
            </div>
          )}

          {tab === 'plan' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex items-baseline justify-between">
                  <h2 className="text-base font-semibold text-slate-950">Current Plan</h2>
                  <span className="text-xs font-semibold text-blue-800 uppercase">
                    {currentUser.plan}
                  </span>
                </div>
                <p className="text-sm text-slate-600">
                  {currentUser.plan === 'pro'
                    ? 'You have unlimited worksheet generation, all-3-levels packets, Version A/B anti-copying sheets, and unwatermarked PDFs.'
                    : 'Your Free plan includes 5 worksheets per month across all 36 STEM topics with verified answer keys.'}
                </p>
                <div className="border-t border-slate-100 pt-3 text-xs text-slate-600 tabular-nums">
                  Monthly usage: {currentUser.worksheetsThisMonth} /{' '}
                  {currentUser.plan === 'pro' ? '∞' : '5'} worksheets
                </div>
              </div>

              <div className="bg-white border border-blue-800 rounded-xl p-6 space-y-4">
                <h2 className="text-base font-semibold text-slate-950">Teacher Pro ($7/mo · $59/yr)</h2>
                <ul className="space-y-2 text-xs text-slate-700">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-800 shrink-0" />
                    <span>Unlimited monthly worksheets & cloud library</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-800 shrink-0" />
                    <span>Zero footer watermark on printed student sheets</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-800 shrink-0" />
                    <span>AI word-problem contextualization & Version A/B pairs</span>
                  </li>
                </ul>

                {currentUser.plan === 'free' && (
                  <button
                    type="button"
                    onClick={handleStartTrial}
                    className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors cursor-pointer"
                  >
                    Activate Teacher Pro Trial
                  </button>
                )}
                {planMsg && <p className="text-xs font-medium text-emerald-700">{planMsg}</p>}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
