# PROMPTS.md — SpendWise AI

## AI Summary Prompt

**Used in:** `src/lib/groq.ts` → `generateAuditSummary()`
**Model:** Llama 3.3 70B via Groq API
**Temperature:** 0.4 (low, for consistent financial-style tone)
**Max tokens:** 200

### The Prompt

```
You are a financial analyst specializing in SaaS spend optimization for startups. 
Write a concise, personalized ~100-word audit summary paragraph for a startup using the following data:

Current monthly AI tool spend: $[X]/month
Potential monthly savings identified: $[Y]/month  
Potential annual savings: $[Y*12]/year
Use case: [coding/writing/data/research/mixed]
Team size: [N]

Per-tool breakdown:
[- ToolName: currently $X/mo (PlanName). [No changes needed. | Recommendation: Label. Saves $Y/mo.]]

Requirements:
- Write in second person ("you", "your team")
- Be specific about dollar amounts  
- Be honest — if spend is already optimized, say so
- Do NOT use marketing fluff or vague claims
- Sound like a smart CFO giving direct advice
- ~100 words, one paragraph, no bullet points
```

### Why I Wrote It This Way

**"Financial analyst specializing in SaaS spend"** — The role framing matters. Without it, the model generates marketing copy ("You're doing great! Here are some exciting opportunities!"). With it, it produces terse, direct financial advice.

**Temperature 0.4** — I tried 0.7 initially and got inconsistent tone ranging from casual to formal. 0.4 produces reliably CFO-like output without being completely robotic.

**"Do NOT use marketing fluff"** — Explicit negations work better than positive constraints for tone. Saying "be direct" alone wasn't enough; the model would still pad with "certainly" and "absolutely."

**Injecting actual dollar amounts** — Early versions asked the model to "summarize the findings" without providing the numbers. The model hallucinated numbers that contradicted the actual savings. Injecting the real data prevents this.

**Per-tool breakdown in prompt** — The model needs the per-tool data to write a personalized (not generic) paragraph. Without it, every audit gets the same boilerplate.

### What I Tried That Didn't Work

1. **System message vs user message** — Tried putting the persona in the system message and the data in the user message. The model ignored the system constraints more often. Putting everything in one user message was more reliable with Llama 3.3.

2. **Asking for bullet points** — Initial design had the summary as 3 bullets (top finding, recommendation, next step). This felt formulaic and hard to share. One flowing paragraph reads better and screenshots better for the viral loop.

3. **Higher temperature (0.7–0.9)** — Introduced hallucinations about specific tools and plans that weren't in the audit data. Low temperature is the right call for factual financial summaries.

4. **Asking for more words** — "200 words" produced padded, repetitive output. "~100 words" hit the right density.

### Fallback Templates

When the Groq API fails or returns empty output, the tool falls back to template strings in `FALLBACK_TEMPLATES` (in `src/lib/groq.ts`). These are indexed by `savingsTier` ('none', 'low', 'medium', 'high') and fill in real dollar amounts from the audit result. They're not marked as AI-generated in the UI.

This means the tool **never shows an empty summary** — even with no API key configured, users get a coherent paragraph.
