# ECONOMICS.md — Unit Economics

## What a Converted Lead Is Worth to Credex

Credex sells discounted AI infrastructure credits. Let's estimate the value of one customer:

**Assumptions (conservative):**
- A startup spending $500/mo on AI API credits buys $6,000/year of credits from Credex
- Credex margin on resold credits: ~15% (buying at 30% discount, selling at 15% discount to customers)
- Average customer LTV: 18 months before churning or renegotiating

**LTV per customer = $6,000 × 15% margin × 1.5 years = $1,350**

For high-spend companies ($2,000+/mo API spend): LTV = **$5,400+**

This is likely conservative. Once a customer is on a credit purchase cycle, they tend to consolidate more spend through Credex over time.

---

## CAC at Each Channel

| Channel | Estimated Reach | Conversion to Audit | Conversion to Lead | Conversion to Purchase | Effective CAC |
|---|---|---|---|---|---|
| HN front page | 5,000 visitors | 20% = 1,000 audits | 15% = 150 leads | 2% = 3 purchases | $0 / $0 |
| r/cursor & Reddit | 1,000 visitors | 15% = 150 audits | 10% = 15 leads | 1.5% = 2 purchases | $0 / $0 |
| Credex email list (warm) | 500 opens | 40% = 200 audits | 25% = 50 leads | 5% = 10 purchases | $0 (internal) |
| Cold DM founders | 50 DMs | 30% = 15 audits | 20% = 3 leads | 10% = 0.3 purchases | ~$0 + ~2hrs time |

For organic channels, CAC is effectively **$0 in cash** — cost is time only.

If Credex ever runs paid ads (target: engineering managers on LinkedIn):
- LinkedIn CPC: ~$8–15 for tech/dev audiences
- Conversion to audit: 12%
- Conversion to purchase: 1.5%
- **Paid CAC: ~$500–900 per customer**
- At LTV of $1,350, paid LinkedIn is breakeven. At LTV of $5,400 (high-spend), ROAS is strongly positive.

**Verdict: Organic channels are the right play at launch. Paid makes sense only after organic conversion rates are measured.**

---

## Conversion Funnel to Make This Profitable

```
Landing page visitor
  → 20% complete audit        (1 in 5 who start the form finish)
  → 15% capture email         (1 in 7 auditors give email)
  → 25% of high-savings leads book consultation  
  → 30% of consultations convert to credit purchase
  
Break-even per 1,000 visitors:
  1,000 × 20% × 15% = 30 leads
  30 × 30% high-savings × 25% × 30% = 0.675 customers
  
  LTV × 0.675 = $1,350 × 0.675 = $911 revenue per 1,000 visitors
```

For this to be cash-positive from organic traffic (zero CAC): any customer at all makes it work.
The only cost is infrastructure (~$20/mo Supabase + Vercel free tier + Resend free tier = **~$20/mo total**).

**This tool is cash-flow positive from the first paid conversion.**

---

## Path to $1M ARR in 18 Months

**What would have to be true:**

$1M ARR = ~$83k/month in credit sales revenue
At 15% margin: Credex needs ~$550k/month in credit GMV from SpendWise leads
At average $6k/year per customer: needs **~1,100 active customers** from the tool

Is that realistic?

- Month 1–3: Organic launch. 2,000 audits → 300 leads → 15 customers → $20k ARR
- Month 3–6: Content + community compounds. 500 audits/month → 75 leads/month → 4 new customers/month → $80k ARR (cumulative)
- Month 6–12: Credex email list + referral loop + SEO traffic. 1,500 audits/month → 225 leads/month → 11 customers/month → $400k ARR
- Month 12–18: Paid acquisition becomes viable. 3,000 audits/month → 450 leads/month → 22 customers/month → $1M ARR

**What has to be true for this to work:**
1. The audit engine savings calculations are correct and trusted (users forward the report, it doesn't embarrass them)
2. The share loop works (shared audit URLs drive 30%+ of new audits after month 3)
3. Credex consultation → purchase conversion stays above 25% (product-market fit on the credit offering itself)
4. The tool doesn't get cloned by a well-funded competitor in 6 months

**The critical assumption is #3.** The lead gen works. The conversion depends on Credex's sales motion, pricing, and supply of discounted credits — which is the real business, not this tool.

---

## Summary

| Metric | Estimate |
|---|---|
| LTV per customer | $1,350 (conservative) — $5,400 (high-spend) |
| Organic CAC | ~$0 |
| Tool infrastructure cost | ~$20/month |
| Audits/month needed for $1M ARR (18-month path) | ~3,000 |
| Conversion to purchase (funnel) | ~0.07% of visitors |
| Break-even traffic per month | ~15,000 visitors |

The economics are straightforward: free tool, zero distribution cost, high-intent leads, known LTV. The risk is that Credex's credit supply or sales capacity is the bottleneck — not lead generation.
