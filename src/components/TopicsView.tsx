import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { TOPIC_CATALOG } from '../lib/engine.ts';
import type { Subject, TopicId } from '../types/worksheet.ts';

interface TopicsViewProps {
  onSelectTopic: (topic: TopicId) => void;
  onSelectCustomTopic?: (suggestedTopic?: string) => void;
}

const SUBJECT_LABELS: Record<Subject, string> = {
  math: 'Mathematics',
  physics: 'Physics',
  chemistry: 'Chemistry',
  biology: 'Biology',
  computer: 'Computer Science',
};

export function TopicsView({ onSelectTopic, onSelectCustomTopic }: TopicsViewProps) {
  const [subjectFilter, setSubjectFilter] = useState<'all' | Subject>('all');
  const [query, setQuery] = useState('');

  const filtered = TOPIC_CATALOG.filter((item) => {
    const matchesSubject = subjectFilter === 'all' || item.subject === subjectFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.label.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.formulaHint.toLowerCase().includes(q) ||
      SUBJECT_LABELS[item.subject].toLowerCase().includes(q);
    return matchesSubject && matchesQuery;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-xs font-medium text-blue-800 mb-1">Curriculum Directory</p>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-950">
            36 Verified STEM Worksheet Generators
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            Mathematics, Physics, Chemistry, Biology, and Computer Science with Support, Core, and Challenge levels.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(
              [
                { id: 'all', label: 'All (36)' },
                { id: 'math', label: 'Math (15)' },
                { id: 'physics', label: 'Physics (6)' },
                { id: 'chemistry', label: 'Chem (5)' },
                { id: 'biology', label: 'Bio (5)' },
                { id: 'computer', label: 'CS (5)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubjectFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter topics or formulas..."
              aria-label="Filter topics"
              className="pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800 w-56"
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <p className="text-sm text-slate-600">
            No built-in topic matched "{query}".
          </p>
          {onSelectCustomTopic && (
            <button
              type="button"
              onClick={() => onSelectCustomTopic(query.trim())}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors cursor-pointer"
            >
              <span>Generate Custom Worksheet for "{query.trim()}"</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((topic) => (
            <div
              key={topic.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
            >
              <div>
                <p className="text-xs text-slate-500 mb-1.5">
                  {SUBJECT_LABELS[topic.subject]} · {topic.gradeBand}
                </p>
                <h2 className="text-base font-semibold text-slate-950">{topic.label}</h2>
                <p className="text-sm text-slate-600 leading-relaxed mt-2">{topic.summary}</p>
                <p className="font-mono-math text-xs text-slate-700 bg-slate-50 border border-slate-200/80 rounded-md px-2.5 py-1.5 mt-3">
                  {topic.formulaHint}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectTopic(topic.id)}
                className="mt-5 inline-flex items-center justify-between w-full px-3.5 py-2 text-xs font-semibold text-blue-800 bg-blue-50/70 hover:bg-blue-100/80 rounded-lg transition-colors cursor-pointer"
              >
                <span>Generate {topic.label} Sheet</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {onSelectCustomTopic && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-blue-800">Beyond the 36 Saved Topics</p>
            <h2 className="text-base font-semibold text-slate-950 mt-0.5">
              Need Calculus, Organic Chemistry, DNA Replication, or another subject?
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Use Custom Topic mode in the Generator to create printable worksheets, answer keys, and step-by-step solutions for any topic.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectCustomTopic()}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open Custom Topic Builder</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
