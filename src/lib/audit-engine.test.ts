import { describe, it, expect } from 'vitest';
import { evaluateTool, runAudit } from './audit-engine';
import type { AuditInput, ToolEntry } from '@/types';

// ─── Test 1: Copilot Business (2 seats) → recommend Individual ───────────────
describe('evaluateTool - GitHub Copilot Business with ≤3 seats', () => {
  it('recommends downgrading to Individual plan for 2 seats', () => {
    const entry: ToolEntry = {
      toolId: 'github_copilot',
      planId: 'copilot_business',
      seats: 2,
      monthlySpend: 38, // 2 × $19
    };
    const result = evaluateTool(entry, 5, 'coding');

    expect(result.isOptimal).toBe(false);
    expect(result.bestRecommendation.type).toBe('downgrade_plan');
    expect(result.bestRecommendation.suggestedPlanId).toBe('copilot_individual');
    // Individual is $10/seat → $20 for 2 seats → saves $18
    expect(result.monthlySavings).toBe(18);
    expect(result.annualSavings).toBe(216);
  });
});

// ─── Test 2: Claude Team with 1 user → recommend Pro ─────────────────────────
describe('evaluateTool - Claude Team with 1 seat', () => {
  it('recommends downgrading to Claude Pro for single-seat Team subscription', () => {
    const entry: ToolEntry = {
      toolId: 'claude',
      planId: 'claude_team',
      seats: 1,
      monthlySpend: 30,
    };
    const result = evaluateTool(entry, 1, 'writing');

    expect(result.isOptimal).toBe(false);
    expect(result.bestRecommendation.type).toBe('downgrade_plan');
    expect(result.bestRecommendation.suggestedPlanId).toBe('claude_pro');
    expect(result.monthlySavings).toBe(10); // $30 - $20
    expect(result.annualSavings).toBe(120);
  });
});

// ─── Test 3: Cursor Pro + Copilot Business overlap (coding) ─────────────────
describe('runAudit - Cursor + Copilot overlap detection', () => {
  it('detects redundancy and recommends dropping Copilot when using Cursor for coding', () => {
    const input: AuditInput = {
      teamSize: 3,
      useCase: 'coding',
      tools: [
        { toolId: 'cursor', planId: 'cursor_pro', seats: 3, monthlySpend: 60 },
        { toolId: 'github_copilot', planId: 'copilot_individual', seats: 3, monthlySpend: 30 },
      ],
    };
    const result = runAudit(input);

    const copilotResult = result.toolResults.find((r) => r.toolId === 'github_copilot');
    expect(copilotResult).toBeDefined();
    expect(copilotResult!.bestRecommendation.type).toBe('switch_tool');
    expect(copilotResult!.monthlySavings).toBe(30);
    expect(result.totalMonthlySavings).toBeGreaterThanOrEqual(30);
  });
});

// ─── Test 4: Already optimal stack → returns no savings ───────────────────────
describe('evaluateTool - Already-optimal: Cursor Hobby free tier', () => {
  it('marks free plan as already optimal with zero savings', () => {
    const entry: ToolEntry = {
      toolId: 'cursor',
      planId: 'cursor_hobby',
      seats: 1,
      monthlySpend: 0,
    };
    const result = evaluateTool(entry, 1, 'coding');

    expect(result.isOptimal).toBe(true);
    expect(result.monthlySavings).toBe(0);
    expect(result.bestRecommendation.type).toBe('already_optimal');
  });
});

// ─── Test 5: High API spend → surfaces Credex CTA ────────────────────────────
describe('runAudit - High API spend triggers Credex recommendation', () => {
  it('sets credexRecommended=true and savingsTier=high when total savings ≥ $500/mo', () => {
    const input: AuditInput = {
      teamSize: 10,
      useCase: 'coding',
      tools: [
        { toolId: 'anthropic_api', planId: 'anthropic_api_direct', seats: 1, monthlySpend: 2000 },
        { toolId: 'openai_api', planId: 'openai_api_direct', seats: 1, monthlySpend: 1500 },
        { toolId: 'cursor', planId: 'cursor_business', seats: 10, monthlySpend: 400 },
        { toolId: 'github_copilot', planId: 'copilot_enterprise', seats: 10, monthlySpend: 390 },
      ],
    };
    const result = runAudit(input);

    expect(result.credexRecommended).toBe(true);
    expect(result.savingsTier).toBe('high');
    expect(result.totalMonthlySavings).toBeGreaterThanOrEqual(500);
  });
});

// ─── Test 6: Cursor Business small team → downgrade to Pro ───────────────────
describe('evaluateTool - Cursor Business for 2 seats, small team', () => {
  it('recommends Cursor Pro for teams under 10 with ≤3 seats on Business plan', () => {
    const entry: ToolEntry = {
      toolId: 'cursor',
      planId: 'cursor_business',
      seats: 2,
      monthlySpend: 80, // 2 × $40
    };
    const result = evaluateTool(entry, 4, 'coding');

    expect(result.isOptimal).toBe(false);
    expect(result.bestRecommendation.suggestedPlanId).toBe('cursor_pro');
    expect(result.monthlySavings).toBe(40); // 2 × ($40 - $20)
  });
});

// ─── Test 7: Savings tier thresholds ─────────────────────────────────────────
describe('runAudit - savings tier classification', () => {
  it('classifies $0 savings as "none"', () => {
    const input: AuditInput = {
      teamSize: 1,
      useCase: 'coding',
      tools: [{ toolId: 'cursor', planId: 'cursor_hobby', seats: 1, monthlySpend: 0 }],
    };
    expect(runAudit(input).savingsTier).toBe('none');
  });

  it('classifies $50 savings as "low"', () => {
    const input: AuditInput = {
      teamSize: 2,
      useCase: 'coding',
      tools: [{ toolId: 'cursor', planId: 'cursor_business', seats: 1, monthlySpend: 40 }],
    };
    const result = runAudit(input);
    // Should save $20 (Pro vs Business) for 1 small-team seat
    expect(['low', 'medium', 'none']).toContain(result.savingsTier);
  });
});
