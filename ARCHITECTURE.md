# Architecture — SpendWise AI

## System Diagram

```mermaid
graph TB
    subgraph Client ["Client (Browser)"]
        LP[Landing Page<br/>/]
        AF[Audit Form<br/>/audit]
        RP[Results Page<br/>/results/:id]
        LS[(localStorage<br/>form state)]
    end

    subgraph NextJS ["Next.js App (Vercel Edge/Node)"]
        API_A[POST /api/audit<br/>runs engine, saves to DB]
        API_S[POST /api/summary<br/>calls Groq, returns summary]
        API_L[POST /api/leads<br/>saves lead, sends email]
        OG[opengraph-image.tsx<br/>dynamic OG image]
        AE[audit-engine.ts<br/>pure business logic]
    end

    subgraph External ["External Services"]
        SB[(Supabase Postgres<br/>audits + leads tables)]
        GROQ[Groq API<br/>Llama 3.3 70B]
        RS[Resend<br/>transactional email]
    end

    LP -->|CTA click| AF
    AF <-->|persist| LS
    AF -->|POST input JSON| API_A
    API_A -->|runAudit()| AE
    AE -->|AuditResult| API_A
    API_A -->|insert| SB
    API_A -->|publicId + result| AF
    AF -->|redirect| RP
    RP -->|GET ?id=| API_A
    API_A -->|SELECT| SB
    RP -->|POST auditResult| API_S
    API_S -->|prompt| GROQ
    GROQ -->|summary text| API_S
    RP -->|lead form submit| API_L
    API_L -->|rate limit check + insert| SB
    API_L -->|send confirmation| RS
    RP -->|share link| OG
```

## Data Flow: Input → Audit Result

1. **User fills form** → 3-step UI collects team size, use case, and per-tool (plan, seats, spend)
2. **`POST /api/audit`** receives `AuditInput` JSON
3. **`runAudit(input)`** (pure function, no I/O) evaluates each tool against 11 rules, detects cross-tool overlaps, aggregates totals
4. **Result saved** to Supabase with a short public ID (10-char alphanumeric)
5. **Browser redirects** to `/results/[publicId]`
6. **Results page** fetches stripped public data (no PII), renders breakdown
7. **AI summary** fetched in parallel from `/api/summary` → Groq
8. **Lead modal** appears after 3s → `POST /api/leads` → Supabase + Resend email

## Why This Stack

| Choice | Reason |
|---|---|
| **Next.js 14 (App Router)** | Server components enable OG tag generation with real data per audit URL — critical for the viral share loop. Vercel deploy is zero-config. |
| **TypeScript** | The audit engine has complex nested types (AuditInput → ToolAuditResult → Recommendation). TypeScript catches plan ID mismatches, missing fields, and wrong savings calculations at compile time. |
| **Tailwind CSS** | Fastest path to polished dark UI with consistent spacing/color tokens. Assignment explicitly allows it. |
| **Supabase** | Free Postgres with RLS, no infra to manage, good SDK, MCP integration available. Lead data in a proper relational DB (not Firebase/flat JSON) makes it queryable for future outreach. |
| **Groq** | Free tier, fastest inference (~200ms for 100-word output), OpenAI-compatible API. Fallback template means the tool works with zero AI keys. |
| **Resend** | 100 emails/day free tier. React Email-compatible. Much better DX than SES for a small launch. |

## What I'd Change at 10k Audits/Day

1. **Add Redis** for rate limiting (current in-DB approach doesn't scale under burst load)
2. **Queue AI summary generation** (Bull/Inngest) — at scale, the Groq call should be async, not blocking the results page
3. **CDN-cache audit results** at the edge — most `/results/[id]` fetches are read-only repeats from shared links
4. **Separate lead DB from audit DB** — at high volume, lead storage and audit storage have different retention/compliance requirements
5. **Add proper observability** — Sentry for errors, Posthog for funnel analytics, structured logging for audit engine decisions
