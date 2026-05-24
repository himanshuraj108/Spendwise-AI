# METRICS.md — SpendWise AI

## North Star Metric

**Qualified Leads Generated per Month**

Specifically: email submissions from audits where `totalMonthlySavings >= $200/month`.

**Why this is the right North Star:**

SpendWise AI is a B2B lead-generation tool for Credex, not a consumer product. The tool's value to Credex is not "how many people audited their stack" but "how many people with real savings potential gave us their contact info."

A tool that generates 1,000 audits/month at $5 average savings is worthless to Credex. A tool that generates 50 audits/month where each person is overspending by $400 is very valuable.

DAU, total audits, or page views are vanity metrics here. Qualified leads is the only number Credex can take to the bank.

---

## 3 Input Metrics That Drive the North Star

### 1. Audit Completion Rate
**Definition:** % of users who start the form (Step 1) and successfully run an audit (reach `/results/[id]`)

**Why it matters:** The highest drop-off point is between intent and completion. If this is below 20%, the form is too long or confusing. Target: ≥25%.

**How to instrument:** Track `audit_form_started` and `audit_completed` events with the same session ID.

### 2. Results Page → Email Conversion Rate
**Definition:** % of users who view their audit results and submit an email

**Why it matters:** This is where the value exchange happens. If savings are real and clearly displayed, conversion should be high (15–25%). Low conversion signals trust issues (they don't believe the savings) or UX friction.

**How to instrument:** Track `results_viewed` and `lead_captured` events. Segment by `savingsTier`.

### 3. Share Rate (Viral Coefficient)
**Definition:** % of audit results that are shared as a public link

**Why it matters:** Every shared link is free distribution. If 10% of results get shared and shared links convert at 5% to new audits, every 10 audits generates 1 additional audit for free. This compounds.

**How to instrument:** Track `share_link_copied` and `share_twitter_clicked` events. Track `/results/[id]` referral sources (direct vs Twitter vs HN).

---

## What to Instrument First

In priority order:

1. **Funnel events:** `page_view`, `audit_started`, `step_completed` (1/2/3), `audit_run`, `results_viewed`, `lead_modal_shown`, `lead_submitted`
2. **Savings distribution:** histogram of `totalMonthlySavings` across all audits — are we finding real savings or mostly "already optimal"?
3. **Tool frequency:** which tools appear most often — informs future content and outreach targeting
4. **Referral sources:** UTM parameters on all incoming traffic — which channels drive qualified vs unqualified audits

Tool: **Posthog** (open-source, free tier, self-hostable). Add `posthog.capture()` calls at each funnel step. No server-side instrumentation needed for v1.

---

## Pivot Trigger

**If in 30 days:**
- Qualified leads/month < 5, AND
- Audit completion rate < 15%, AND
- Results → email conversion < 5%

**→ The tool is not generating business value. Time to reconsider.**

Possible pivots:
1. The form is too long — cut to 5 questions, estimate spend from plan + seats
2. The savings claims aren't trusted — add more social proof, link to pricing sources inline
3. Wrong distribution channel — stop posting on general forums, focus on targeted Credex outreach
4. The product-market fit is wrong — the problem isn't "I don't know I'm overspending," it's "I know but I don't care." This is a harder problem that a tool alone can't solve.

The pivot trigger is **30 days** because organic distribution takes 2–4 weeks to compound. Pulling the plug earlier would be premature. Waiting longer burns time on a non-working product.
