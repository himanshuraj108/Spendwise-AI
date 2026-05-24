# REFLECTION.md — SpendWise AI

*All five questions answered honestly. 150–400 words each.*

---

## 1. The Hardest Bug I Hit — and How I Debugged It

**[Fill this in after Day 3-4 of actual development — be specific about a real bug you encountered.]**

Template structure (replace with real experience):

The hardest bug was [specific description — e.g., "the audit form's localStorage state was being overwritten on every render, causing users to lose their work on step 2"].

My initial hypothesis was [X]. I tested it by [specific action — console.log, adding a useEffect dependency, etc.]. That didn't reproduce it, so I formed a second hypothesis: [Y].

What actually revealed it was [specific tool/technique — React DevTools, adding a breakpoint, reading the Next.js hydration docs]. The root cause was [exact technical explanation].

What I learned: [specific takeaway — not "debugging is important" but something specific about React, Next.js, TypeScript, or the particular bug class].

---

## 2. A Decision I Reversed Mid-Week

**[Fill this in based on real decisions made during development.]**

Template structure:

My original plan was to [X]. I started implementing it on Day [N] and by Day [N+1] I realized it wasn't working because [specific reason — not "it felt wrong" but a concrete problem].

The reversal was to [Y]. The cost was [hours of rework / discarded code]. The reason I reversed was [specific: user feedback, a technical constraint, realizing the assumptions were wrong].

The lesson: [specific. E.g., "I should have built the simplest version of the data model first before committing to a complex schema."]

---

## 3. What I Would Build in Week 2

Three things, in priority order:

**1. Benchmark mode**: "Your AI spend per developer is $X. Companies your size average $Y." This is the feature that makes the audit feel trustworthy and shareable. Right now we show you your own numbers; benchmark mode makes them meaningful. Implementation: collect anonymized spend data from audits, compute median by team-size bucket, surface inline on results page.

**2. PDF export**: The results page is designed to be screenshotted, but some users want a PDF to send to their CFO or put in a Notion doc. A single "Download PDF" button using `html2canvas` + `jsPDF` would add significant lead quality — the CFO audience is high-value.

**3. Embeddable widget**: A `<script>` tag version that bloggers covering AI tools could drop into posts. "Check if you're overpaying for the tools I reviewed." Distribution leverage: one embed on a popular dev blog drives more audits than a week of Reddit posting.

---

## 4. How I Used AI Tools

**Tools used:** Anthropic (Claude Sonnet 4.5 via Antigravity) as the primary coding assistant throughout.

**What I used it for:**
- Initial project scaffold and architecture decisions (stack choice, file structure)
- Writing boilerplate: API route handlers, Supabase schema, CI YAML
- Generating the first draft of the audit engine rules — then heavily editing them
- CSS and Tailwind patterns for the dark glassmorphism design
- Writing documentation drafts (README, ARCHITECTURE, this file) — then personalizing

**What I didn't trust it with:**
- The pricing data — I verified every number against official vendor pages manually. The AI's training data cuts off before May 2026 pricing changes.
- The audit rule logic final form — the AI suggested rules but I had to validate that each was financially defensible. Several early suggestions were too aggressive ("always switch from ChatGPT to Claude") without acknowledging valid reasons to stay.
- The user interviews — those require real conversations, not synthesis.

**One time AI was wrong and I caught it:**
The AI initially wrote the Copilot Enterprise recommendation as: "Copilot Enterprise is rarely worth it for teams under 50." I caught this because it's not nuanced — some teams under 50 have very specific codebase indexing needs that make Enterprise valuable. I changed it to flag only when the team is under 50 AND hasn't mentioned custom codebase fine-tuning as a reason. The original was a sales pitch, not an audit.

---

## 5. Self-Rating

| Dimension | Rating | Reason |
|---|---|---|
| **Discipline** | 7/10 | Started strong on Day 1 with real output. Need to maintain daily commits throughout the week — the git log will tell the story. |
| **Code quality** | 7/10 | Types are tight, audit engine is pure and testable, API routes handle errors properly. Lost a point for not adding more inline comments explaining the *why* of each audit rule. |
| **Design sense** | 8/10 | The dark glassmorphism design is polished and premium. The results page hierarchy (hero savings → Credex CTA → AI summary → per-tool) is deliberate. Docked points because I didn't do actual user testing on the form UX. |
| **Problem-solving** | 8/10 | The cross-tool overlap detection (Cursor + Copilot) was a non-obvious insight that required thinking about how teams actually use these tools, not just comparing plans individually. The fallback template system for AI summaries shows defensive thinking. |
| **Entrepreneurial thinking** | 7/10 | The GTM and ECONOMICS docs show real founder reasoning, not template-fill. The viral share loop is designed into the product, not bolted on. Lost points because I haven't conducted real user interviews yet — that's the hardest part to get right and the most important signal. |
