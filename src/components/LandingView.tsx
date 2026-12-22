import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Printer,
  RotateCw,
} from 'lucide-react';
import {
  generateSingleQuestion,
  generateWorksheetQuestions,
  getTopicMeta,
} from '../lib/engine.ts';
import type {
  DifficultyLevel,
  GeneratedQuestion,
  Subject,
  TopicId,
} from '../types/worksheet.ts';
import { WorksheetSheet } from './WorksheetSheet.tsx';

interface LandingViewProps {
  onOpenGenerator: (topic?: TopicId, level?: DifficultyLevel) => void;
  onOpenTopics: () => void;
}

const SUBJECT_LABELS: Record<Subject, string> = {
  math: 'Mathematics',
  physics: 'Physics',
  chemistry: 'Chemistry',
  biology: 'Biology',
  computer: 'Computer Science',
};

const DEMO_TOPICS: Array<{ id: TopicId; label: string }> = [
  { id: 'linear_equations', label: 'Linear Equations' },
  { id: 'forces', label: 'Forces (F = ma)' },
  { id: 'atomic_structure', label: 'Atomic Structure' },
  { id: 'genetics_punnett', label: 'Punnett Squares' },
  { id: 'logic_gates', label: 'Logic Gates' },
];

const DIFFERENTIATION_LEVELS: Array<{ id: DifficultyLevel; label: string }> = [
  { id: 'support', label: 'Support' },
  { id: 'core', label: 'Core' },
  { id: 'challenge', label: 'Challenge' },
];

export function LandingView({ onOpenGenerator, onOpenTopics }: LandingViewProps) {
  const [demoTopic, setDemoTopic] = useState<TopicId>('linear_equations');
  const [demoLevel, setDemoLevel] = useState<DifficultyLevel>('core');
  const [demoQuestions, setDemoQuestions] = useState<GeneratedQuestion[]>(() =>
    generateWorksheetQuestions('linear_equations', 'core', 4)
  );
  const [showDemoAnswers, setShowDemoAnswers] = useState<boolean>(true);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [heroImgFailed, setHeroImgFailed] = useState<boolean>(false);

  // Waitlist state
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistRole, setWaitlistRole] = useState('Secondary Teacher');
  const [waitlistStatus, setWaitlistStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [waitlistMessage, setWaitlistMessage] = useState('');

  const updateDemo = (nextTopic: TopicId, nextLevel: DifficultyLevel) => {
    setDemoTopic(nextTopic);
    setDemoLevel(nextLevel);
    setDemoQuestions(generateWorksheetQuestions(nextTopic, nextLevel, 4));
  };

  const handleDemoRegenerate = (
    _sectionIdx: number,
    _sectionLevel: DifficultyLevel,
    questionId: string
  ) => {
    setDemoQuestions((prev) =>
      prev.map((q) => (q.id === questionId ? generateSingleQuestion(demoTopic, demoLevel) : q))
    );
  };

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = waitlistEmail.trim().toLowerCase();
    if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(trimmed)) {
      setWaitlistStatus('error');
      setWaitlistMessage('Enter a valid email address.');
      return;
    }

    setWaitlistStatus('submitting');
    setWaitlistMessage('');
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed, role: waitlistRole }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        alreadyJoined?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setWaitlistStatus('error');
        setWaitlistMessage(data.error || 'Could not save your email right now.');
        return;
      }
      setWaitlistStatus('success');
      setWaitlistMessage(
        data.alreadyJoined
          ? 'You are already on the founding launch list.'
          : 'You are on the founding launch list ($39/yr rate reserved).'
      );
      setWaitlistEmail('');
    } catch {
      setWaitlistStatus('error');
      setWaitlistMessage('Network error while joining the waitlist.');
    }
  };

  const demoMeta = getTopicMeta(demoTopic);

  return (
    <div className="space-y-20 pb-20">
      {/* 1. Hero Section */}
      <section className="no-print max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div className="space-y-6">
              <p className="text-xs font-medium text-slate-500">
                Grades 6–12 STEM · Math, Physics, Chemistry, Biology & CS · 36 Verified Topics
              </p>
              <h1
                className="font-display font-bold tracking-tight text-slate-950 text-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
              >
                Printable STEM worksheets in 60 seconds. Answer key included. Always correct.
              </h1>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-xl">
                Stop checking AI calculations by hand. ProblemForge generates randomized Math,
                Physics, Chemistry, Biology, and Computer Science worksheets, step-by-step
                solutions, and three difficulty levels from a code-verified engine.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenGenerator()}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-800 hover:bg-blue-900 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Open Worksheet Generator</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#live-demo"
                  className="inline-flex items-center px-5 py-3 text-sm font-medium text-slate-700 hover:text-slate-950 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Try Live Demo
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 mt-8 border-t border-slate-200">
              <div>
                <p className="text-xl font-bold text-slate-950 tabular-nums">36</p>
                <p className="text-xs text-slate-500 mt-0.5">Verified STEM topics</p>
              </div>
              <div>
                <p className="text-xl font-bold text-slate-950 tabular-nums">5 Subjects</p>
                <p className="text-xs text-slate-500 mt-0.5">Math, Phys, Chem, Bio, CS</p>
              </div>
              <div>
                <p className="text-xl font-bold text-slate-950 tabular-nums">100%</p>
                <p className="text-xs text-slate-500 mt-0.5">Code-computed keys</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!heroImgFailed ? (
                <img
                  src="/src/assets/images/hero_worksheet_studio_1797433086791.jpg"
                  alt="Printed STEM worksheets beside a brass compass and laptop on an educator desk"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100">
                  <p className="font-display font-semibold text-slate-900 text-lg">
                    Classroom-Ready STEM Sheets
                  </p>
                  <p className="text-sm text-slate-600 mt-2 max-w-sm">
                    Clean typography, exact diagrams, and step-by-step teacher solutions.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Live Embedded Interactive Demo */}
      <section id="live-demo" className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="no-print flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-blue-800 mb-1">Interactive Demo</p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-950">
              Test the verified question engine
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Switch topics or difficulty levels below, regenerate any question, or print the sample sheet.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenGenerator(demoTopic, demoLevel)}
            className="text-sm font-medium text-blue-800 hover:text-blue-950 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Open all 36 topics in full generator</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Demo Controls Toolbar */}
        <div className="no-print bg-white border border-slate-200 rounded-xl p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {DEMO_TOPICS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => updateDemo(t.id, demoLevel)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    demoTopic === t.id
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {DIFFERENTIATION_LEVELS.map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => updateDemo(demoTopic, lvl.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    demoLevel === lvl.id
                      ? 'bg-white text-blue-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowDemoAnswers((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showDemoAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showDemoAnswers ? 'Hide Key' : 'Show Key'}</span>
            </button>

            <button
              type="button"
              onClick={() => updateDemo(demoTopic, demoLevel)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Fresh Set</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Sample</span>
            </button>
          </div>
        </div>

        {/* Live Printable Sheet */}
        <WorksheetSheet
          title={`${demoMeta.label} — Sample Practice`}
          topicLabel={demoMeta.label}
          subjectLabel={SUBJECT_LABELS[demoMeta.subject]}
          showStudentFields={true}
          showDiagrams={true}
          showAnswers={showDemoAnswers}
          compact={true}
          sections={[
            {
              level: demoLevel,
              title: demoLevel,
              questions: demoQuestions,
            },
          ]}
          onRegenerateQuestion={handleDemoRegenerate}
        />
      </section>

      {/* 3. Why Teachers Switch (Asymmetric Bento Grid) */}
      <section className="no-print max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-medium text-blue-800 mb-1">Why Teachers Switch</p>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-950 text-balance">
            Built for secondary STEM classrooms, not generic lesson fluff
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-2 bg-white border border-slate-200 rounded-xl p-7">
            <h3 className="text-lg font-semibold text-slate-950">
              01. Answers computed in code, never guessed
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mt-2 max-w-2xl">
              Generic AI chatbots still drop negative signs, misbalance stoichiometry, and invent
              impossible Punnett ratios. ProblemForge computes every equation, mole ratio,
              circuit, and logic table deterministically in code.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <h3 className="text-lg font-semibold text-slate-950">
              02. Three levels in one click
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mt-2">
              Generate Support, Core, and Challenge versions of the exact same topic—or paired
              Version A &amp; B anti-copying sheets—in one printable packet.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <h3 className="text-lg font-semibold text-slate-950">
              03. Exact-number SVG diagrams
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mt-2">
              Triangles, parabolas, circuits, Bohr electron shells, Punnett squares, trophic
              pyramids, and Boolean logic gates render directly from live problem values.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <h3 className="text-lg font-semibold text-slate-950">
              04. Fresh numbers per question
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mt-2">
              Need an anti-copying retest or extra homework set? Click New numbers on any
              individual question without rebuilding the whole sheet.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-7">
            <h3 className="text-lg font-semibold text-slate-950">
              05. Tutor & school header branding
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mt-2">
              Save your school branding and worksheets in your teacher account, toggle 2-column
              compact print, or export CSV and Markdown anytime.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between bg-slate-100/80 border border-slate-200 rounded-xl px-6 py-4">
          <p className="text-sm text-slate-700">
            Browse all 36 curriculum topics across Mathematics, Physics, Chemistry, Biology, and Computer Science.
          </p>
          <button
            type="button"
            onClick={onOpenTopics}
            className="text-sm font-semibold text-blue-800 hover:text-blue-950 whitespace-nowrap shrink-0 cursor-pointer ml-4"
          >
            Explore 36 Topics →
          </button>
        </div>
      </section>

      {/* 4. Pricing Section */}
      <section id="pricing" className="no-print max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-blue-800 mb-1">Simple Pricing</p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-950">
              Less than one coffee a month
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                billingCycle === 'annual'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Annual · Save 30%
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Free Tier */}
          <div className="bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-950">Free</h3>
              <p className="text-sm text-slate-600 mt-1">
                Try the verified engine for weekly homework or tutoring prep.
              </p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-3xl font-bold text-slate-950 tabular-nums">$0</span>
                <span className="text-sm text-slate-500">/ month</span>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {[
                  '5 worksheets per month',
                  'All 36 STEM topics across 5 subjects',
                  'Code-verified answer keys & solutions',
                  'Print & Save-as-PDF export',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onOpenGenerator()}
              className="mt-8 w-full py-2.5 px-4 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              Start Generating Free
            </button>
          </div>

          {/* Pro Tier */}
          <div className="bg-white border border-blue-800 rounded-xl p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-slate-950">Pro Teacher & Tutor</h3>
                <span className="text-xs font-medium text-blue-800">
                  Founding offer: $39/yr
                </span>
              </div>
              <p className="text-sm text-slate-600 mt-1">
                Built for daily classroom differentiation and independent tutors.
              </p>
              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="text-3xl font-bold text-slate-950 tabular-nums">
                  {billingCycle === 'monthly' ? '$7' : '$59'}
                </span>
                <span className="text-sm text-slate-500">
                  {billingCycle === 'monthly' ? '/ month' : '/ year'}
                </span>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {[
                  'Unlimited worksheets & saved library',
                  'One-click All 3 Levels differentiated packets',
                  'AI word-problem contexts (verified in code)',
                  'Custom teacher & school header without watermark',
                  'Per-question instant regeneration',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-blue-800 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#waitlist"
              className="mt-8 w-full py-2.5 px-4 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors text-center block"
            >
              Lock In Founding Rate ($39/yr)
            </a>
          </div>
        </div>
      </section>

      {/* 5. Launch Waitlist */}
      <section id="waitlist" className="no-print max-w-3xl mx-auto px-4 sm:px-6">
        <div className="bg-white border border-slate-200 rounded-xl p-8 md:p-10">
          <p className="text-xs font-medium text-blue-800 mb-1">Founding Launch List</p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">
            Reserve the $39/yr founding teacher rate
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            First 100 teachers and tutors get full Pro access for $39/year (normally $59/yr)
            plus priority topic requests.
          </p>

          <form onSubmit={handleWaitlistSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-3">
            <input
              type="email"
              value={waitlistEmail}
              onChange={(e) => setWaitlistEmail(e.target.value)}
              placeholder="teacher@school.edu"
              aria-label="Email address"
              required
              className="sm:col-span-5 px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
            />
            <select
              value={waitlistRole}
              onChange={(e) => setWaitlistRole(e.target.value)}
              aria-label="Your role"
              className="sm:col-span-4 px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
            >
              <option value="Secondary Teacher">Secondary Teacher</option>
              <option value="Online Tutor">Online Tutor</option>
              <option value="Homeschool Parent">Homeschool Parent</option>
              <option value="Department Head">Department Head</option>
            </select>
            <button
              type="submit"
              disabled={waitlistStatus === 'submitting'}
              className="sm:col-span-3 px-4 py-2.5 text-sm font-semibold text-white bg-blue-800 hover:bg-blue-900 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              {waitlistStatus === 'submitting' ? 'Saving...' : 'Join Waitlist'}
            </button>
          </form>

          {waitlistMessage && (
            <p
              className={`mt-3 text-sm font-medium ${
                waitlistStatus === 'error' ? 'text-red-700' : 'text-emerald-700'
              }`}
            >
              {waitlistMessage}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
