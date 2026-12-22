import { useEffect, useState } from 'react';
import {
  ArrowRight,
  FolderOpen,
  Search,
  Trash2,
} from 'lucide-react';
import type { PublicUser, SavedWorksheet } from '../types/worksheet.ts';

interface LibraryViewProps {
  authToken: string | null;
  currentUser: PublicUser | null;
  onOpenWorksheet: (sheet: SavedWorksheet) => void;
  onGoToGenerator: () => void;
  onOpenUserPanel: () => void;
}

const LIBRARY_STORAGE_KEY = 'problemforge_library_v1';

const SUBJECT_BADGE_LABELS: Record<SavedWorksheet['subject'], string> = {
  math: 'Mathematics',
  physics: 'Physics',
  chemistry: 'Chemistry',
  biology: 'Biology',
  computer: 'Computer Science',
  mixed: 'Mixed Exam',
  custom: 'Custom Topic',
};

export function LibraryView({
  authToken,
  currentUser,
  onOpenWorksheet,
  onGoToGenerator,
  onOpenUserPanel,
}: LibraryViewProps) {
  const [sheets, setSheets] = useState<SavedWorksheet[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<'all' | SavedWorksheet['subject']>('all');

  useEffect(() => {
    if (authToken) {
      setLoading(true);
      fetch('/api/worksheets', {
        headers: { Authorization: `Bearer ${authToken}` },
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { worksheets?: SavedWorksheet[] } | null) => {
          setSheets(data?.worksheets ?? []);
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    } else {
      try {
        const raw = localStorage.getItem(LIBRARY_STORAGE_KEY);
        setSheets(raw ? (JSON.parse(raw) as SavedWorksheet[]) : []);
      } catch {
        setSheets([]);
      }
    }
  }, [authToken]);

  const handleDelete = async (id: string) => {
    if (authToken) {
      try {
        const res = await fetch(`/api/worksheets/${encodeURIComponent(id)}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${authToken}` },
        });
        const data = (await res.json()) as { worksheets?: SavedWorksheet[] };
        if (res.ok && data.worksheets) {
          setSheets(data.worksheets);
          return;
        }
      } catch {}
    }

    const next = sheets.filter((s) => s.id !== id);
    setSheets(next);
    localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(next));
  };

  const filtered = sheets.filter((s) => {
    const matchesSubj = subjectFilter === 'all' || s.subject === subjectFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.topicLabel.toLowerCase().includes(q) ||
      (s.teacherName || '').toLowerCase().includes(q) ||
      (s.schoolName || '').toLowerCase().includes(q);
    return matchesSubj && matchesQuery;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-medium text-blue-800 mb-1">
            {currentUser ? `Cloud Library · ${currentUser.name}` : 'Saved Worksheets · Browser Storage'}
          </p>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-950">
            Worksheet Library
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            Reopen, print, or export any worksheet you saved from the Generator.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!currentUser && (
            <button
              type="button"
              onClick={onOpenUserPanel}
              className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign In to Sync Cloud Library
            </button>
          )}
          <button
            type="button"
            onClick={onGoToGenerator}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>New Worksheet</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'math', label: 'Math' },
              { id: 'physics', label: 'Physics' },
              { id: 'chemistry', label: 'Chem' },
              { id: 'biology', label: 'Bio' },
              { id: 'computer', label: 'CS' },
              { id: 'mixed', label: 'Mixed' },
              { id: 'custom', label: 'Custom' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubjectFilter(tab.id)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subjectFilter === tab.id
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved worksheets..."
            aria-label="Search saved worksheets"
            className="pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800 w-64"
          />
        </div>
      </div>

      {/* Library Content */}
      {loading ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-sm text-slate-500">
          Loading saved worksheets...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
          <FolderOpen className="w-8 h-8 text-slate-400 mx-auto" />
          <h2 className="text-base font-semibold text-slate-950">
            {sheets.length === 0 ? 'No saved worksheets yet' : 'No matching worksheets'}
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            {sheets.length === 0
              ? 'Generate any worksheet and click Save Sheet in the Generator to store it here for instant reprinting.'
              : 'Try clearing your search or switching subject filters.'}
          </p>
          {sheets.length === 0 && (
            <button
              type="button"
              onClick={onGoToGenerator}
              className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors cursor-pointer"
            >
              <span>Create First Worksheet</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((sheet) => (
            <div
              key={sheet.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:border-slate-300 transition-colors"
            >
              <div>
                <p className="text-xs text-slate-500">
                  {SUBJECT_BADGE_LABELS[sheet.subject]} ·{' '}
                  {sheet.level === 'all_levels'
                    ? 'All 3 Levels'
                    : sheet.level === 'variants_ab'
                      ? 'Version A & B'
                      : sheet.level.charAt(0).toUpperCase() + sheet.level.slice(1)}
                </p>
                <h2 className="text-base font-semibold text-slate-950 mt-1.5 line-clamp-2">
                  {sheet.title}
                </h2>
                <p className="text-xs text-slate-600 mt-1">{sheet.topicLabel}</p>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                  <span>{sheet.questionCount} questions</span>
                  <span>{new Date(sheet.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenWorksheet(sheet)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-blue-800 bg-blue-50/70 hover:bg-blue-100/80 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Open Sheet</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(sheet.id)}
                  aria-label={`Delete ${sheet.title}`}
                  className="p-2 text-slate-400 hover:text-red-700 border border-slate-200 hover:border-red-200 rounded-lg transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
