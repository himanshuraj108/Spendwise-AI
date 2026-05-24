# SpendWise AI

**A free AI spend auditor for startups.** Input what AI tools your team pays for — get an instant, finance-grade breakdown of where you're overspending and exactly how much you could save.

Built as part of the Credex internship assignment. SpendWise AI is a lead-generation product that Credex could plausibly ship to Product Hunt.

🚀 **Live URL:** https://spendwiseai.vercel.app

---

## Screenshots

> Add 3 screenshots or a Loom/YouTube link here after deployment.
>
> Suggested screenshots:
> 1. Landing page hero
> 2. Multi-step audit form (step 3 — tool details)
> 3. Results page with savings breakdown

---

## Quick Start

### Prerequisites
- Node.js 20+
- npm
- Supabase project (free at supabase.com)
- Groq API key (free at console.groq.com)
- Resend API key (free at resend.com, optional for email)

### Install & Run Locally

```bash
git clone https://github.com/yourusername/spendwise-ai
cd spendwise-ai
npm install

# Copy and fill in environment variables
cp .env.local.example .env.local
# Edit .env.local with your keys

# Set up database (run migrations/001_initial.sql in your Supabase SQL editor)

npm run dev
# → http://localhost:3000
```

### Run Tests

```bash
npm run test           # Vitest unit tests
npm run lint           # ESLint
npx tsc --noEmit       # TypeScript type check
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
# Add environment variables in Vercel dashboard
```

---

## Decisions

Five non-trivial trade-offs made during the build:

1. **Groq (free) over Anthropic for AI summaries**
   The assignment prefers Anthropic, but Groq offers Llama 3.3 70B on a free tier with near-zero latency. Since the assignment says to apply for free credits, and Groq is effectively instant, I chose Groq to avoid blocking the build on credit approval. The fallback template system means the tool works even without any AI key.

2. **Hardcoded audit rules over AI-generated recommendations**
   The audit engine is pure deterministic logic with cited pricing data. I deliberately avoided AI for the core math — a finance person should be able to read each rule and nod along. AI-generated recommendations would be harder to audit, explain, and defend. The assignment explicitly tests "knowing when not to use AI."

3. **Form state in `localStorage` over URL state or server-side sessions**
   URL state would make the form resumable across devices but leaks sensitive spend data in browser history. Server sessions would require auth. `localStorage` is the right scope: per-browser persistence for the duration of a session, no PII exposed in URLs.

4. **Public-ID system with PII stripping for shareable URLs**
   The results at `/results/[id]` show tools and savings numbers but never email, company name, or team size. This lets the URL be posted publicly (Twitter, Slack) without doxing the company. The full audit data is only in Supabase, accessible via service role key only.

5. **Honeypot spam protection over hCaptcha**
   hCaptcha would add a visible CAPTCHA that hurts conversion. A honeypot field — invisible to humans, filled by bots — provides protection without friction. Combined with IP-based rate limiting (5 submissions/IP/hour), this is sufficient for a new tool's traffic levels. The decision is documented and easy to upgrade.
