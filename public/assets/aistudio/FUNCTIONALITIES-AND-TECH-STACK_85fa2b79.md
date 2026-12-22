# ProblemForge AI — All Functionalities (Module-wise) & Tech Stack
Prepared 16 Dec 2026 · Companion to SYSTEM-ARCHITECTURE.md
Status key: ✅ built · 🔨 in progress · 📋 planned (phase noted)

---

## PART A — FUNCTIONALITIES BY MODULE

### Module 1: Landing & Marketing Site ✅
**File:** `index.html`
- Hero with value proposition ("Printable worksheets in 60 seconds. Answer key included. Always correct.")
- Live working demo embedded (4 topics, 3 levels, answer-key toggle, print)
- "Why teachers switch" feature cards (correctness, differentiation, diagrams, fresh numbers, tutors, price)
- Pricing section: Free $0 / Pro $7/mo or $59/yr, founding price badge
- Waitlist section with email capture form
- Link into full generator app (`app.html`)
- Responsive (mobile/tablet/desktop), print stylesheet

### Module 2: Waitlist & Launch List ✅ form / 🔨 storage
**Files:** `index.html` (form), `api/waitlist.js` (storage)
- Email validation (format check, lower-casing, duplicate-safe)
- Stores to Supabase `waitlist` table via service-role API
- Honest fallback: if storage not configured, API returns `stored:false`
  (never fakes success); form keeps local copy meanwhile
- Purpose: validation gate (100 emails) + founding-offer launch list

### Module 3: Accounts & Authentication 🔨
**Files:** `app.html` (account panel), `config.js`, Supabase Auth
- Email magic-link sign-in (no passwords for us to store)
- Google sign-in
- Profile auto-created on signup (DB trigger → `profiles` row, plan=free)
- Session persistence; sign-out
- Graceful state when Supabase keys not yet configured ("launch setup pending" → waitlist)

### Module 4: Question Engine (core IP) ✅
**File:** `lib/engine.js` — shared by browser + server API
- 21 deterministic generators, each returns `{question, answer, solution}`
- **Math (15):** fractions, percentages, ratio & proportion, linear equations,
  simultaneous equations, quadratic equations, indices/exponents, sequences
  (nth term), Pythagoras, trigonometry, area & perimeter, volume,
  probability, mean/median/mode, gradient of a line
- **Physics (6):** speed & motion, acceleration, forces (F=ma), energy
  (KE & PE), electricity (V=IR), density & pressure
- Randomised numbers per generation; level-based difficulty ranges
  (Support = friendly numbers, Challenge = negatives, reverse problems,
  multi-step, without-replacement probability, etc.)
- Answers computed in code — mathematically guaranteed, never AI-guessed
- Tested: 21 topics × 3 levels × 300 runs = 18,900 questions, 0 errors
- Extensible: new topic = one generator function + one registry entry

### Module 5: Worksheet Generator UI ✅
**File:** `app.html`
- Controls: subject → topic (auto-filled), level, question count (5/10/15/20)
- One-click generate; instant render
- Teacher name/school branding field printed on sheet header
- Name/Date lines for students; clean classroom-ready layout
- Plan badge showing free worksheets remaining

### Module 6: Differentiation ✅
- Support / Core / Challenge versions of any topic
- "Generate all 3 levels" — one click produces all three sets in one sheet
- Same topic, level-appropriate number ranges and problem types

### Module 7: Answer Key & Solutions ✅
- Every question carries a computed answer + step-by-step solution
- Show/hide toggle (teacher view vs student printout)
- Solutions written in classroom language (e.g. "Collect x terms…")

### Module 8: Per-Question Regeneration ✅
- ↻ button on every question: fresh numbers, same skill/level
- Use cases: anti-copying variants, retests, homework vs classwork

### Module 9: Print & PDF Export ✅
- Browser print stylesheet: only the worksheet prints (no UI chrome)
- Save-as-PDF via print dialog; answer key included only if toggled on

### Module 10: Worksheet Library ✅ local / 🔨 cloud
**Files:** `app.html`, Supabase `worksheets` table
- Save generated sheet with title, date, question count
- Reopen, delete; Phase 2 syncs per user account (RLS-protected)
- Stored as JSONB (questions + answers + solutions) — reprintable forever

### Module 11: Plans & Usage Limits ✅ counter / 🔨 server enforcement
- Free: 5 worksheets/month, core features, watermark (Phase 2)
- Pro: unlimited, all levels, solutions, branding, no watermark
- Monthly usage counter with automatic month reset (`profiles` table)
- Enforcement moves server-side (`/api/generate` + JWT) so limits
  cannot be bypassed by editing the page

### Module 12: Billing & Subscriptions 🔨
**Files:** `config.js` (Paddle client token/price ID), Paddle.js checkout
- Paddle checkout overlay: $7/month, $59/year, founding $39/year
- Cards, PayPal etc. handled by Paddle; global VAT/sales tax handled by Paddle
- Customer portal for cancel/update card (Paddle-hosted)
- Payouts to Pakistan via wire/Payoneer (monthly, $100 minimum)
- Why Paddle: Stripe does not support Pakistan-based sellers;
  Lemon Squeezy closed to new sellers 16 Nov 2026

### Module 13: Payment Webhooks 🔨
**File:** `api/paddle-webhook.js`
- Receives subscription created/activated/updated/cancelled events
- Verifies Paddle HMAC-SHA256 signature before trusting any event
- Updates `profiles.plan` (free ↔ pro) + stores subscription ID
- Idempotent-safe: unknown/duplicate events return OK without side effects

### Module 14: Server API Layer ✅
**Files:** `api/generate.js`, `api/waitlist.js`, `api/paddle-webhook.js`
- `POST /api/generate` — validated topic/level/count (max 30), server-side engine
- `POST /api/waitlist` — validated email capture to DB
- `POST /api/paddle-webhook` — signed plan sync
- Secrets only in Vercel env vars; nothing sensitive in browser code

### Module 15: Database 🔨 schema ✅ written
**File:** `supabase/schema.sql`
- `profiles` — user, email, plan, subscription ID, monthly usage
- `worksheets` — saved sheets per user (JSONB questions)
- `waitlist` — launch emails (unique)
- Row-Level Security on all tables: users access only their own data;
  waitlist writable only via service-role API
- **No student data stored anywhere** — privacy advantage, no COPPA/FERPA load

### Module 16: SEO Topic Pages 📋 Phase 2
**Folder:** `topics/` (generator script planned)
- One page per topic: "Quadratic Equations Worksheet Generator", etc. (21 pages)
- Each page: free mini-generator (5 questions) + sample sheet + signup CTA
- Targets teacher search traffic ("…worksheet generator", "…worksheet with answers")
- Internal linking to app + related topics; sitemap + meta tags

### Module 17: AI Word Problems 📋 Phase 3
- Gemini Flash-Lite wraps engine questions in real-life contexts
  (shopping, sports, travel) matched to grade level
- Numeric core stays engine-generated; AI text checked before display;
  failed check → plain question shown instead (never a wrong answer)
- Cost ≈ $0.005 per worksheet; server-side only, key never in browser

### Module 18: Diagrams & Graphs 📋 Phase 3
- SVG-generated: linear/quadratic graphs, number lines, geometry figures,
  physics setups (forces, circuits)
- Deterministic drawing from the same numbers as the question — always matches

### Module 19: Growth Features 📋 Phase 3
- Google Classroom / Google Forms export
- Team plan: 5 seats, shared department library ($19/mo)
- Referral program: 1 month free per referred subscriber
- Grades 11–12 topics; GCSE/board exam-style question packs

### Module 20: Admin, Analytics & Exit Pack 📋 Phase 2
- Metrics: signups, activation (first worksheet), subscribers, MRR, churn,
  worksheets generated, top topics
- Monthly snapshot saved from Day 1 (Flippa due-diligence evidence)
- Operations SOP (<2 hrs/week), account-transfer checklist
  (domain, Vercel, Supabase, Paddle, analytics — all under the product)

---

## PART B — TECH STACK

| Layer | Technology | Purpose | Cost |
|---|---|---|---|
| Frontend | HTML5 + CSS3 + Vanilla JavaScript (ES6) | Landing, app, demo; no framework = fast, simple, easy to transfer | $0 |
| Hosting / CDN | Vercel | Static hosting, global CDN, HTTPS, custom domain | Free tier |
| Server API | Vercel Serverless Functions (Node.js) | Generate, waitlist, webhook endpoints | Free tier |
| Question engine | Vanilla JS module (`lib/engine.js`) | Deterministic, verified question generation | $0 |
| Auth | Supabase Auth | Magic-link + Google sign-in, sessions | Free tier |
| Database | Supabase Postgres + Row-Level Security | Profiles, worksheets, waitlist | Free tier |
| Payments | Paddle (Merchant of Record) + Paddle.js | Subscriptions, cards, VAT, Pakistan payouts | 5% + $0.50/txn |
| AI (Phase 3) | Google Gemini Flash-Lite API | Word-problem contexts, verified | ~$0.005/worksheet |
| Analytics | Plausible or PostHog + Paddle reports | Traffic, funnel, MRR/churn proof | Free/low |
| Domain | problemforgeai.com (available; purchase paused) | Brand + SEO + exit asset | ~$12/yr |
| Testing | Node.js test harness | 18,900-question engine validation | $0 |
| Config | `config.js` (public keys) + Vercel env vars (secrets) | Safe key separation | $0 |

### Why this stack
1. **No framework, no build step** — pages load instantly, any buyer/developer
   can maintain it, Flippa transfer is a folder + 4 accounts.
2. **One engine, two runtimes** — same `lib/engine.js` in browser and API;
   demo and paid product can never disagree on answers.
3. **Pakistan-proof payments** — Paddle MoR replaces unavailable Stripe and
   handles global tax; payouts via Payoneer/wire.
4. **Near-zero fixed cost** — free tiers until real revenue; break-even ≈
   4 subscribers. Gross margin 85%+.
5. **Privacy by design** — no student data, no passwords, no card data stored.

### Environment variables (Vercel, secret)
`SUPABASE_URL` · `SUPABASE_SERVICE_ROLE_KEY` · `PADDLE_WEBHOOK_SECRET`
(+ Phase 3: `GEMINI_API_KEY`)

### Public config (`config.js`, safe in browser)
`supabaseUrl` · `supabaseAnonKey` · `paddleClientToken` ·
`paddlePriceId` · `paddleEnv` (sandbox → production)

### Project structure
```
problemforgeai/
├── index.html                  Landing page + live demo + waitlist
├── app.html                    Generator app + library + account panel
├── config.js                   Public keys (fill after signups)
├── vercel.json                 Routing + security headers
├── lib/engine.js               Verified question engine (21 topics)
├── api/
│   ├── generate.js             Server-side generation
│   ├── waitlist.js             Email capture → DB
│   └── paddle-webhook.js       Subscription → plan sync (HMAC)
├── supabase/schema.sql         Tables + RLS + signup trigger
├── topics/                     SEO topic pages (Phase 2)
├── SYSTEM-ARCHITECTURE.md      Architecture, plan, scope
└── FUNCTIONALITIES-AND-TECH-STACK.md  (this file)
```
