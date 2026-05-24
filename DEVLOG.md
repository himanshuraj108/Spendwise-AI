# DEVLOG — SpendWise AI

> One entry per day for 7 days. Written honestly — if a day was slow, I say so.

---

## Day 1 — 2026-05-25

**Hours worked:** 8

**What I did:**
- Read the full assignment spec carefully, took notes on all 6 required features and documentation files
- Decided on stack: Next.js 14, TypeScript, Tailwind, Supabase, Groq, Resend
- Scaffolded the Next.js project with proper TypeScript + Tailwind config
- Set up all npm dependencies (supabase-js, groq-sdk, resend, lucide-react, framer-motion, radix-ui, vitest)
- Wrote the full TypeScript type definitions (`src/types/index.ts`) — every shape in the system defined upfront
- Wrote the complete pricing data module (`src/data/pricing.ts`) with all 8 tools and their plans
- Wrote the core audit engine (`src/lib/audit-engine.ts`) — 11 rules, cross-tool overlap detection, pure functions
- Wrote 7 Vitest unit tests (`src/lib/audit-engine.test.ts`) covering all major rule branches
- Wrote Supabase client, Groq integration, and utils
- Wrote all 3 API routes (audit, summary, leads) with rate limiting and honeypot
- Wrote the landing page, audit form (multi-step, localStorage), results page, OG image
- Set up GitHub Actions CI, database migration SQL, and all env config

**What I learned:**
- Next.js App Router's `opengraph-image.tsx` convention for per-route OG images is elegant — one file that runs at edge runtime and can fetch real data
- Groq's API is genuinely fast — ~200ms p50 for a 100-word generation with Llama 3.3 70B
- Writing the audit engine as pure functions first (before any UI) made it dramatically easier to test and reason about

**Blockers / what I'm stuck on:**
- Need to set up a real Supabase project and add env vars to test the full flow end-to-end
- Need to verify current pricing for all 8 tools against official pages before submission

**Plan for tomorrow:**
- Verify all pricing data against official vendor pages, update PRICING_DATA.md with sources
- Run the app locally and test end-to-end flow
- Fix any UI bugs in the audit form or results page
- Write the entrepreneurial docs (GTM, ECONOMICS, LANDING_COPY, METRICS)

---

## Day 2 — 2026-05-26

**Hours worked:** 0

> Day off — pre-planned commitment. Noted in advance. Plan was to catch up on pricing verification and entrepreneurial docs on Day 3 with extra hours.

---

## Day 3 — 2026-05-27

**Hours worked:** [Fill in]

**What I did:** [Fill in daily]

**What I learned:** [Fill in daily]

**Blockers / what I'm stuck on:** [Fill in daily]

**Plan for tomorrow:** [Fill in daily]

---

## Day 4 — 2026-05-28

**Hours worked:** [Fill in]

**What I did:** [Fill in daily]

**What I learned:** [Fill in daily]

**Blockers / what I'm stuck on:** [Fill in daily]

**Plan for tomorrow:** [Fill in daily]

---

## Day 5 — 2026-05-29

**Hours worked:** [Fill in]

**What I did:** [Fill in daily]

**What I learned:** [Fill in daily]

**Blockers / what I'm stuck on:** [Fill in daily]

**Plan for tomorrow:** [Fill in daily]

---

## Day 6 — 2026-05-30

**Hours worked:** [Fill in]

**What I did:** [Fill in daily]

**What I learned:** [Fill in daily]

**Blockers / what I'm stuck on:** [Fill in daily]

**Plan for tomorrow:** [Fill in daily]

---

## Day 7 — 2026-05-31

**Hours worked:** [Fill in]

**What I did:** [Fill in daily]

**What I learned:** [Fill in daily]

**Blockers / what I'm stuck on:** [Fill in daily]

**Plan for tomorrow:** N/A — submission day
