# ProblemForge AI — Full System Architecture, Plan, Scope & Functionalities
Prepared 16 Dec 2026 · Owner: Aabid · Status: MVP engine built & tested; full system build in progress

---

## 1. Product definition

**ProblemForge AI** is a subscription web app that generates printable Grades 6–12
**Math & Physics worksheets** for teachers and online tutors in under 60 seconds,
with verified answer keys, step-by-step solutions, and three difficulty levels
(Support / Core / Challenge) from one click.

**Core promise:** *Answers you can trust.* Questions come from a deterministic,
code-verified engine — not raw AI text. AI is used only where it cannot break
correctness (word-problem wording, explanations), and every AI output is
re-checked in code before a teacher sees it.

**Business goal:** build to $1,500–3,000/month verified profit in 6 months,
then sell on Flippa at 1.5–2.5× annual profit (target $27K–90K exit).

### Target users
| Segment | Need | Willingness to pay |
|---|---|---|
| Secondary math/physics teachers (US/UK/intl) | Daily practice, homework, differentiation | $7/mo out of pocket |
| Online tutors (Preply, Superprof, independent) | Homework sets, branded sheets, solutions to send | $7–19/mo |
| Homeschool parents (secondary) | Structured practice with answers | $7/mo |
| School departments (Phase 3) | Shared library, seats | $19/mo per 5 seats |

### Why this wins (market position)
- Generic AI teacher tools (MagicSchool $99.96/yr, Eduaide $49.99/yr) make
  teachers verify every math answer; diagrams are weak.
- Free generators (Math-Aids, Math-Drills) stop at elementary drills.
- Kuta Software ($150/program) is desktop-only, math-only, no differentiation.
- Flippa proof: PhonicsMaker (teacher AI SaaS, 428 subscribers) sold-status at
  $65,000 asking, 187 watchers.

---

## 2. Scope

### In scope — Phase 1 (MVP, built)
- Landing page with live demo + waitlist
- Worksheet generator: 21 topics (15 Math, 6 Physics), 3 levels, 5–20 questions
- Answer key + step-by-step solutions, show/hide toggle
- Regenerate any single question with fresh numbers
- All-3-levels generation in one click
- Teacher name/school branding on sheet header
- Print / Save-as-PDF export
- Local library (save, reopen, delete worksheets)
- Free-plan usage counter (5 worksheets/month)

### In scope — Phase 2 (full system, in progress)
- Accounts: email magic-link + Google sign-in (Supabase Auth)
- Cloud library synced per user; usage limits enforced server-side
- Payments: Paddle subscription ($7/mo, $59/yr, founding $39/yr), webhooks
  upgrading/downgrading plan automatically
- Server-side generation API (`/api/generate`) so limits cannot be bypassed
- Waitlist storage + launch email list
- SEO topic pages: one free generator page per topic (21 pages)
- Analytics: signups, activation, MRR, churn (Paddle + Plausible/PostHog)
- Admin view: users, subscribers, MRR, top topics

### In scope — Phase 3 (growth, months 3–6)
- AI word problems + real-life contexts (Gemini), verified in code
- Diagrams: graphs, number lines, geometry figures (SVG)
- Grades 11–12 topics; GCSE/board exam-style questions
- Google Classroom / Google Forms export
- Team plan (5 seats), shared department library
- Referral program (1 month free per referral)

### Out of scope (deliberately)
- Student accounts, online grading, LMS replacement
- Lesson plans, rubrics, IEPs (MagicSchool territory — do not compete there)
- Mobile apps (responsive web only)
- Subjects beyond Math/Physics until $2K MRR
- School/district procurement sales (long cycles, kills flip timeline)

---

## 3. Functionalities (module by module)

### 3.1 Question Engine (the moat) — ✅ built, 18,900 tests, 0 errors
- 21 deterministic generators; each returns `{question, answer, solution}`
- Randomised numbers with level-based ranges (Support/Core/Challenge)
- Answers computed in code — mathematically guaranteed correct
- Shared library (`lib/engine.js`) used by browser AND server API, so the
  free demo and paid product can never disagree
- Phase 3: AI layer wraps engine questions in word-problem contexts;
  numeric core stays engine-generated and verified

**Math topics:** fractions, percentages, ratio, linear equations,
simultaneous equations, quadratics, indices, sequences, Pythagoras,
trigonometry, area, volume, probability, averages, gradient.
**Physics topics:** speed/motion, acceleration, forces, energy,
electricity, density/pressure.

### 3.2 Generator UI — ✅ built
Subject → topic → level → question count → generate; per-question
regenerate; all-levels mode; answer-key toggle; branding field;
print/PDF; save to library.

### 3.3 Accounts & Plans — 🔨 in progress
- Supabase Auth (magic link + Google), profile auto-created on signup
- Plans: `free` (5 worksheets/mo) / `pro` (unlimited, all levels,
  solutions, branding, no watermark)
- Usage counter resets monthly; enforced in API, not just UI

### 3.4 Billing — 🔨 in progress
- **Paddle** as merchant of record (Stripe does not support Pakistan;
  Lemon Squeezy closed to new sellers Nov 2026)
- Paddle.js checkout overlay; webhook verifies HMAC signature and
  updates `profiles.plan` on subscribe/cancel
- Annual plan pushed (fee 5% + $0.50/transaction; monthly payout
  by wire/Payoneer, $100 minimum)

### 3.5 Library — ✅ local, 🔨 cloud
Save/reopen/delete worksheets; Phase 2 syncs to Supabase with
row-level security (users see only their own sheets).

### 3.6 Marketing surface — ✅ landing, 🔨 SEO pages
Landing page with working demo, pricing, waitlist; 21 SEO topic pages
("quadratic equations worksheet generator" etc.) each with a free
mini-generator feeding signups; Pinterest/TpT/Shorts distribution.

### 3.7 Admin & metrics — Phase 2
Users, paying subscribers, MRR, churn, worksheets generated, top topics.
Monthly snapshot saved from Day 1 — this is the Flippa due-diligence pack.

---

## 4. Architecture

```
                        ┌─────────────────────────────────────────┐
   Teacher / Tutor ───► │  Vercel (hosting + serverless API)      │
                        │                                         │
                        │  index.html      Landing + live demo    │
                        │  app.html        Generator app          │
                        │  topics/*.html   21 SEO generator pages │
                        │  config.js       Public keys only       │
                        │                                         │
                        │  api/generate.js        Server engine   │
                        │  api/waitlist.js        Email capture   │
                        │  api/paddle-webhook.js  Plan sync       │
                        │  lib/engine.js          Shared engine   │
                        └───────┬──────────────┬──────────────────┘
                                │              │
                    ┌───────────▼───┐   ┌──────▼────────────────┐
                    │   Supabase    │   │   Paddle (MoR)        │
                    │  Auth (magic  │   │  Checkout, cards,     │
                    │  link/Google) │   │  VAT/tax, payouts to  │
                    │  Postgres DB  │   │  Pakistan (Payoneer)  │
                    │  Row-level    │   └───────────────────────┘
                    │  security     │
                    └───────────────┘
   Phase 3: Gemini API (word problems) — server-side only, verified output
```

### Stack choices & why
| Layer | Choice | Reason |
|---|---|---|
| Frontend | Static HTML/JS on Vercel | Zero build complexity, instant loads, free tier, easy Flippa transfer |
| API | Vercel serverless functions | Same repo/domain; secrets stay server-side |
| Auth + DB | Supabase | Free tier, Postgres, RLS, magic links; buyer can take over account |
| Payments | Paddle | Merchant of record; works from Pakistan; handles global VAT |
| AI (Ph.3) | Gemini Flash-Lite | ~$0.005/worksheet; Aabid already has API access |
| Domain | problemforgeai.com (available, purchase paused by Aabid) | Brandable, Math+Physics, exit-friendly |
| Analytics | Plausible/PostHog + Paddle reports | Verified numbers for Flippa buyers |

### Data model (Supabase Postgres)
- `profiles` — id, email, plan (free/pro), paddle_subscription_id,
  worksheets_this_month, usage_month, created_at
- `worksheets` — id, user_id, title, subject, topic, level,
  questions (JSONB), created_at
- `waitlist` — id, email (unique), created_at
- RLS: users read/write only their own rows; waitlist writable only
  via service-role API. **No student data is ever stored** (privacy
  selling point vs school tools; no COPPA/FERPA burden).

### API endpoints
| Endpoint | Method | Purpose | Auth |
|---|---|---|---|
| `/api/generate` | POST | Generate questions server-side | Phase 2: user JWT + plan limit |
| `/api/waitlist` | POST | Store launch email | Public, validated |
| `/api/paddle-webhook` | POST | Sync plan on subscribe/cancel | HMAC signature |

### Security rules
- Secret keys only in Vercel env vars; `config.js` holds public keys only
- Webhook signature verified before any plan change
- RLS on every table; service-role key never reaches the browser
- No passwords stored by us (Supabase Auth); no card data touches us (Paddle)

---

## 5. Plan & timeline

| Phase | When | Deliverable | Gate / target |
|---|---|---|---|
| 0 Validation | Days 1–7 | Landing + demo live, waitlist, 30 tutor outreaches, Paddle application | 100 waitlist OR 20 "I'd pay $7" — else change wedge |
| 1 MVP | ✅ Done | Engine (21 topics), generator UI, library, landing | 18,900-question test passed |
| 2 Full system | Days 8–14 | Auth, cloud library, Paddle checkout+webhooks, SEO pages, analytics, domain live | First paying subscriber |
| 3 Launch | Month 1 | Founding offer $39/yr (first 100), Product Hunt, teacher communities, Pinterest, TpT samples | 50–100 subscribers |
| 4 Growth | Months 2–3 | AI word problems, diagrams, Grades 11–12, referrals, weekly SEO+Shorts | 200+ subscribers, churn <8% |
| 5 Scale | Months 4–6 | Team plan, Classroom export, exam-style packs | 300–430 subscribers ≈ $2,100–3,000 MRR |
| 6 Exit | Month 6+ | Flippa listing with verified Paddle revenue, SOP, transfer pack | 1.5–2.5× annual profit |

### Unit economics
- Price $7/mo or $59/yr; AI cost ~$0.005/worksheet; hosting ~$0–20/mo
- Paddle fee 5% + $0.50 → annual plan nets ≈ $55.55/subscriber/year
- 100 subs ≈ $700 MRR · 300 ≈ $2,100 MRR · 428 ≈ $3,000 MRR (PhonicsMaker level)
- Gross margin 85%+; break-even at ~4 subscribers

### Flippa-exit architecture (from Day 1)
Separate domain, Paddle, Supabase, Vercel and analytics accounts under the
product (not ZalvixTech/personal); monthly MRR/churn/traffic snapshots;
1-page operations SOP (<2 hrs/week); clean transferable codebase with README.
Buyers pay for verified, transferable cash flow — the system is built so
Aabid can hand over every account in one day.

---

## 6. Risks & mitigations
| Risk | Mitigation |
|---|---|
| MagicSchool adds strong math/diagrams | Speed + depth: physics, differentiation, correctness guarantee |
| Summer churn (Jun–Aug) | Annual plans, exam-season features, founding lock-in |
| Paddle approval delay/rejection | Apply Week 1; Polar as backup MoR |
| AI answer errors | Deterministic engine; AI output verified in code or dropped |
| Free-tool competition | Secondary grades + solutions + levels free tools don't offer |
| Domain squatting while paused | Buy problemforgeai.com before public launch posts |

## 7. Current status (16 Dec 2026)
- ✅ Market/Flippa research, niche chosen, name chosen (ProblemForgeAI)
- ✅ Landing page with live demo (`index.html`)
- ✅ MVP generator app (`app.html`) — 21 topics, tested 18,900 questions, 0 errors
- ✅ Shared engine (`lib/engine.js`), API functions, DB schema, webhook, config, Vercel config
- 🔨 Account panel + Supabase/Paddle wiring in app (in progress, paused for this doc)
- ⏸ Domain purchase (paused by Aabid: "abhi ni") — problemforgeai.com still available at last check
- ⬜ Supabase + Paddle accounts (need Aabid's signup/approval), SEO pages, deploy, validation outreach
