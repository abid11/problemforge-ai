import { useEffect, useState } from 'react';
import {
  BookmarkPlus,
  Check,
  Columns2,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileText,
  FolderOpen,
  GraduationCap,
  Loader2,
  Printer,
  RotateCw,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import {
  TOPIC_CATALOG,
  generateAllLevelsSections,
  generateAntiCopyingVariants,
  generateMixedTopicQuestions,
  generateSingleQuestion,
  generateWorksheetQuestions,
  getTopicMeta,
  getTopicsBySubject,
} from '../lib/engine.ts';
import type {
  DifficultyLevel,
  PublicUser,
  SavedWorksheet,
  Subject,
  TopicId,
  WorksheetSection,
} from '../types/worksheet.ts';
import { WorksheetSheet } from './WorksheetSheet.tsx';

interface GeneratorViewProps {
  initialTopic?: TopicId;
  initialLevel?: DifficultyLevel;
  initialCustomTopicName?: string;
  authToken?: string | null;
  currentUser?: PublicUser | null;
  loadedWorksheet?: SavedWorksheet | null;
  onUserUsageRefresh?: () => void;
  onOpenUserPanel?: () => void;
}

const CUSTOM_TOPIC_PRESETS: Array<{ topic: string; subject: string; grade: string }> = [
  { topic: 'Derivatives & Chain Rule', subject: 'Calculus', grade: 'Grades 11–12' },
  { topic: 'Organic Functional Groups', subject: 'Chemistry', grade: 'Grades 10–12' },
  { topic: 'DNA Replication & Mitosis', subject: 'Biology', grade: 'Grades 9–11' },
  { topic: 'Python Recursion & Lists', subject: 'Computer Science', grade: 'Grades 10–12' },
  { topic: 'Waves, Frequency & Optics', subject: 'Physics', grade: 'Grades 9–11' },
  { topic: 'Supply, Demand & Elasticity', subject: 'Economics', grade: 'Grades 10–12' },
];

const SUBJECT_LABELS: Record<Subject, string> = {
  math: 'Mathematics',
  physics: 'Physics',
  chemistry: 'Chemistry',
  biology: 'Biology',
  computer: 'Computer Science',
};

const SUBJECT_SHORT_LABELS: Record<Subject, string> = {
  math: 'Math',
  physics: 'Phys',
  chemistry: 'Chem',
  biology: 'Bio',
  computer: 'CS',
};

const SUBJECT_TABS: Array<{ id: Subject; label: string }> = [
  { id: 'math', label: 'Math (15)' },
  { id: 'physics', label: 'Physics (6)' },
  { id: 'chemistry', label: 'Chem (5)' },
  { id: 'biology', label: 'Bio (5)' },
  { id: 'computer', label: 'CS (5)' },
];

const LIBRARY_STORAGE_KEY = 'problemforge_library_v1';
const USAGE_STORAGE_KEY = 'problemforge_usage_v1';
const FREE_MONTHLY_LIMIT = 5;

const WORD_PROBLEM_THEMES = [
  'Everyday Science & Real Life',
  'Sports & Athletics',
  'Space & Engineering',
  'Architecture & Design',
  'Personal Finance & Shopping',
];

function getCurrentMonthKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function loadLocalUsage(): { month: string; count: number } {
  const currentMonth = getCurrentMonthKey();
  try {
    const raw = localStorage.getItem(USAGE_STORAGE_KEY);
    if (!raw) return { month: currentMonth, count: 0 };
    const parsed = JSON.parse(raw) as { month?: string; count?: number };
    if (parsed.month !== currentMonth) {
      return { month: currentMonth, count: 0 };
    }
    return { month: currentMonth, count: Number(parsed.count) || 0 };
  } catch {
    return { month: currentMonth, count: 0 };
  }
}

export function GeneratorView({
  initialTopic = 'linear_equations',
  initialLevel = 'core',
  initialCustomTopicName = '',
  authToken = null,
  currentUser = null,
  loadedWorksheet = null,
  onUserUsageRefresh,
  onOpenUserPanel,
}: GeneratorViewProps) {
  const safeInitTopic: TopicId = initialTopic === 'custom' ? 'linear_equations' : initialTopic;
  const initMeta = getTopicMeta(safeInitTopic);

  const [sidebarTab, setSidebarTab] = useState<'configure' | 'library'>('configure');
  const [builderMode, setBuilderMode] = useState<'single' | 'mixed' | 'custom'>(
    initialTopic === 'custom' ? 'custom' : 'single'
  );
  const [subject, setSubject] = useState<Subject>(initMeta.subject);
  const [topic, setTopic] = useState<TopicId>(safeInitTopic);
  const [mixedTopics, setMixedTopics] = useState<TopicId[]>([
    'linear_equations',
    'quadratic_equations',
    'pythagoras',
    'trigonometry',
  ]);

  // Custom topic fields (for any topic outside the 36 saved topics)
  const [customTopicName, setCustomTopicName] = useState<string>(
    initialCustomTopicName || 'Derivatives & Chain Rule'
  );
  const [customSubjectName, setCustomSubjectName] = useState<string>('Mathematics');
  const [customGradeBand, setCustomGradeBand] = useState<string>('Grades 10–12');
  const [customFocusNotes, setCustomFocusNotes] = useState<string>('');

  const [packetMode, setPacketMode] = useState<
    DifficultyLevel | 'all_levels' | 'variants_ab'
  >(initialLevel);
  const [variantBaseLevel, setVariantBaseLevel] = useState<DifficultyLevel>('core');
  const [questionCount, setQuestionCount] = useState<number>(10);

  // Branding & display options
  const [customTitle, setCustomTitle] = useState<string>(
    initialTopic === 'custom'
      ? `${initialCustomTopicName || 'Custom Topic'} Practice`
      : `${initMeta.label} Practice`
  );
  const [teacherName, setTeacherName] = useState<string>(
    currentUser?.teacherTitle || currentUser?.name || ''
  );
  const [schoolName, setSchoolName] = useState<string>(currentUser?.schoolName || '');
  const [timeLimit, setTimeLimit] = useState<string>('');
  const [showStudentFields, setShowStudentFields] = useState<boolean>(true);
  const [showDiagrams, setShowDiagrams] = useState<boolean>(true);
  const [showMarks, setShowMarks] = useState<boolean>(false);
  const [showAnswers, setShowAnswers] = useState<boolean>(true);
  const [layoutMode, setLayoutMode] = useState<'standard' | 'compact_2col'>('standard');
  const [interactiveMode, setInteractiveMode] = useState<boolean>(false);

  // AI Word-problem contextualizer
  const [useAiContext, setUseAiContext] = useState<boolean>(false);
  const [aiTheme, setAiTheme] = useState<string>(WORD_PROBLEM_THEMES[0]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [statusNotice, setStatusNotice] = useState<string>('');
  const [copiedMarkdown, setCopiedMarkdown] = useState<boolean>(false);

  // Plan & usage state
  const [isProPreview, setIsProPreview] = useState<boolean>(false);
  const [usage, setUsage] = useState<{ month: string; count: number }>(loadLocalUsage);

  // Active worksheet sections
  const [sections, setSections] = useState<WorksheetSection[]>(() => [
    {
      level: initialLevel,
      title:
        initialLevel === 'support'
          ? 'Support Practice'
          : initialLevel === 'challenge'
            ? 'Challenge Extension'
            : 'Core Practice',
      questions: generateWorksheetQuestions(safeInitTopic, initialLevel, 10),
    },
  ]);

  // Saved Library
  const [library, setLibrary] = useState<SavedWorksheet[]>(() => {
    try {
      const raw = localStorage.getItem(LIBRARY_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedWorksheet[]) : [];
    } catch {
      return [];
    }
  });
  const [saveFeedback, setSaveFeedback] = useState<string>('');

  const isProActive = currentUser
    ? currentUser.plan === 'pro' || currentUser.role === 'admin'
    : isProPreview;

  const activeUsageCount = currentUser ? currentUser.worksheetsThisMonth : usage.count;

  useEffect(() => {
    if (loadedWorksheet) {
      if (loadedWorksheet.subject === 'mixed') {
        setBuilderMode('mixed');
      } else if (loadedWorksheet.subject === 'custom' || loadedWorksheet.topic === 'custom') {
        setBuilderMode('custom');
        setCustomTopicName(loadedWorksheet.customTopicName || loadedWorksheet.topicLabel);
        setCustomSubjectName(loadedWorksheet.customSubjectName || 'STEM & General');
        setCustomGradeBand(loadedWorksheet.customGradeBand || 'Grades 6–12');
      } else {
        setBuilderMode('single');
        setSubject(loadedWorksheet.subject);
      }
      setTopic(loadedWorksheet.topic);
      setPacketMode(loadedWorksheet.level);
      setCustomTitle(loadedWorksheet.title);
      setTeacherName(loadedWorksheet.teacherName);
      setSchoolName(loadedWorksheet.schoolName);
      setShowStudentFields(loadedWorksheet.showStudentFields);
      setShowDiagrams(loadedWorksheet.showDiagrams);
      setSections(loadedWorksheet.sections);
      setSidebarTab('configure');
      return;
    }

    if (initialTopic === 'custom') {
      setBuilderMode('custom');
      if (initialCustomTopicName) {
        setCustomTopicName(initialCustomTopicName);
        setCustomTitle(`${initialCustomTopicName} Practice`);
      } else {
        setCustomTitle(`${customTopicName || 'Custom Topic'} Practice`);
      }
      setPacketMode(initialLevel);
      return;
    }

    const meta = getTopicMeta(initialTopic);
    setBuilderMode('single');
    setSubject(meta.subject);
    setTopic(initialTopic);
    setPacketMode(initialLevel);
    setCustomTitle(`${meta.label} Practice`);
    setSections([
      {
        level: initialLevel,
        title:
          initialLevel === 'support'
            ? 'Support Practice'
            : initialLevel === 'challenge'
              ? 'Challenge Extension'
              : 'Core Practice',
        questions: generateWorksheetQuestions(initialTopic, initialLevel, questionCount),
      },
    ]);
  }, [initialTopic, initialLevel, initialCustomTopicName, loadedWorksheet]);

  // Pre-fill branding from signed-in user profile when fields are empty
  useEffect(() => {
    if (currentUser) {
      setTeacherName((prev) => prev || currentUser.teacherTitle || currentUser.name);
      setSchoolName((prev) => prev || currentUser.schoolName);
    }
  }, [currentUser]);

  // Sync saved worksheets from server when authenticated; otherwise load guest local library
  useEffect(() => {
    if (authToken) {
      fetch('/api/worksheets', {
        headers: { Authorization: `Bearer ${authToken}` },
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { worksheets?: SavedWorksheet[] } | null) => {
          if (data?.worksheets) {
            setLibrary(data.worksheets);
          }
        })
        .catch(() => {});
    } else {
      try {
        const raw = localStorage.getItem(LIBRARY_STORAGE_KEY);
        setLibrary(raw ? (JSON.parse(raw) as SavedWorksheet[]) : []);
      } catch {
        setLibrary([]);
      }
    }
  }, [authToken]);

  const subjectTopics = getTopicsBySubject(subject);
  const currentTopicMeta = getTopicMeta(topic);
  const activeTopics: TopicId[] = builderMode === 'mixed' ? mixedTopics : [topic];

  const handleSubjectChange = (nextSubj: Subject) => {
    setSubject(nextSubj);
    const list = getTopicsBySubject(nextSubj);
    if (list.length > 0) {
      setTopic(list[0].id);
      if (builderMode === 'single') {
        setCustomTitle(`${list[0].label} Practice`);
      }
    }
  };

  const handleTopicChange = (nextTopic: TopicId) => {
    setTopic(nextTopic);
    const meta = getTopicMeta(nextTopic);
    setCustomTitle(`${meta.label} Practice`);
  };

  const toggleMixedTopic = (tId: TopicId) => {
    setMixedTopics((prev) => {
      if (prev.includes(tId)) {
        return prev.length > 1 ? prev.filter((id) => id !== tId) : prev;
      }
      return [...prev, tId];
    });
  };

  const applyMixedPreset = (
    preset: 'algebra' | 'geometry' | 'physics' | 'chemistry' | 'biology' | 'computer'
  ) => {
    if (preset === 'algebra') {
      setMixedTopics(['linear_equations', 'simultaneous_equations', 'quadratic_equations', 'indices', 'sequences']);
      setCustomTitle('Secondary Algebra Unit Review');
    } else if (preset === 'geometry') {
      setMixedTopics(['pythagoras', 'trigonometry', 'area_perimeter', 'volume', 'gradient']);
      setCustomTitle('Geometry & Trigonometry Assessment');
    } else if (preset === 'physics') {
      setMixedTopics(['speed_motion', 'acceleration', 'forces', 'energy', 'electricity', 'density_pressure']);
      setCustomTitle('Physics Core Mechanics & Circuits Review');
    } else if (preset === 'chemistry') {
      setMixedTopics(['moles_stoichiometry', 'concentration_titration', 'ph_acids_bases', 'atomic_structure', 'enthalpy_gas_laws']);
      setCustomTitle('Chemistry Quantitative & Atomic Review');
    } else if (preset === 'biology') {
      setMixedTopics(['genetics_punnett', 'magnification_cells', 'enzyme_rates', 'population_ecology', 'osmosis_respiration']);
      setCustomTitle('Biology Genetics, Cells & Ecology Review');
    } else {
      setMixedTopics(['binary_hex', 'logic_gates', 'data_storage_bandwidth', 'algorithms_complexity', 'networking_subnetting']);
      setCustomTitle('Computer Science Theory & Logic Review');
    }
  };

  const incrementUsage = () => {
    if (authToken) {
      onUserUsageRefresh?.();
      return;
    }
    const currentMonth = getCurrentMonthKey();
    const next = {
      month: currentMonth,
      count: (usage.month === currentMonth ? usage.count : 0) + 1,
    };
    setUsage(next);
    localStorage.setItem(USAGE_STORAGE_KEY, JSON.stringify(next));
  };

  const trackServerGeneration = (totalQs: number) => {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (authToken) headers.Authorization = `Bearer ${authToken}`;
    fetch('/api/track', {
      method: 'POST',
      headers,
      body: JSON.stringify({
        topics: activeTopics,
        level: packetMode,
        questionCount: totalQs,
      }),
    })
      .then(() => {
        if (authToken) onUserUsageRefresh?.();
      })
      .catch(() => {});
  };

  const handleGenerate = async () => {
    setStatusNotice('');
    if (!isProActive && activeUsageCount >= FREE_MONTHLY_LIMIT) {
      setStatusNotice(
        currentUser
          ? `Free plan limit (${FREE_MONTHLY_LIMIT} sheets/month) reached. Activate Teacher Pro in User Panel to continue.`
          : `Free plan limit (${FREE_MONTHLY_LIMIT} sheets/month) reached. Click Preview Pro below or sign in to continue.`
      );
      return;
    }

    if (builderMode === 'custom') {
      const trimmedTopic = customTopicName.trim();
      if (trimmedTopic.length < 2) {
        setStatusNotice('Enter any topic name (at least 2 characters) to generate a custom worksheet.');
        return;
      }
      setIsGenerating(true);
      try {
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        if (authToken) headers.Authorization = `Bearer ${authToken}`;

        const res = await fetch('/api/generate-custom', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            customTopic: trimmedTopic,
            customSubject: customSubjectName.trim() || 'STEM & General',
            gradeBand: customGradeBand.trim() || 'Grades 6–12',
            focusNotes: customFocusNotes.trim(),
            level: packetMode,
            variantLevel: variantBaseLevel,
            count: Math.min(15, questionCount),
          }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          sections?: WorksheetSection[];
          error?: string;
        };

        if (!res.ok || !data.ok || !data.sections) {
          setStatusNotice(data.error || 'Could not generate custom topic worksheet.');
          return;
        }

        setSections(data.sections);
        setStatusNotice(`Generated custom worksheet for "${trimmedTopic}".`);
        incrementUsage();
      } catch {
        setStatusNotice('Network error while generating custom worksheet.');
      } finally {
        setIsGenerating(false);
      }
      return;
    }

    if (useAiContext) {
      setIsGenerating(true);
      try {
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        if (authToken) headers.Authorization = `Bearer ${authToken}`;

        const res = await fetch('/api/generate', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            topics: activeTopics,
            level: packetMode,
            variantLevel: variantBaseLevel,
            count: questionCount,
            contextualize: true,
            theme: aiTheme,
          }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          sections?: WorksheetSection[];
          aiAppliedCount?: number;
          warning?: string;
          error?: string;
        };

        if (res.status === 403) {
          setStatusNotice(data.error || 'Monthly free plan limit reached.');
          return;
        }

        if (!res.ok || !data.ok || !data.sections) {
          throw new Error(data.error || 'Server generation failed');
        }

        setSections(data.sections);
        if (data.warning) {
          setStatusNotice(data.warning);
        } else if ((data.aiAppliedCount ?? 0) > 0) {
          setStatusNotice(
            `Applied verified "${aiTheme}" context to ${data.aiAppliedCount} questions.`
          );
        }
        incrementUsage();
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Network error';
        setStatusNotice(`Using verified standard questions (${msg}).`);
        const built = runLocalGeneration();
        const totalQs = built.reduce((s, sec) => s + sec.questions.length, 0);
        trackServerGeneration(totalQs);
        if (!authToken) incrementUsage();
      } finally {
        setIsGenerating(false);
      }
      return;
    }

    const built = runLocalGeneration();
    const totalQs = built.reduce((s, sec) => s + sec.questions.length, 0);
    trackServerGeneration(totalQs);
    if (!authToken) incrementUsage();
  };

  const runLocalGeneration = (): WorksheetSection[] => {
    let built: WorksheetSection[] = [];
    if (packetMode === 'all_levels') {
      const perLevel = Math.max(2, Math.min(8, Math.round(questionCount / 3) || 4));
      built = generateAllLevelsSections(activeTopics, perLevel);
    } else if (packetMode === 'variants_ab') {
      built = generateAntiCopyingVariants(activeTopics, variantBaseLevel, questionCount);
    } else {
      built = [
        {
          level: packetMode,
          title:
            packetMode === 'support'
              ? 'Support Practice'
              : packetMode === 'challenge'
                ? 'Challenge Extension'
                : 'Core Practice',
          questions:
            activeTopics.length > 1
              ? generateMixedTopicQuestions(activeTopics, packetMode, questionCount)
              : generateWorksheetQuestions(activeTopics[0], packetMode, questionCount),
        },
      ];
    }
    setSections(built);
    return built;
  };

  const handleRegenerateQuestion = async (
    sectionIdx: number,
    sectionLevel: DifficultyLevel,
    questionId: string
  ) => {
    const targetSec = sections[sectionIdx];
    const targetQ = targetSec?.questions.find((q) => q.id === questionId);

    if (targetQ?.topic === 'custom') {
      setStatusNotice('Generating a replacement question...');
      try {
        const res = await fetch('/api/generate-custom-question', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customTopic: targetQ.topicLabel || customTopicName,
            customSubject: customSubjectName,
            gradeBand: customGradeBand,
            focusNotes: customFocusNotes,
            level: sectionLevel,
            excludeQuestions: targetSec.questions.map((q) => q.question),
          }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          question?: SavedWorksheet['sections'][number]['questions'][number];
          error?: string;
        };
        if (!res.ok || !data.ok || !data.question) {
          setStatusNotice(data.error || 'Could not regenerate custom question.');
          return;
        }
        setSections((prev) =>
          prev.map((sec, idx) => {
            if (idx !== sectionIdx) return sec;
            return {
              ...sec,
              questions: sec.questions.map((q) => (q.id === questionId ? data.question! : q)),
            };
          })
        );
        setStatusNotice('');
      } catch {
        setStatusNotice('Network error while regenerating custom question.');
      }
      return;
    }

    setSections((prev) =>
      prev.map((sec, idx) => {
        if (idx !== sectionIdx) return sec;
        return {
          ...sec,
          questions: sec.questions.map((q) =>
            q.id === questionId ? generateSingleQuestion(q.topic, sectionLevel) : q
          ),
        };
      })
    );
  };

  const handleSaveToLibrary = async () => {
    const totalCount = sections.reduce((sum, s) => sum + s.questions.length, 0);
    const trimmedCustomTopic = customTopicName.trim() || 'Custom Topic';
    const sheet: SavedWorksheet = {
      id: `ws_${Date.now().toString(36)}`,
      title:
        customTitle.trim() ||
        (builderMode === 'custom'
          ? `${trimmedCustomTopic} Practice`
          : `${currentTopicMeta.label} Practice`),
      subject:
        builderMode === 'mixed'
          ? 'mixed'
          : builderMode === 'custom'
            ? 'custom'
            : subject,
      topic: builderMode === 'custom' ? 'custom' : activeTopics[0],
      topicLabel:
        builderMode === 'mixed'
          ? `Mixed (${activeTopics.length} topics)`
          : builderMode === 'custom'
            ? trimmedCustomTopic
            : currentTopicMeta.label,
      customTopicName: builderMode === 'custom' ? trimmedCustomTopic : undefined,
      customSubjectName: builderMode === 'custom' ? customSubjectName.trim() : undefined,
      customGradeBand: builderMode === 'custom' ? customGradeBand.trim() : undefined,
      level: packetMode,
      teacherName: teacherName.trim(),
      schoolName: schoolName.trim(),
      showStudentFields,
      showDiagrams,
      sections,
      createdAt: new Date().toISOString(),
      questionCount: totalCount,
    };

    if (authToken) {
      try {
        const res = await fetch('/api/worksheets', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify(sheet),
        });
        const data = (await res.json()) as { ok?: boolean; worksheets?: SavedWorksheet[] };
        if (res.ok && data.worksheets) {
          setLibrary(data.worksheets);
          setSaveFeedback('Saved to Cloud');
          setTimeout(() => setSaveFeedback(''), 2500);
          return;
        }
      } catch {}
    }

    const nextLib = [sheet, ...library].slice(0, 50);
    setLibrary(nextLib);
    localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(nextLib));
    setSaveFeedback('Saved');
    setTimeout(() => setSaveFeedback(''), 2500);
  };

  const handleOpenSaved = (sheet: SavedWorksheet) => {
    if (sheet.subject === 'mixed') {
      setBuilderMode('mixed');
    } else if (sheet.subject === 'custom' || sheet.topic === 'custom') {
      setBuilderMode('custom');
      setCustomTopicName(sheet.customTopicName || sheet.topicLabel);
      setCustomSubjectName(sheet.customSubjectName || 'STEM & General');
      setCustomGradeBand(sheet.customGradeBand || 'Grades 6–12');
    } else {
      setBuilderMode('single');
      setSubject(sheet.subject);
    }
    setTopic(sheet.topic);
    setPacketMode(sheet.level);
    setCustomTitle(sheet.title);
    setTeacherName(sheet.teacherName);
    setSchoolName(sheet.schoolName);
    setShowStudentFields(sheet.showStudentFields);
    setShowDiagrams(sheet.showDiagrams);
    setSections(sheet.sections);
    setSidebarTab('configure');
  };

  const handleDeleteSaved = async (id: string) => {
    if (authToken) {
      try {
        const res = await fetch(`/api/worksheets/${encodeURIComponent(id)}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${authToken}` },
        });
        const data = (await res.json()) as { worksheets?: SavedWorksheet[] };
        if (res.ok && data.worksheets) {
          setLibrary(data.worksheets);
          return;
        }
      } catch {}
    }

    const nextLib = library.filter((item) => item.id !== id);
    setLibrary(nextLib);
    localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(nextLib));
  };

  const handleCopyMarkdown = async () => {
    const lines: string[] = [`# ${customTitle || currentTopicMeta.label}`, ''];
    sections.forEach((sec) => {
      if (sections.length > 1) lines.push(`## ${sec.title}`, '');
      sec.questions.forEach((q, idx) => {
        lines.push(`${idx + 1}. ${q.question}${showMarks ? ` [${q.marks} marks]` : ''}`);
      });
      lines.push('');
    });
    if (showAnswers) {
      lines.push('---', '## Answer Key & Solutions', '');
      sections.forEach((sec) => {
        if (sections.length > 1) lines.push(`### ${sec.title}`, '');
        sec.questions.forEach((q, idx) => {
          lines.push(`${idx + 1}. **${q.answer}** — ${q.solution}`);
        });
        lines.push('');
      });
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedMarkdown(true);
      setTimeout(() => setCopiedMarkdown(false), 2000);
    } catch {}
  };

  const handleExportCsv = () => {
    const escapeCsv = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const rows: string[] = ['Section,Number,Topic,Level,Marks,Question,Answer,Solution'];
    sections.forEach((sec) => {
      sec.questions.forEach((q, idx) => {
        rows.push(
          [
            escapeCsv(sec.title),
            String(idx + 1),
            escapeCsv(q.topicLabel),
            escapeCsv(q.level),
            String(q.marks || 3),
            escapeCsv(q.question.replace(/\n/g, ' ')),
            escapeCsv(q.answer),
            escapeCsv(q.solution),
          ].join(',')
        );
      });
    });
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(customTitle || 'problemforge_worksheet').toLowerCase().replace(/[^a-z0-9]+/g, '_')}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6 md:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left Sidebar Controls */}
        <aside className="no-print lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-5 lg:sticky lg:top-20">
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setSidebarTab('configure')}
              className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                sidebarTab === 'configure'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Builder</span>
            </button>
            <button
              type="button"
              onClick={() => setSidebarTab('library')}
              className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                sidebarTab === 'library'
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>Library ({library.length})</span>
            </button>
          </div>

          {sidebarTab === 'configure' ? (
            <div className="space-y-4">
              {/* Single Topic vs Multi-Topic vs Custom Topic */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Assessment Scope
                </label>
                <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => {
                      setBuilderMode('single');
                      if (topic === 'custom') setTopic('linear_equations');
                      setCustomTitle(`${getTopicMeta(topic === 'custom' ? 'linear_equations' : topic).label} Practice`);
                    }}
                    className={`py-1.5 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      builderMode === 'single'
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    Saved Topic
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBuilderMode('mixed');
                      setCustomTitle('Mixed Topic Review Exam');
                    }}
                    className={`py-1.5 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      builderMode === 'mixed'
                        ? 'bg-white text-blue-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    Multi-Topic
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBuilderMode('custom');
                      setCustomTitle(`${customTopicName.trim() || 'Custom Topic'} Practice`);
                    }}
                    className={`py-1.5 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      builderMode === 'custom'
                        ? 'bg-white text-blue-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    Custom Topic
                  </button>
                </div>
              </div>

              {builderMode === 'single' ? (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Subject (36 Topics)
                    </label>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
                      {SUBJECT_TABS.map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => handleSubjectChange(tab.id)}
                          className={`py-1.5 px-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                            subject === tab.id
                              ? 'bg-white text-slate-950 shadow-xs'
                              : 'text-slate-600 hover:text-slate-950'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="topic-select"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Topic
                    </label>
                    <select
                      id="topic-select"
                      value={topic === 'custom' ? 'linear_equations' : topic}
                      onChange={(e) => handleTopicChange(e.target.value as TopicId)}
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                    >
                      {subjectTopics.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label} ({t.gradeBand})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ) : builderMode === 'mixed' ? (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-700">
                      Mix Topics ({mixedTopics.length})
                    </span>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-blue-800">
                      <button type="button" onClick={() => applyMixedPreset('algebra')} className="hover:underline cursor-pointer">
                        Algebra
                      </button>
                      <button type="button" onClick={() => applyMixedPreset('geometry')} className="hover:underline cursor-pointer">
                        Geometry
                      </button>
                      <button type="button" onClick={() => applyMixedPreset('physics')} className="hover:underline cursor-pointer">
                        Physics
                      </button>
                      <button type="button" onClick={() => applyMixedPreset('chemistry')} className="hover:underline cursor-pointer">
                        Chem
                      </button>
                      <button type="button" onClick={() => applyMixedPreset('biology')} className="hover:underline cursor-pointer">
                        Bio
                      </button>
                      <button type="button" onClick={() => applyMixedPreset('computer')} className="hover:underline cursor-pointer">
                        CS
                      </button>
                    </div>
                  </div>
                  <div className="max-h-44 overflow-y-auto border border-slate-200 rounded-lg p-2 grid grid-cols-1 gap-1 bg-slate-50/50">
                    {TOPIC_CATALOG.map((item) => {
                      const checked = mixedTopics.includes(item.id);
                      return (
                        <label
                          key={item.id}
                          className="flex items-center gap-2 px-2 py-1 rounded hover:bg-white text-xs text-slate-700 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleMixedTopic(item.id)}
                            className="rounded border-slate-300 text-blue-800 focus:ring-blue-800"
                          />
                          <span className="truncate flex-1">{item.label}</span>
                          <span className="text-[10px] text-slate-400">
                            {SUBJECT_SHORT_LABELS[item.subject]}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="custom-topic-input"
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Any Topic (beyond the 36 saved topics)
                    </label>
                    <input
                      id="custom-topic-input"
                      type="text"
                      value={customTopicName}
                      onChange={(e) => {
                        setCustomTopicName(e.target.value);
                        setCustomTitle(`${e.target.value.trim() || 'Custom Topic'} Practice`);
                      }}
                      placeholder="e.g. Derivatives & Chain Rule, Mitosis, Macroeconomics"
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">
                        Subject Area
                      </label>
                      <input
                        type="text"
                        value={customSubjectName}
                        onChange={(e) => setCustomSubjectName(e.target.value)}
                        placeholder="e.g. Calculus, Chemistry"
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 mb-1">
                        Grade / Standard
                      </label>
                      <input
                        type="text"
                        value={customGradeBand}
                        onChange={(e) => setCustomGradeBand(e.target.value)}
                        placeholder="Grades 9–12"
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">
                      Focus Notes (optional)
                    </label>
                    <input
                      type="text"
                      value={customFocusNotes}
                      onChange={(e) => setCustomFocusNotes(e.target.value)}
                      placeholder="e.g. Include unit conversions or conceptual questions"
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                    />
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {CUSTOM_TOPIC_PRESETS.map((preset) => (
                      <button
                        key={preset.topic}
                        type="button"
                        onClick={() => {
                          setCustomTopicName(preset.topic);
                          setCustomSubjectName(preset.subject);
                          setCustomGradeBand(preset.grade);
                          setCustomTitle(`${preset.topic} Practice`);
                        }}
                        className="text-[11px] text-blue-800 hover:underline cursor-pointer bg-slate-50 border border-slate-200 rounded px-2 py-0.5"
                      >
                        {preset.topic}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Differentiation & Variants */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-slate-700">
                    Difficulty & Packet Mode
                  </label>
                  <span className="text-[11px] text-slate-500">
                    {packetMode === 'all_levels'
                      ? '3 levels in 1'
                      : packetMode === 'variants_ab'
                        ? 'Anti-copy pair'
                        : 'Single set'}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1 p-1 bg-slate-100 rounded-lg">
                  {(
                    [
                      { id: 'support', label: 'Supp' },
                      { id: 'core', label: 'Core' },
                      { id: 'challenge', label: 'Chall' },
                      { id: 'all_levels', label: 'All 3' },
                      { id: 'variants_ab', label: 'A / B' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPacketMode(opt.id)}
                      className={`py-1.5 px-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        packetMode === opt.id
                          ? 'bg-white text-blue-800 shadow-xs'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {packetMode === 'variants_ab' && (
                  <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs">
                    <span className="text-slate-600">Variant Difficulty:</span>
                    <div className="flex items-center gap-1">
                      {(['support', 'core', 'challenge'] as const).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setVariantBaseLevel(lvl)}
                          className={`px-2 py-0.5 rounded text-[11px] font-medium capitalize cursor-pointer ${
                            variantBaseLevel === lvl
                              ? 'bg-blue-800 text-white'
                              : 'text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Question Count */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  {packetMode === 'all_levels'
                    ? 'Questions (split across 3 levels)'
                    : packetMode === 'variants_ab'
                      ? 'Questions per Version (A & B)'
                      : 'Question Count'}
                </label>
                <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-lg">
                  {(builderMode === 'custom' ? [5, 8, 10, 15] : [5, 10, 15, 20]).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setQuestionCount(cnt)}
                      className={`py-1.5 text-xs font-medium rounded-md transition-colors tabular-nums cursor-pointer ${
                        questionCount === cnt
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      {cnt}
                    </button>
                  ))}
                </div>
              </div>

              {/* AI Word-Problem Contexts (only for Saved/Mixed engine topics) */}
              {builderMode !== 'custom' && (
                <div className="border-t border-slate-100 pt-3.5 space-y-2.5">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={useAiContext}
                      onChange={(e) => setUseAiContext(e.target.checked)}
                      className="mt-0.5 rounded border-slate-300 text-blue-800 focus:ring-blue-800"
                    />
                    <div>
                      <span className="block text-xs font-semibold text-slate-900">
                        AI Word-Problem Contexts
                      </span>
                      <span className="block text-[11px] text-slate-500 mt-0.5">
                        Wraps problems in real-world scenarios with verified engine numbers.
                      </span>
                    </div>
                  </label>

                  {useAiContext && (
                    <select
                      value={aiTheme}
                      onChange={(e) => setAiTheme(e.target.value)}
                      aria-label="Word problem theme"
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                    >
                      {WORD_PROBLEM_THEMES.map((theme) => (
                        <option key={theme} value={theme}>
                          {theme}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              )}

              {/* Branding & Exam Options */}
              <div className="border-t border-slate-100 pt-3.5 space-y-2.5">
                <p className="text-xs font-medium text-slate-700">Header, Marks & Branding</p>
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="Worksheet Title"
                  aria-label="Worksheet Title"
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={teacherName}
                    onChange={(e) => setTeacherName(e.target.value)}
                    placeholder="Teacher"
                    aria-label="Teacher name"
                    className="px-2.5 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                  />
                  <input
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="School"
                    aria-label="School or tutoring studio"
                    className="px-2.5 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                  />
                  <input
                    type="text"
                    value={timeLimit}
                    onChange={(e) => setTimeLimit(e.target.value)}
                    placeholder="45 min"
                    aria-label="Exam time limit"
                    className="px-2.5 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
                  />
                </div>

                <div className="space-y-1.5 pt-1">
                  <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showStudentFields}
                      onChange={(e) => setShowStudentFields(e.target.checked)}
                      className="rounded border-slate-300 text-blue-800 focus:ring-blue-800"
                    />
                    <span>Student Name / Date / Score lines</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showMarks}
                      onChange={(e) => setShowMarks(e.target.checked)}
                      className="rounded border-slate-300 text-blue-800 focus:ring-blue-800"
                    />
                    <span>Show question point weights ([marks])</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showDiagrams}
                      onChange={(e) => setShowDiagrams(e.target.checked)}
                      className="rounded border-slate-300 text-blue-800 focus:ring-blue-800"
                    />
                    <span>Show matching SVG diagrams</span>
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-blue-800 hover:bg-blue-900 disabled:opacity-70 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>
                        {builderMode === 'custom'
                          ? 'Generating Custom Topic...'
                          : 'Contextualizing Sheet...'}
                      </span>
                    </>
                  ) : (
                    <>
                      <RotateCw className="w-4 h-4" />
                      <span>
                        {builderMode === 'custom' ? 'Generate Custom Worksheet' : 'Generate Worksheet'}
                      </span>
                    </>
                  )}
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAnswers((v) => !v)}
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors cursor-pointer"
                  >
                    {showAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showAnswers ? 'Hide Key' : 'Show Key'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveToLibrary}
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors cursor-pointer"
                  >
                    {saveFeedback ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span className="text-emerald-700">Saved</span>
                      </>
                    ) : (
                      <>
                        <BookmarkPlus className="w-3.5 h-3.5" />
                        <span>Save Sheet</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {statusNotice && (
                <p className="text-xs text-slate-700 bg-slate-100 border border-slate-200 rounded-lg px-3 py-2">
                  {statusNotice}
                </p>
              )}

              {/* Plan Usage Counter */}
              <div className="border-t border-slate-100 pt-3 flex items-center justify-between gap-2 text-xs">
                <span className="text-slate-600 tabular-nums">
                  {currentUser
                    ? isProActive
                      ? `${currentUser.plan === 'pro' ? 'Pro' : 'Admin'} · Unlimited`
                      : `Free · ${Math.max(0, FREE_MONTHLY_LIMIT - activeUsageCount)}/${FREE_MONTHLY_LIMIT} left`
                    : isProPreview
                      ? 'Pro Preview · Unlimited'
                      : `Guest · ${Math.max(0, FREE_MONTHLY_LIMIT - usage.count)}/${FREE_MONTHLY_LIMIT} left`}
                </span>
                {currentUser ? (
                  <button
                    type="button"
                    onClick={onOpenUserPanel}
                    className="font-semibold text-blue-800 hover:text-blue-950 cursor-pointer whitespace-nowrap"
                  >
                    Account &amp; Plan
                  </button>
                ) : (
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsProPreview((v) => !v)}
                      className="font-medium text-slate-600 hover:text-slate-950 cursor-pointer whitespace-nowrap"
                    >
                      {isProPreview ? 'Use Free' : 'Preview Pro'}
                    </button>
                    {onOpenUserPanel && (
                      <button
                        type="button"
                        onClick={onOpenUserPanel}
                        className="font-semibold text-blue-800 hover:text-blue-950 cursor-pointer whitespace-nowrap"
                      >
                        Sign In
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {library.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <p className="text-sm font-medium text-slate-800">No saved worksheets yet</p>
                  <p className="text-xs text-slate-500">
                    Click Save Sheet in the Builder tab to keep worksheets for reuse or reprinting.
                  </p>
                </div>
              ) : (
                <ul className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
                  {library.map((item) => (
                    <li
                      key={item.id}
                      className="border border-slate-200 rounded-lg p-3 hover:border-slate-300 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpenSaved(item)}
                          className="text-left flex-1 min-w-0 cursor-pointer"
                        >
                          <p className="text-sm font-semibold text-slate-900 truncate">
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                            {item.topicLabel} · {item.questionCount} Qs ·{' '}
                            {new Date(item.createdAt).toLocaleDateString()}
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSaved(item.id)}
                          aria-label={`Delete ${item.title}`}
                          className="p-1.5 text-slate-400 hover:text-red-700 rounded-md cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </aside>

        {/* Right Stage: Sheet Toolbar + Printable Worksheet */}
        <main className="lg:col-span-8 space-y-4">
          {/* Quick Workspace Toolbar */}
          <div className="no-print bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {/* Printable vs Interactive Practice */}
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setInteractiveMode(false)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    !interactiveMode ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Print Sheet</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInteractiveMode(true)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    interactiveMode ? 'bg-white text-blue-800 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Self-Check Mode</span>
                </button>
              </div>

              {/* 1-Col vs 2-Col Compact */}
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setLayoutMode('standard')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    layoutMode === 'standard' ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  1-Col
                </button>
                <button
                  type="button"
                  onClick={() => setLayoutMode('compact_2col')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    layoutMode === 'compact_2col' ? 'bg-white text-slate-950 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  <Columns2 className="w-3.5 h-3.5" />
                  <span>2-Col</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyMarkdown}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {copiedMarkdown ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedMarkdown ? 'Copied' : 'Markdown'}</span>
              </button>

              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>CSV</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / PDF</span>
              </button>
            </div>
          </div>

          <WorksheetSheet
            title={customTitle}
            topicLabel={
              builderMode === 'mixed'
                ? `Mixed Review (${activeTopics.length} topics)`
                : builderMode === 'custom'
                  ? customTopicName.trim() || 'Custom Topic'
                  : currentTopicMeta.label
            }
            subjectLabel={
              builderMode === 'mixed'
                ? 'STEM Assessment'
                : builderMode === 'custom'
                  ? customSubjectName.trim() || 'Custom Subject'
                  : SUBJECT_LABELS[subject]
            }
            teacherName={teacherName}
            schoolName={schoolName}
            timeLimit={timeLimit.trim() || undefined}
            showStudentFields={showStudentFields}
            showDiagrams={showDiagrams}
            showMarks={showMarks}
            showAnswers={showAnswers}
            showWatermark={!isProActive}
            layoutMode={layoutMode}
            interactiveMode={interactiveMode}
            sections={sections}
            onRegenerateQuestion={handleRegenerateQuestion}
          />
        </main>
      </div>
    </div>
  );
}
