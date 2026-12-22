import 'dotenv/config';
import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  TOPIC_CATALOG,
  generateAllLevelsSections,
  generateAntiCopyingVariants,
  generateMixedTopicQuestions,
  generateWorksheetQuestions,
  getTopicMeta,
} from './src/lib/engine.ts';
import type {
  AdminOverviewData,
  AnalyticsSummary,
  DifficultyLevel,
  GeneratedQuestion,
  PublicUser,
  SavedWorksheet,
  TopicId,
  UserPlan,
  UserRole,
  UserStatus,
  WorksheetSection,
} from './src/types/worksheet.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');
const FREE_MONTHLY_LIMIT = 5;

// In-memory fallback signing secret when SESSION_SECRET env var is not configured
const SIGNING_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16
    ? process.env.SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

interface StoredUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  plan: UserPlan;
  status: UserStatus;
  schoolName: string;
  teacherTitle: string;
  worksheetsThisMonth: number;
  usageMonth: string;
  totalWorksheetsCreated: number;
  trialUsed?: boolean;
  createdAt: string;
}

interface GenerationEvent {
  userId?: string;
  topics: TopicId[];
  customTopic?: string;
  level: string;
  questionCount: number;
  aiContextualized: boolean;
  createdAt: string;
}

interface AdminConfig {
  email?: string;
  passwordHash?: string;
  claimedAt?: string;
}

interface StoreData {
  users: StoredUser[];
  waitlist: Array<{ email: string; role?: string; createdAt: string }>;
  worksheets: SavedWorksheet[];
  events: GenerationEvent[];
  adminConfig: AdminConfig;
}

function currentMonthKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derivedBuf = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

function safeCompareText(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function getConfiguredAdminPasscode(): string | undefined {
  const raw = process.env.ADMIN_PASSCODE?.trim();
  if (!raw || raw === '""' || raw === "''" || raw.startsWith('MY_')) {
    return undefined;
  }
  return raw;
}

interface TokenPayload {
  sub: string;
  role: UserRole;
  email: string;
  exp: number;
}

function createAuthToken(payload: Omit<TokenPayload, 'exp'>): string {
  const fullPayload: TokenPayload = {
    ...payload,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', SIGNING_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyAuthToken(token: string): TokenPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SIGNING_SECRET)
    .update(encoded)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as TokenPayload;
    if (!parsed || typeof parsed.sub !== 'string' || typeof parsed.exp !== 'number') {
      return null;
    }
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function toPublicUser(u: StoredUser): PublicUser {
  const month = currentMonthKey();
  const used = u.usageMonth === month ? u.worksheetsThisMonth : 0;
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    plan: u.plan,
    status: u.status,
    schoolName: u.schoolName,
    teacherTitle: u.teacherTitle,
    worksheetsThisMonth: used,
    usageMonth: month,
    totalWorksheetsCreated: u.totalWorksheetsCreated,
    createdAt: u.createdAt,
  };
}

function readStore(): StoreData {
  try {
    if (!fs.existsSync(STORE_PATH)) {
      return { users: [], waitlist: [], worksheets: [], events: [], adminConfig: {} };
    }
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      waitlist: Array.isArray(parsed.waitlist) ? parsed.waitlist : [],
      worksheets: Array.isArray(parsed.worksheets) ? parsed.worksheets : [],
      events: Array.isArray(parsed.events) ? parsed.events : [],
      adminConfig: parsed.adminConfig && typeof parsed.adminConfig === 'object' ? parsed.adminConfig : {},
    };
  } catch {
    return { users: [], waitlist: [], worksheets: [], events: [], adminConfig: {} };
  }
}

function writeStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function recordGenerationEvent(event: GenerationEvent): void {
  const store = readStore();
  store.events = [event, ...store.events].slice(0, 500);
  if (event.userId) {
    const month = currentMonthKey();
    const user = store.users.find((u) => u.id === event.userId);
    if (user) {
      if (user.usageMonth !== month) {
        user.usageMonth = month;
        user.worksheetsThisMonth = 0;
      }
      user.worksheetsThisMonth += 1;
      user.totalWorksheetsCreated += 1;
    }
  }
  writeStore(store);
}

function extractNumbers(text: string): string[] {
  const matches = text.match(/-?\d+(?:\.\d+)?/g);
  return matches ? matches : [];
}

function verifyWrappedQuestion(originalQuestion: string, rewritten: string): boolean {
  if (!rewritten || rewritten.trim().length < 15 || rewritten.length > 550) {
    return false;
  }
  const origNums = extractNumbers(originalQuestion);
  const newNums = extractNumbers(rewritten);
  for (const num of origNums) {
    if (!newNums.includes(num)) {
      return false;
    }
  }
  return true;
}

async function contextualizeWithGemini(
  questions: GeneratedQuestion[],
  theme: string
): Promise<{ questions: GeneratedQuestion[]; aiAppliedCount: number; warning?: string }> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return {
      questions,
      aiAppliedCount: 0,
      warning: 'Gemini API key is not configured. Showing verified standard questions.',
    };
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const payload = questions.map((q) => ({
    id: q.id,
    topic: q.topicLabel,
    level: q.level,
    originalQuestion: q.originalQuestion,
  }));

  const prompt = `Rewrite each STEM problem below as a short, engaging real-world word problem set in the theme: "${theme}".
CRITICAL RULES:
1. Keep EVERY number, unit, chemical formula, algebraic equation, and coordinate point IDENTICAL to the original question so the existing computed answer remains 100% exact.
2. Do NOT solve the problem or reveal the answer inside the question text.
3. Keep each rewritten problem concise (1–3 sentences, classroom-ready for Grades 6–12).
4. If a question is purely symbolic (e.g. quadratic equation, logic expression, or indices), wrap it in a brief realistic framing while preserving the exact expression verbatim.

Questions:
${JSON.stringify(payload, null, 2)}`;

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input: prompt,
      system_instruction:
        'You are a secondary STEM curriculum writer. Preserve every numerical value, formula, and equation identically while adding concise real-world context.',
      generation_config: { thinking_level: 'low' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            items: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'string' },
                  rewrittenQuestion: { type: 'string' },
                },
                required: ['id', 'rewrittenQuestion'],
              },
            },
          },
          required: ['items'],
        },
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      return { questions, aiAppliedCount: 0, warning: 'Empty AI response; kept verified standard wording.' };
    }
    const parsed = JSON.parse(rawText) as { items?: Array<{ id: string; rewrittenQuestion: string }> };
    const map = new Map<string, string>();
    for (const item of parsed.items ?? []) {
      if (item && typeof item.id === 'string' && typeof item.rewrittenQuestion === 'string') {
        map.set(item.id, item.rewrittenQuestion.trim());
      }
    }

    let aiAppliedCount = 0;
    const updated = questions.map((q) => {
      const candidate = map.get(q.id);
      if (candidate && verifyWrappedQuestion(q.originalQuestion, candidate)) {
        aiAppliedCount += 1;
        return {
          ...q,
          question: candidate,
          aiContextualized: true,
        };
      }
      return q;
    });

    return { questions: updated, aiAppliedCount };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'AI contextualization failed';
    return {
      questions,
      aiAppliedCount: 0,
      warning: `Word-problem framing fallback applied (${msg}).`,
    };
  }
}

async function generateCustomTopicWithGemini(params: {
  customTopic: string;
  customSubject: string;
  gradeBand: string;
  focusNotes: string;
  level: string;
  variantLevel: DifficultyLevel;
  count: number;
  excludeQuestions?: string[];
}): Promise<WorksheetSection[]> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error(
      'GEMINI_API_KEY is not configured. Add your Gemini API key in Settings → Secrets to generate custom topics.'
    );
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const levelMarks: Record<DifficultyLevel, number> = {
    support: 2,
    core: 3,
    challenge: 4,
  };

  let requestedSections: Array<{
    level: DifficultyLevel;
    title: string;
    variantLabel?: string;
    count: number;
    instruction: string;
  }> = [];

  if (params.level === 'all_levels') {
    const perLevel = Math.max(2, Math.min(6, Math.round(params.count / 3) || 3));
    requestedSections = [
      {
        level: 'support',
        title: 'Set A · Support',
        count: perLevel,
        instruction: 'Foundational scaffolded problems suitable for Support level.',
      },
      {
        level: 'core',
        title: 'Set B · Core',
        count: perLevel,
        instruction: 'Grade-level standard mastery problems for Core level.',
      },
      {
        level: 'challenge',
        title: 'Set C · Challenge',
        count: perLevel,
        instruction: 'Multi-step extension and synthesis problems for Challenge level.',
      },
    ];
  } else if (params.level === 'variants_ab') {
    const perVersion = Math.max(1, Math.min(12, params.count));
    requestedSections = [
      {
        level: params.variantLevel,
        title: 'Version A',
        variantLabel: 'Version A',
        count: perVersion,
        instruction: `Version A (${params.variantLevel} difficulty).`,
      },
      {
        level: params.variantLevel,
        title: 'Version B',
        variantLabel: 'Version B',
        count: perVersion,
        instruction: `Version B (${params.variantLevel} difficulty) — parallel anti-copying problems testing the same concepts with DIFFERENT numbers, values, or scenarios from Version A.`,
      },
    ];
  } else {
    const safeLevel: DifficultyLevel =
      params.level === 'support' || params.level === 'challenge' ? params.level : 'core';
    requestedSections = [
      {
        level: safeLevel,
        title:
          safeLevel === 'support'
            ? 'Support Practice'
            : safeLevel === 'challenge'
              ? 'Challenge Extension'
              : 'Core Practice',
        count: Math.max(1, Math.min(15, params.count)),
        instruction: `Difficulty level: ${safeLevel}.`,
      },
    ];
  }

  const avoidText =
    params.excludeQuestions && params.excludeQuestions.length > 0
      ? `\nDo NOT repeat these existing questions:\n- ${params.excludeQuestions.slice(0, 10).join('\n- ')}`
      : '';

  const prompt = `Generate printable classroom worksheet problems for a custom curriculum topic.

Subject Area: ${params.customSubject || 'General Studies'}
Topic: ${params.customTopic}
Grade / Level: ${params.gradeBand || 'Grades 6–12'}
${params.focusNotes ? `Teacher Focus Notes: ${params.focusNotes}\n` : ''}
Sections to generate:
${requestedSections.map((s, idx) => `${idx + 1}. "${s.title}" — exact count: ${s.count} questions. ${s.instruction}`).join('\n')}
${avoidText}

Requirements for EVERY question:
1. "question": Clear, self-contained, classroom-ready problem statement (1–3 sentences). Use clean plain text and caret exponents like x^2 or 10^-3 when needed (no LaTeX dollar signs).
2. "answer": Concise, exact final answer (e.g., "6x + 5", "14.2 g", "O(n log n)", "Mitosis").
3. "solution": Accurate step-by-step worked solution verifying how the answer is obtained.
4. "marks": Integer mark weight (2 for Support, 3 for Core, 4 for Challenge).
5. Ensure all calculations, formulas, dates, and scientific facts are 100% accurate and mutually distinct across questions.`;

  const callCustomGemini = async () => {
    const delays = [1000, 2000];
    for (let attempt = 0; attempt <= delays.length; attempt += 1) {
      try {
        return await ai.interactions.create({
          model: 'gemini-4-hydrogen',
          input: prompt,
          system_instruction:
            'You are a meticulous secondary and AP educator writing accurate printable worksheets with verified answer keys and step-by-step solutions. Never use LaTeX $...$ delimiters; write clear plain text with ^ for exponents.',
          generation_config: { thinking_level: 'medium' },
          store: false,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: {
              type: 'object',
              properties: {
                sections: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      title: { type: 'string' },
                      questions: {
                        type: 'array',
                        items: {
                          type: 'object',
                          properties: {
                            question: { type: 'string' },
                            answer: { type: 'string' },
                            solution: { type: 'string' },
                            marks: { type: 'integer' },
                          },
                          required: ['question', 'answer', 'solution'],
                        },
                      },
                    },
                    required: ['title', 'questions'],
                  },
                },
              },
              required: ['sections'],
            },
          },
        });
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        const isTransient = /\b(503|429|UNAVAILABLE|RESOURCE_EXHAUSTED|high demand)\b/i.test(msg);
        if (!isTransient || attempt === delays.length) {
          throw err;
        }
        await new Promise((r) => setTimeout(r, delays[attempt]));
      }
    }
    throw new Error('AI service temporarily unavailable.');
  };

  const interaction = await callCustomGemini();

  const rawText = interaction.output_text?.trim();
  if (!rawText) {
    throw new Error('The AI model returned an empty response. Please try again.');
  }

  const parsed = JSON.parse(rawText) as {
    sections?: Array<{
      title?: string;
      questions?: Array<{
        question?: string;
        answer?: string;
        solution?: string;
        marks?: number;
      }>;
    }>;
  };

  if (!Array.isArray(parsed.sections) || parsed.sections.length === 0) {
    throw new Error('Could not parse generated worksheet sections.');
  }

  return requestedSections.map((reqSec, secIdx) => {
    const rawSec = parsed.sections?.[secIdx] ?? parsed.sections?.[0];
    const rawQs = Array.isArray(rawSec?.questions) ? rawSec.questions.slice(0, reqSec.count) : [];
    const questions: GeneratedQuestion[] = rawQs
      .filter((item) => item?.question && item?.answer && item?.solution)
      .map((item, qIdx) => {
        const qText = String(item.question).trim();
        const ansText = String(item.answer).trim();
        const solText = String(item.solution).trim();
        const marks =
          typeof item.marks === 'number' && item.marks >= 1 && item.marks <= 10
            ? Math.round(item.marks)
            : levelMarks[reqSec.level];
        return {
          id: `cust_${Date.now().toString(36)}_${secIdx}_${qIdx}_${crypto.randomBytes(3).toString('hex')}`,
          topic: 'custom',
          topicLabel: params.customTopic,
          subject: 'custom',
          level: reqSec.level,
          marks,
          question: qText,
          originalQuestion: qText,
          answer: ansText,
          solution: solText,
          numericCore: extractNumbers(ansText),
          aiContextualized: true,
        };
      });

    if (questions.length === 0) {
      throw new Error('No valid questions were produced for the requested custom topic.');
    }

    return {
      level: reqSec.level,
      title: reqSec.title,
      variantLabel: reqSec.variantLabel,
      questions,
    };
  });
}

interface AuthenticatedContext {
  id: string;
  email: string;
  role: UserRole;
  user?: StoredUser;
}

function getAuthFromRequest(req: express.Request): AuthenticatedContext | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  const token = header.slice(7).trim();
  const payload = verifyAuthToken(token);
  if (!payload) return null;

  if (payload.sub === 'env_admin' && payload.role === 'admin') {
    return { id: 'env_admin', email: payload.email, role: 'admin' };
  }

  const store = readStore();
  const found = store.users.find((u) => u.id === payload.sub);
  if (!found || found.status === 'suspended') return null;

  return {
    id: found.id,
    email: found.email,
    role: found.role,
    user: found,
  };
}

function requireUser(
  req: express.Request,
  res: express.Response
): AuthenticatedContext | null {
  const ctx = getAuthFromRequest(req);
  if (!ctx) {
    res.status(401).json({ error: 'Authentication required.' });
    return null;
  }
  return ctx;
}

function requireAdmin(
  req: express.Request,
  res: express.Response
): AuthenticatedContext | null {
  const ctx = getAuthFromRequest(req);
  if (!ctx) {
    res.status(401).json({ error: 'Admin authentication required.' });
    return null;
  }
  if (ctx.role !== 'admin') {
    res.status(403).json({ error: 'Admin privileges required.' });
    return null;
  }
  return ctx;
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  const validTopicIds = new Set<string>(TOPIC_CATALOG.map((t) => t.id));
  const validLevels = new Set<string>(['support', 'core', 'challenge']);
  const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // ---------- Auth & User Panel Routes ----------
  app.post('/api/auth/register', (req, res) => {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim().slice(0, 80) : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const schoolName =
      typeof req.body?.schoolName === 'string' ? req.body.schoolName.trim().slice(0, 100) : '';

    if (!name || name.length < 2) {
      res.status(400).json({ error: 'Please enter your name.' });
      return;
    }
    if (!emailRegex.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (password.length < 8) {
      res.status(400).json({ error: 'Password must be at least 8 characters.' });
      return;
    }

    const store = readStore();
    if (store.users.some((u) => u.email === email)) {
      res.status(409).json({ error: 'An account with this email already exists.' });
      return;
    }

    const month = currentMonthKey();
    const newUser: StoredUser = {
      id: `usr_${crypto.randomBytes(8).toString('hex')}`,
      name,
      email,
      passwordHash: hashPassword(password),
      role: 'user',
      plan: 'free',
      status: 'active',
      schoolName,
      teacherTitle: name,
      worksheetsThisMonth: 0,
      usageMonth: month,
      totalWorksheetsCreated: 0,
      createdAt: new Date().toISOString(),
    };

    store.users.unshift(newUser);
    writeStore(store);

    const token = createAuthToken({
      sub: newUser.id,
      role: newUser.role,
      email: newUser.email,
    });

    res.json({ ok: true, token, user: toPublicUser(newUser) });
  });

  app.post('/api/auth/login', (req, res) => {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!emailRegex.test(email) || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const store = readStore();
    const user = store.users.find((u) => u.email === email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }
    if (user.status === 'suspended') {
      res.status(403).json({ error: 'This account has been suspended by an administrator.' });
      return;
    }

    const month = currentMonthKey();
    if (user.usageMonth !== month) {
      user.usageMonth = month;
      user.worksheetsThisMonth = 0;
      writeStore(store);
    }

    const token = createAuthToken({
      sub: user.id,
      role: user.role,
      email: user.email,
    });

    res.json({ ok: true, token, user: toPublicUser(user) });
  });

  app.get('/api/auth/me', (req, res) => {
    const ctx = requireUser(req, res);
    if (!ctx) return;

    if (ctx.user) {
      res.json({ ok: true, user: toPublicUser(ctx.user) });
      return;
    }

    // Env admin identity
    res.json({
      ok: true,
      user: {
        id: 'env_admin',
        name: 'Administrator',
        email: ctx.email,
        role: 'admin',
        plan: 'pro',
        status: 'active',
        schoolName: 'ProblemForge Admin',
        teacherTitle: 'Administrator',
        worksheetsThisMonth: 0,
        usageMonth: currentMonthKey(),
        totalWorksheetsCreated: 0,
        createdAt: new Date().toISOString(),
      } satisfies PublicUser,
    });
  });

  app.patch('/api/user/profile', (req, res) => {
    const ctx = requireUser(req, res);
    if (!ctx) return;
    if (!ctx.user) {
      res.status(400).json({ error: 'Built-in env administrator profile cannot be edited here.' });
      return;
    }

    const name = typeof req.body?.name === 'string' ? req.body.name.trim().slice(0, 80) : undefined;
    const schoolName =
      typeof req.body?.schoolName === 'string'
        ? req.body.schoolName.trim().slice(0, 100)
        : undefined;
    const teacherTitle =
      typeof req.body?.teacherTitle === 'string'
        ? req.body.teacherTitle.trim().slice(0, 80)
        : undefined;

    const store = readStore();
    const target = store.users.find((u) => u.id === ctx.id);
    if (!target) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }

    if (name && name.length >= 2) target.name = name;
    if (schoolName !== undefined) target.schoolName = schoolName;
    if (teacherTitle !== undefined) target.teacherTitle = teacherTitle;
    writeStore(store);

    res.json({ ok: true, user: toPublicUser(target) });
  });

  app.post('/api/user/start-trial', (req, res) => {
    const ctx = requireUser(req, res);
    if (!ctx || !ctx.user) return;

    const store = readStore();
    const target = store.users.find((u) => u.id === ctx.id);
    if (!target) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }
    if (target.plan === 'pro') {
      res.json({ ok: true, user: toPublicUser(target) });
      return;
    }
    if (target.trialUsed) {
      res.status(400).json({ error: 'Pro trial has already been used on this account.' });
      return;
    }
    target.plan = 'pro';
    target.trialUsed = true;
    writeStore(store);
    res.json({ ok: true, user: toPublicUser(target) });
  });

  app.get('/api/user/overview', (req, res) => {
    const ctx = requireUser(req, res);
    if (!ctx) return;

    const store = readStore();
    const mySheets = store.worksheets.filter((w) => w.userId === ctx.id);
    const myEvents = store.events.filter((e) => e.userId === ctx.id).slice(0, 20);
    const userObj = ctx.user
      ? toPublicUser(ctx.user)
      : ({
          id: 'env_admin',
          name: 'Administrator',
          email: ctx.email,
          role: 'admin',
          plan: 'pro',
          status: 'active',
          schoolName: 'ProblemForge Admin',
          teacherTitle: 'Administrator',
          worksheetsThisMonth: 0,
          usageMonth: currentMonthKey(),
          totalWorksheetsCreated: 0,
          createdAt: new Date().toISOString(),
        } satisfies PublicUser);

    res.json({
      ok: true,
      user: userObj,
      savedWorksheets: mySheets,
      recentEvents: myEvents,
    });
  });

  // ---------- Admin Setup & Auth Routes ----------
  app.get('/api/admin/status', (_req, res) => {
    const envPasscode = getConfiguredAdminPasscode();
    const store = readStore();
    const claimed = Boolean(envPasscode) || Boolean(store.adminConfig.passwordHash);
    res.json({
      claimed,
      envConfigured: Boolean(envPasscode),
    });
  });

  app.post('/api/admin/setup', (req, res) => {
    const envPasscode = getConfiguredAdminPasscode();
    const store = readStore();

    if (envPasscode || store.adminConfig.passwordHash) {
      res.status(409).json({ error: 'Admin access is already configured. Please sign in.' });
      return;
    }

    const email =
      typeof req.body?.email === 'string' && emailRegex.test(req.body.email.trim().toLowerCase())
        ? req.body.email.trim().toLowerCase()
        : 'admin@problemforgeai.com';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 8) {
      res.status(400).json({ error: 'Admin password must be at least 8 characters.' });
      return;
    }

    const pwdHash = hashPassword(password);
    store.adminConfig = {
      email,
      passwordHash: pwdHash,
      claimedAt: new Date().toISOString(),
    };

    const month = currentMonthKey();
    let adminUser = store.users.find((u) => u.email === email);
    if (!adminUser) {
      adminUser = {
        id: `usr_admin_${crypto.randomBytes(6).toString('hex')}`,
        name: 'Platform Admin',
        email,
        passwordHash: pwdHash,
        role: 'admin',
        plan: 'pro',
        status: 'active',
        schoolName: 'ProblemForge AI',
        teacherTitle: 'Administrator',
        worksheetsThisMonth: 0,
        usageMonth: month,
        totalWorksheetsCreated: 0,
        createdAt: new Date().toISOString(),
      };
      store.users.unshift(adminUser);
    } else {
      adminUser.role = 'admin';
      adminUser.plan = 'pro';
      adminUser.passwordHash = pwdHash;
    }

    writeStore(store);

    const token = createAuthToken({
      sub: adminUser.id,
      role: 'admin',
      email: adminUser.email,
    });

    res.json({ ok: true, token, user: toPublicUser(adminUser) });
  });

  app.post('/api/auth/admin-login', (req, res) => {
    const passcode = typeof req.body?.password === 'string' ? req.body.password : '';
    const emailInput = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const envPasscode = getConfiguredAdminPasscode();

    if (!passcode) {
      res.status(400).json({ error: 'Passcode or password is required.' });
      return;
    }

    // Check environment passcode first if configured
    if (envPasscode && safeCompareText(passcode, envPasscode)) {
      const adminEmail = emailInput || 'admin@problemforgeai.com';
      const token = createAuthToken({
        sub: 'env_admin',
        role: 'admin',
        email: adminEmail,
      });
      res.json({
        ok: true,
        token,
        user: {
          id: 'env_admin',
          name: 'Administrator',
          email: adminEmail,
          role: 'admin',
          plan: 'pro',
          status: 'active',
          schoolName: 'ProblemForge Admin',
          teacherTitle: 'Administrator',
          worksheetsThisMonth: 0,
          usageMonth: currentMonthKey(),
          totalWorksheetsCreated: 0,
          createdAt: new Date().toISOString(),
        } satisfies PublicUser,
      });
      return;
    }

    const store = readStore();
    if (!store.adminConfig.passwordHash) {
      res.status(envPasscode ? 401 : 400).json({
        error: envPasscode ? 'Invalid admin passcode.' : 'Admin has not been claimed yet.',
      });
      return;
    }

    // Check claimed admin user or any user with role === 'admin'
    const adminUser =
      (emailInput
        ? store.users.find((u) => u.email === emailInput && u.role === 'admin')
        : store.users.find((u) => u.role === 'admin')) ?? null;

    const hashToCheck = adminUser?.passwordHash ?? store.adminConfig.passwordHash;
    if (!verifyPassword(passcode, hashToCheck)) {
      res.status(401).json({ error: 'Invalid admin credentials.' });
      return;
    }

    if (adminUser) {
      const token = createAuthToken({
        sub: adminUser.id,
        role: 'admin',
        email: adminUser.email,
      });
      res.json({ ok: true, token, user: toPublicUser(adminUser) });
      return;
    }

    const fallbackEmail = store.adminConfig.email || 'admin@problemforgeai.com';
    const token = createAuthToken({
      sub: 'env_admin',
      role: 'admin',
      email: fallbackEmail,
    });
    res.json({
      ok: true,
      token,
      user: {
        id: 'env_admin',
        name: 'Administrator',
        email: fallbackEmail,
        role: 'admin',
        plan: 'pro',
        status: 'active',
        schoolName: 'ProblemForge Admin',
        teacherTitle: 'Administrator',
        worksheetsThisMonth: 0,
        usageMonth: currentMonthKey(),
        totalWorksheetsCreated: 0,
        createdAt: new Date().toISOString(),
      } satisfies PublicUser,
    });
  });

  // ---------- Protected Admin Panel Routes ----------
  app.get('/api/admin/overview', (req, res) => {
    const adminCtx = requireAdmin(req, res);
    if (!adminCtx) return;

    const store = readStore();
    const publicUsers = store.users.map(toPublicUser);
    const proUsers = publicUsers.filter((u) => u.plan === 'pro' && u.role !== 'admin').length;
    const freeUsers = publicUsers.filter((u) => u.plan === 'free').length;

    const topicCounts = new Map<TopicId, number>();
    let totalQuestionsGenerated = 0;
    for (const ev of store.events) {
      totalQuestionsGenerated += ev.questionCount;
      for (const t of ev.topics) {
        topicCounts.set(t, (topicCounts.get(t) ?? 0) + 1);
      }
    }

    const topicBreakdown = Array.from(topicCounts.entries())
      .map(([topic, count]) => ({
        topic,
        label: getTopicMeta(topic).label,
        count,
      }))
      .sort((a, b) => b.count - a.count);

    const overview: AdminOverviewData = {
      metrics: {
        totalUsers: publicUsers.length,
        proUsers,
        freeUsers,
        estimatedMrrUsd: proUsers * 7,
        totalSheetsGenerated: store.events.length,
        totalQuestionsGenerated,
        savedWorksheetsCount: store.worksheets.length,
        waitlistCount: store.waitlist.length,
      },
      users: publicUsers,
      waitlist: store.waitlist,
      recentEvents: store.events.slice(0, 25),
      topicBreakdown,
    };

    res.json(overview);
  });

  app.patch('/api/admin/users/:id', (req, res) => {
    const adminCtx = requireAdmin(req, res);
    if (!adminCtx) return;

    const { id } = req.params;
    const store = readStore();
    const user = store.users.find((u) => u.id === id);
    if (!user) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }

    const { plan, status, role, resetQuota } = req.body as {
      plan?: UserPlan;
      status?: UserStatus;
      role?: UserRole;
      resetQuota?: boolean;
    };

    if (plan === 'free' || plan === 'pro') user.plan = plan;
    if (status === 'active' || status === 'suspended') {
      if (user.id !== adminCtx.id) user.status = status;
    }
    if (role === 'user' || role === 'admin') {
      if (user.id !== adminCtx.id) user.role = role;
    }
    if (resetQuota) {
      user.worksheetsThisMonth = 0;
      user.usageMonth = currentMonthKey();
    }

    writeStore(store);
    res.json({ ok: true, user: toPublicUser(user) });
  });

  app.delete('/api/admin/waitlist/:email', (req, res) => {
    const adminCtx = requireAdmin(req, res);
    if (!adminCtx) return;

    const targetEmail = decodeURIComponent(req.params.email).toLowerCase();
    const store = readStore();
    store.waitlist = store.waitlist.filter((w) => w.email !== targetEmail);
    writeStore(store);
    res.json({ ok: true, waitlist: store.waitlist });
  });

  app.post('/api/admin/change-password', (req, res) => {
    const adminCtx = requireAdmin(req, res);
    if (!adminCtx) return;

    const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';
    if (newPassword.length < 8) {
      res.status(400).json({ error: 'New admin password must be at least 8 characters.' });
      return;
    }

    const store = readStore();
    const newHash = hashPassword(newPassword);
    store.adminConfig = {
      email: store.adminConfig.email || adminCtx.email,
      passwordHash: newHash,
      claimedAt: store.adminConfig.claimedAt || new Date().toISOString(),
    };
    const adminUser = store.users.find((u) => u.id === adminCtx.id || u.role === 'admin');
    if (adminUser) {
      adminUser.passwordHash = newHash;
    }
    writeStore(store);
    res.json({ ok: true });
  });

  // ---------- Generation & Tracking Routes ----------
  app.post('/api/generate', async (req, res) => {
    try {
      const authCtx = getAuthFromRequest(req);
      if (authCtx?.user) {
        const month = currentMonthKey();
        const used = authCtx.user.usageMonth === month ? authCtx.user.worksheetsThisMonth : 0;
        if (authCtx.user.plan === 'free' && authCtx.user.role !== 'admin' && used >= FREE_MONTHLY_LIMIT) {
          res.status(403).json({
            error: `Free plan limit (${FREE_MONTHLY_LIMIT} worksheets/month) reached. Upgrade in User Panel to continue.`,
          });
          return;
        }
      }

      const { topic, topics, level, variantLevel, count, contextualize, theme } = req.body as {
        topic?: string;
        topics?: string[];
        level?: string;
        variantLevel?: string;
        count?: number;
        contextualize?: boolean;
        theme?: string;
      };

      const resolvedTopics: TopicId[] = [];
      if (Array.isArray(topics)) {
        for (const t of topics) {
          if (validTopicIds.has(t)) resolvedTopics.push(t as TopicId);
        }
      }
      if (resolvedTopics.length === 0 && topic && validTopicIds.has(topic)) {
        resolvedTopics.push(topic as TopicId);
      }
      if (resolvedTopics.length === 0) {
        res.status(400).json({ error: 'Invalid or missing topic.' });
        return;
      }

      const safeCount = Math.max(1, Math.min(30, Number(count) || 5));
      let sections: WorksheetSection[] = [];
      let warning: string | undefined;
      let aiAppliedCount = 0;

      if (level === 'all_levels') {
        const perLevel = Math.max(2, Math.min(10, Math.round(safeCount / 3) || 4));
        sections = generateAllLevelsSections(resolvedTopics, perLevel);
      } else if (level === 'variants_ab') {
        const baseLevel: DifficultyLevel =
          variantLevel && validLevels.has(variantLevel)
            ? (variantLevel as DifficultyLevel)
            : 'core';
        sections = generateAntiCopyingVariants(resolvedTopics, baseLevel, safeCount);
      } else {
        const safeLevel: DifficultyLevel =
          level && validLevels.has(level) ? (level as DifficultyLevel) : 'core';
        sections = [
          {
            level: safeLevel,
            title:
              safeLevel === 'support'
                ? 'Support Practice'
                : safeLevel === 'challenge'
                  ? 'Challenge Extension'
                  : 'Core Practice',
            questions:
              resolvedTopics.length > 1
                ? generateMixedTopicQuestions(resolvedTopics, safeLevel, safeCount)
                : generateWorksheetQuestions(resolvedTopics[0], safeLevel, safeCount),
          },
        ];
      }

      if (contextualize) {
        const safeTheme = (theme || 'Everyday Science & Real Life').slice(0, 80);
        const allFlat = sections.flatMap((s) => s.questions);
        const result = await contextualizeWithGemini(allFlat, safeTheme);
        warning = result.warning;
        aiAppliedCount = result.aiAppliedCount;
        const byId = new Map(result.questions.map((q) => [q.id, q]));
        sections = sections.map((sec) => ({
          ...sec,
          questions: sec.questions.map((q) => byId.get(q.id) ?? q),
        }));
      }

      const totalGenerated = sections.reduce((sum, s) => sum + s.questions.length, 0);
      recordGenerationEvent({
        userId: authCtx?.id,
        topics: resolvedTopics,
        level: level || 'core',
        questionCount: totalGenerated,
        aiContextualized: Boolean(contextualize && aiAppliedCount > 0),
        createdAt: new Date().toISOString(),
      });

      res.json({
        ok: true,
        sections,
        aiAppliedCount,
        warning,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Generation error';
      res.status(500).json({ error: msg });
    }
  });

  app.post('/api/generate-custom', async (req, res) => {
    try {
      const authCtx = getAuthFromRequest(req);
      if (authCtx?.user) {
        const month = currentMonthKey();
        const used = authCtx.user.usageMonth === month ? authCtx.user.worksheetsThisMonth : 0;
        if (authCtx.user.plan === 'free' && authCtx.user.role !== 'admin' && used >= FREE_MONTHLY_LIMIT) {
          res.status(403).json({
            error: `Free plan limit (${FREE_MONTHLY_LIMIT} worksheets/month) reached. Upgrade in User Panel to continue.`,
          });
          return;
        }
      }

      const body = req.body as {
        customTopic?: string;
        customSubject?: string;
        gradeBand?: string;
        focusNotes?: string;
        level?: string;
        variantLevel?: string;
        count?: number;
      };

      const customTopic = typeof body.customTopic === 'string' ? body.customTopic.trim().slice(0, 140) : '';
      if (customTopic.length < 2) {
        res.status(400).json({ error: 'Please enter a custom topic name (at least 2 characters).' });
        return;
      }

      const customSubject =
        typeof body.customSubject === 'string' && body.customSubject.trim()
          ? body.customSubject.trim().slice(0, 80)
          : 'STEM & General';
      const gradeBand =
        typeof body.gradeBand === 'string' && body.gradeBand.trim()
          ? body.gradeBand.trim().slice(0, 40)
          : 'Grades 6–12';
      const focusNotes =
        typeof body.focusNotes === 'string' ? body.focusNotes.trim().slice(0, 240) : '';

      const level = typeof body.level === 'string' ? body.level : 'core';
      const variantLevel: DifficultyLevel =
        body.variantLevel === 'support' || body.variantLevel === 'challenge'
          ? body.variantLevel
          : 'core';
      const safeCount = Math.max(1, Math.min(15, Number(body.count) || 5));

      const sections = await generateCustomTopicWithGemini({
        customTopic,
        customSubject,
        gradeBand,
        focusNotes,
        level,
        variantLevel,
        count: safeCount,
      });

      const totalGenerated = sections.reduce((sum, s) => sum + s.questions.length, 0);
      recordGenerationEvent({
        userId: authCtx?.id,
        topics: ['custom'],
        customTopic,
        level,
        questionCount: totalGenerated,
        aiContextualized: true,
        createdAt: new Date().toISOString(),
      });

      res.json({
        ok: true,
        sections,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Custom topic generation error';
      const status = msg.includes('GEMINI_API_KEY') ? 503 : 502;
      res.status(status).json({ error: msg });
    }
  });

  app.post('/api/generate-custom-question', async (req, res) => {
    try {
      const body = req.body as {
        customTopic?: string;
        customSubject?: string;
        gradeBand?: string;
        focusNotes?: string;
        level?: DifficultyLevel;
        excludeQuestions?: string[];
      };

      const customTopic = typeof body.customTopic === 'string' ? body.customTopic.trim().slice(0, 140) : '';
      if (customTopic.length < 2) {
        res.status(400).json({ error: 'Custom topic name is required.' });
        return;
      }

      const safeLevel: DifficultyLevel =
        body.level === 'support' || body.level === 'challenge' ? body.level : 'core';
      const sections = await generateCustomTopicWithGemini({
        customTopic,
        customSubject:
          typeof body.customSubject === 'string' && body.customSubject.trim()
            ? body.customSubject.trim().slice(0, 80)
            : 'STEM & General',
        gradeBand:
          typeof body.gradeBand === 'string' && body.gradeBand.trim()
            ? body.gradeBand.trim().slice(0, 40)
            : 'Grades 6–12',
        focusNotes: typeof body.focusNotes === 'string' ? body.focusNotes.trim().slice(0, 240) : '',
        level: safeLevel,
        variantLevel: safeLevel,
        count: 1,
        excludeQuestions: Array.isArray(body.excludeQuestions)
          ? body.excludeQuestions.filter((q): q is string => typeof q === 'string').slice(0, 10)
          : [],
      });

      const question = sections[0]?.questions[0];
      if (!question) {
        res.status(502).json({ error: 'Could not generate a replacement question.' });
        return;
      }
      res.json({ ok: true, question });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Replacement question error';
      const status = msg.includes('GEMINI_API_KEY') ? 503 : 502;
      res.status(status).json({ error: msg });
    }
  });

  app.post('/api/track', (req, res) => {
    const authCtx = getAuthFromRequest(req);
    const { topics, level, questionCount } = req.body as {
      topics?: string[];
      level?: string;
      questionCount?: number;
    };
    const filteredTopics = Array.isArray(topics)
      ? topics.filter((t): t is TopicId => validTopicIds.has(t))
      : [];
    if (filteredTopics.length === 0) {
      res.status(400).json({ error: 'No valid topics.' });
      return;
    }
    recordGenerationEvent({
      userId: authCtx?.id,
      topics: filteredTopics,
      level: level || 'core',
      questionCount: Math.max(1, Math.min(60, Number(questionCount) || 5)),
      aiContextualized: false,
      createdAt: new Date().toISOString(),
    });
    res.json({ ok: true });
  });

  app.get('/api/analytics', (_req, res) => {
    const store = readStore();
    const topicCounts = new Map<TopicId, number>();
    const levelBreakdown: Record<DifficultyLevel, number> = {
      support: 0,
      core: 0,
      challenge: 0,
    };
    let totalQuestionsGenerated = 0;
    let aiContextualizedSheets = 0;

    for (const ev of store.events) {
      totalQuestionsGenerated += ev.questionCount;
      if (ev.aiContextualized) aiContextualizedSheets += 1;
      for (const t of ev.topics) {
        topicCounts.set(t, (topicCounts.get(t) ?? 0) + 1);
      }
      if (ev.level === 'support' || ev.level === 'core' || ev.level === 'challenge') {
        levelBreakdown[ev.level] += 1;
      } else if (ev.level === 'all_levels') {
        levelBreakdown.support += 1;
        levelBreakdown.core += 1;
        levelBreakdown.challenge += 1;
      } else {
        levelBreakdown.core += 1;
      }
    }

    const topicBreakdown = Array.from(topicCounts.entries())
      .map(([topic, count]) => ({
        topic,
        label: getTopicMeta(topic).label,
        count,
      }))
      .sort((a, b) => b.count - a.count);

    const summary: AnalyticsSummary = {
      totalSheetsGenerated: store.events.length,
      totalQuestionsGenerated,
      aiContextualizedSheets,
      waitlistCount: store.waitlist.length,
      savedWorksheetsCount: store.worksheets.length,
      topicBreakdown,
      levelBreakdown,
      recentWaitlist: store.waitlist.slice(0, 10),
    };

    res.json(summary);
  });

  app.post('/api/waitlist', (req, res) => {
    const rawEmail = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const role = typeof req.body?.role === 'string' ? req.body.role.trim().slice(0, 60) : undefined;
    if (!emailRegex.test(rawEmail)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const store = readStore();
    const exists = store.waitlist.some((item) => item.email === rawEmail);
    if (!exists) {
      store.waitlist.unshift({
        email: rawEmail,
        role,
        createdAt: new Date().toISOString(),
      });
      writeStore(store);
    }

    res.json({
      ok: true,
      stored: true,
      alreadyJoined: exists,
      total: store.waitlist.length,
    });
  });

  // ---------- Worksheet Library Routes (Ownership-Scoped) ----------
  app.get('/api/worksheets', (req, res) => {
    const authCtx = getAuthFromRequest(req);
    if (!authCtx) {
      res.json({ worksheets: [] });
      return;
    }
    const store = readStore();
    const owned = store.worksheets.filter((w) => w.userId === authCtx.id);
    res.json({ worksheets: owned });
  });

  app.post('/api/worksheets', (req, res) => {
    const authCtx = requireUser(req, res);
    if (!authCtx) return;

    const sheet = req.body as SavedWorksheet | undefined;
    if (!sheet || !sheet.id || !sheet.title || !Array.isArray(sheet.sections)) {
      res.status(400).json({ error: 'Invalid worksheet payload.' });
      return;
    }
    const store = readStore();
    const ownedSheet: SavedWorksheet = {
      ...sheet,
      userId: authCtx.id,
    };
    const filtered = store.worksheets.filter(
      (w) => !(w.id === ownedSheet.id && w.userId === authCtx.id)
    );
    store.worksheets = [ownedSheet, ...filtered].slice(0, 200);
    writeStore(store);
    const owned = store.worksheets.filter((w) => w.userId === authCtx.id);
    res.json({ ok: true, worksheets: owned });
  });

  app.delete('/api/worksheets/:id', (req, res) => {
    const authCtx = requireUser(req, res);
    if (!authCtx) return;

    const { id } = req.params;
    const store = readStore();
    const target = store.worksheets.find((w) => w.id === id);
    if (!target) {
      res.status(404).json({ error: 'Worksheet not found.' });
      return;
    }
    if (target.userId !== authCtx.id && authCtx.role !== 'admin') {
      res.status(403).json({ error: 'Not authorized to delete this worksheet.' });
      return;
    }
    store.worksheets = store.worksheets.filter((w) => w.id !== id);
    writeStore(store);
    const owned = store.worksheets.filter((w) => w.userId === authCtx.id);
    res.json({ ok: true, worksheets: owned });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ProblemForge AI server listening on http://localhost:${PORT}`);
  });
}

startServer();
