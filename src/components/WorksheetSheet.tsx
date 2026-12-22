import { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCw, XCircle } from 'lucide-react';
import type { DifficultyLevel, GeneratedQuestion, WorksheetSection } from '../types/worksheet.ts';
import { DiagramSvg } from './DiagramSvg.tsx';
import { MathText } from './MathText.tsx';

interface WorksheetSheetProps {
  title: string;
  topicLabel: string;
  subjectLabel: string;
  teacherName?: string;
  schoolName?: string;
  timeLimit?: string;
  showStudentFields?: boolean;
  showDiagrams?: boolean;
  showMarks?: boolean;
  showAnswers: boolean;
  showWatermark?: boolean;
  layoutMode?: 'standard' | 'compact_2col';
  interactiveMode?: boolean;
  sections: WorksheetSection[];
  onRegenerateQuestion?: (sectionIndex: number, sectionLevel: DifficultyLevel, questionId: string) => void;
  compact?: boolean;
}

const LEVEL_NAMES: Record<DifficultyLevel, string> = {
  support: 'Support',
  core: 'Core',
  challenge: 'Challenge',
};

function normalizeAnswer(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/^(x=|y=|m=|v=|f=|a=|r=|p=)/i, '');
}

function checkStudentResponse(input: string, expected: string): boolean {
  const cleanIn = normalizeAnswer(input);
  if (!cleanIn) return false;
  const cleanExp = normalizeAnswer(expected);
  if (cleanIn === cleanExp) return true;
  // Also accept matching the core numeric value when units or variable prefix are omitted
  const expStripUnits = cleanExp.replace(/(cm²|cm³|cm|m\/s²|m\/s|km\/h|km|m²|m|kg|pa|j|n|v|a|ω|g\/cm³|\$|°)$/g, '');
  const inStripUnits = cleanIn.replace(/(cm²|cm³|cm|m\/s²|m\/s|km\/h|km|m²|m|kg|pa|j|n|v|a|ω|g\/cm³|\$|°)$/g, '');
  return Boolean(inStripUnits) && inStripUnits === expStripUnits;
}

export function WorksheetSheet({
  title,
  topicLabel,
  subjectLabel,
  teacherName,
  schoolName,
  timeLimit,
  showStudentFields = true,
  showDiagrams = true,
  showMarks = false,
  showAnswers,
  showWatermark = false,
  layoutMode = 'standard',
  interactiveMode = false,
  sections,
  onRegenerateQuestion,
  compact = false,
}: WorksheetSheetProps) {
  const [studentInputs, setStudentInputs] = useState<Record<string, string>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, 'correct' | 'incorrect'>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});

  const hasVariants = sections.some((s) => Boolean(s.variantLabel));
  const totalQuestions = sections.reduce((sum, s) => sum + s.questions.length, 0);
  const totalMarks = sections.reduce(
    (sum, s) => sum + s.questions.reduce((qSum, q) => qSum + (q.marks || 3), 0),
    0
  );

  const levelSummary = hasVariants
    ? 'Version A & Version B'
    : sections.length > 1
      ? 'Support · Core · Challenge'
      : LEVEL_NAMES[sections[0]?.level ?? 'core'];

  const handleCheck = (q: GeneratedQuestion) => {
    const val = studentInputs[q.id] ?? '';
    const isRight = checkStudentResponse(val, q.answer);
    setCheckedMap((prev) => ({ ...prev, [q.id]: isRight ? 'correct' : 'incorrect' }));
  };

  const renderHeader = (subtitleOverride?: string, sectionQuestionsCount?: number, sectionMarks?: number) => {
    const qCount = sectionQuestionsCount ?? totalQuestions;
    const mCount = sectionMarks ?? totalMarks;

    return (
      <div className="border-b border-slate-200 pb-5 mb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            {(schoolName || teacherName) && (
              <p className="text-xs font-medium text-slate-500 mb-1">
                {[schoolName, teacherName].filter(Boolean).join(' · ')}
              </p>
            )}
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-950">
              {title || `${topicLabel} Practice`}
              {subtitleOverride ? ` — ${subtitleOverride}` : ''}
            </h2>
          </div>
          <div className="text-xs text-slate-500 font-medium tabular-nums">
            <span>{subjectLabel}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>{levelSummary}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>{qCount} Questions</span>
            {showMarks && (
              <>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{mCount} Marks</span>
              </>
            )}
            {timeLimit && (
              <>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{timeLimit}</span>
              </>
            )}
          </div>
        </div>

        {showStudentFields && (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-sm text-slate-600">
            <div className="flex items-end gap-2">
              <span className="font-medium text-slate-700 shrink-0">Name:</span>
              <span className="flex-1 border-b border-slate-300 h-5" />
            </div>
            <div className="flex items-end gap-2">
              <span className="font-medium text-slate-700 shrink-0">Date:</span>
              <span className="flex-1 border-b border-slate-300 h-5" />
            </div>
            <div className="flex items-end gap-2">
              <span className="font-medium text-slate-700 shrink-0">Score:</span>
              <span className="w-14 border-b border-slate-300 h-5" />
              <span className="text-slate-500 font-mono-math text-xs">
                / {showMarks ? mCount : qCount}
              </span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className={`worksheet-paper bg-white border border-slate-200 rounded-xl shadow-xs text-slate-900 ${
        compact ? 'p-6 md:p-8' : 'p-8 md:p-12'
      }`}
    >
      {!hasVariants && renderHeader()}

      <div className="space-y-10">
        {sections.map((section, sectionIdx) => {
          const secMarks = section.questions.reduce((s, q) => s + (q.marks || 3), 0);
          return (
            <section
              key={`${section.level}_${sectionIdx}`}
              className={`space-y-5 ${
                hasVariants && sectionIdx > 0 ? 'print-break-before pt-8 border-t-2 border-slate-200' : ''
              }`}
            >
              {hasVariants
                ? renderHeader(section.variantLabel, section.questions.length, secMarks)
                : sections.length > 1 && (
                    <div className="flex items-baseline justify-between border-b border-slate-200 pb-2">
                      <h3 className="text-sm font-semibold text-slate-900">{section.title}</h3>
                      <span className="text-xs text-slate-500 tabular-nums">
                        {section.questions.length} problems
                        {showMarks ? ` · ${secMarks} marks` : ''}
                      </span>
                    </div>
                  )}

              <ol
                className={
                  layoutMode === 'compact_2col'
                    ? 'grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6'
                    : 'space-y-6'
                }
              >
                {section.questions.map((q: GeneratedQuestion, idx: number) => {
                  const status = checkedMap[q.id];
                  const isSolOpen = revealedSolutions[q.id];
                  return (
                    <li
                      key={q.id}
                      className="print-avoid-break border-b border-slate-100 pb-5 last:border-b-0"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                          <span className="font-mono-math text-sm font-semibold text-slate-900 pt-0.5 shrink-0 w-6">
                            {idx + 1}.
                          </span>
                          <div className="flex-1 min-w-0 space-y-3">
                            <div
                              className={`flex ${
                                layoutMode === 'compact_2col'
                                  ? 'flex-col gap-3'
                                  : 'flex-col sm:flex-row sm:items-start justify-between gap-4'
                              }`}
                            >
                              <div className="space-y-1 flex-1">
                                <p className="text-[15px] leading-relaxed text-slate-900">
                                  <MathText text={q.question} />
                                </p>
                                <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                                  {showMarks && (
                                    <span className="font-mono-math font-medium text-slate-700">
                                      [{q.marks || 3} marks]
                                    </span>
                                  )}
                                  {q.aiContextualized && (
                                    <span className="no-print">
                                      Verified word-problem framing
                                    </span>
                                  )}
                                </div>
                              </div>

                              {showDiagrams && q.diagram && (
                                <div className="bg-slate-50/70 border border-slate-200/80 rounded-lg p-2 self-start shrink-0">
                                  <DiagramSvg spec={q.diagram} />
                                </div>
                              )}
                            </div>

                            {/* Interactive Self-Check Input (Screen Practice Mode) */}
                            {interactiveMode ? (
                              <div className="no-print pt-1 space-y-2">
                                <div className="flex flex-wrap items-center gap-2">
                                  <input
                                    type="text"
                                    value={studentInputs[q.id] ?? ''}
                                    onChange={(e) =>
                                      setStudentInputs((prev) => ({
                                        ...prev,
                                        [q.id]: e.target.value,
                                      }))
                                    }
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') handleCheck(q);
                                    }}
                                    placeholder="Type your answer..."
                                    aria-label={`Answer for question ${idx + 1}`}
                                    className="font-mono-math text-xs px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-800 w-48"
                                  />
                                  <button
                                    type="button"
                                    onClick={() => handleCheck(q)}
                                    className="px-3 py-1.5 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-md transition-colors cursor-pointer"
                                  >
                                    Check
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setRevealedSolutions((prev) => ({
                                        ...prev,
                                        [q.id]: !prev[q.id],
                                      }))
                                    }
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-md cursor-pointer"
                                  >
                                    <HelpCircle className="w-3.5 h-3.5" />
                                    <span>{isSolOpen ? 'Hide Steps' : 'Show Steps'}</span>
                                  </button>

                                  {status === 'correct' && (
                                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                                      <CheckCircle2 className="w-4 h-4" />
                                      <span>Correct</span>
                                    </span>
                                  )}
                                  {status === 'incorrect' && (
                                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700">
                                      <XCircle className="w-4 h-4" />
                                      <span>Try again or view steps</span>
                                    </span>
                                  )}
                                </div>

                                {isSolOpen && (
                                  <div className="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-md px-3 py-2 space-y-1">
                                    <p className="font-mono-math font-semibold text-blue-900">
                                      Answer: <MathText text={q.answer} />
                                    </p>
                                    <p className="text-slate-600 leading-relaxed">
                                      <MathText text={q.solution} />
                                    </p>
                                  </div>
                                )}
                              </div>
                            ) : (
                              !compact && (
                                <div className="pt-2 space-y-3">
                                  <div className="border-b border-dashed border-slate-200 h-5" />
                                  {layoutMode === 'standard' && (
                                    <div className="border-b border-dashed border-slate-200 h-5" />
                                  )}
                                </div>
                              )
                            )}
                          </div>
                        </div>

                        {onRegenerateQuestion && (
                          <button
                            type="button"
                            onClick={() => onRegenerateQuestion(sectionIdx, section.level, q.id)}
                            title="Regenerate this question with new numbers"
                            className="no-print inline-flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-slate-600 hover:text-blue-800 hover:bg-blue-50 rounded-md border border-slate-200 hover:border-blue-200 transition-colors shrink-0 whitespace-nowrap cursor-pointer"
                          >
                            <RotateCw className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">New</span>
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>

      {showWatermark && (
        <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <span>Generated with ProblemForge AI</span>
          <span>Code-verified answer key</span>
        </div>
      )}

      {/* Teacher Answer Key & Step-by-Step Solutions */}
      {showAnswers && (
        <div className="print-break-before mt-10 pt-8 border-t-2 border-slate-200">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <div>
              <h3 className="text-lg font-bold text-slate-950">
                Teacher Answer Key & Step-by-Step Solutions
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {title || topicLabel} · Mathematically computed in code
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {sections.map((section, sectionIdx) => (
              <div key={`ans_${section.level}_${sectionIdx}`} className="space-y-3">
                {sections.length > 1 && (
                  <h4 className="text-xs font-semibold text-slate-700 border-b border-slate-100 pb-1">
                    {section.title}
                  </h4>
                )}
                <div className="grid grid-cols-1 gap-3">
                  {section.questions.map((q, idx) => (
                    <div
                      key={`sol_${q.id}`}
                      className="print-avoid-break rounded-lg bg-slate-50 border border-slate-200/80 px-4 py-3 text-sm"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="font-mono-math font-semibold text-slate-900">
                          {idx + 1}.
                        </span>
                        <span className="font-mono-math font-semibold text-blue-900">
                          Answer: <MathText text={q.answer} />
                        </span>
                        {showMarks && (
                          <span className="font-mono-math text-xs text-slate-500">
                            [{q.marks || 3} marks]
                          </span>
                        )}
                      </div>
                      <p className="text-slate-600 text-xs leading-relaxed mt-1.5">
                        <MathText text={q.solution} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
