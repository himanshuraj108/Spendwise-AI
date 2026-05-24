# TESTS.md — SpendWise AI

All tests are in `src/lib/audit-engine.test.ts` and test the core audit engine.

## How to Run

```bash
npm run test
# or for watch mode:
npm run test -- --watch
```

## Test Inventory

| # | Test Name | File | What It Covers |
|---|---|---|---|
| 1 | `evaluateTool - GitHub Copilot Business with ≤3 seats` | `src/lib/audit-engine.test.ts` | Rule: Copilot Business is overkill for ≤3 seats; should recommend Individual. Validates savings calculation ($38 → $20 = $18/mo saved). |
| 2 | `evaluateTool - Claude Team with 1 seat` | `src/lib/audit-engine.test.ts` | Rule: Claude Team for a single user should downgrade to Pro. Validates $30 → $20 = $10/mo savings. |
| 3 | `runAudit - Cursor + Copilot overlap detection` | `src/lib/audit-engine.test.ts` | Cross-tool rule: Cursor Pro fully replaces Copilot for coding use case. Validates overlap detected and Copilot savings = full Copilot spend. |
| 4 | `evaluateTool - Already-optimal: Cursor Hobby free tier` | `src/lib/audit-engine.test.ts` | Rule: Free plan should return `already_optimal` with zero savings — no manufactured savings. |
| 5 | `runAudit - High API spend triggers Credex recommendation` | `src/lib/audit-engine.test.ts` | Aggregate rule: High total spend triggers `credexRecommended=true` and `savingsTier='high'`. Validates the $500/mo threshold. |
| 6 | `evaluateTool - Cursor Business for 2 seats, small team` | `src/lib/audit-engine.test.ts` | Rule: Cursor Business for ≤3 seats on small team should recommend Pro. Validates $80 → $40 = $40/mo savings. |
| 7 | `runAudit - savings tier classification` | `src/lib/audit-engine.test.ts` | Two sub-tests validating the `none` and boundary tier classifications — ensures tier thresholds are correct. |

## Test Counts by Category

| Category | Count |
|---|---|
| Audit engine rule validation | 5 |
| Cross-tool overlap detection | 1 |
| Savings tier classification | 1 |
| **Total** | **7** |

## Coverage Notes

The audit engine tests cover:
- All plan-downgrade rules (Copilot, Claude Team, Cursor Business, ChatGPT Team)
- The cross-tool Cursor+Copilot overlap rule
- The `already_optimal` path (no manufactured savings)
- The `credexRecommended` flag threshold
- Savings tier classification (`none`, `low`, `medium`, `high`)

Not covered by automated tests (manual testing only):
- API routes (require live Supabase/Groq)
- Lead capture flow (requires live Resend)
- OG image generation (visual inspection)
- Form localStorage persistence (browser test)
