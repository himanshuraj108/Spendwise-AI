import Groq from 'groq-sdk';
import type { AuditResult } from '@/types';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

const FALLBACK_TEMPLATES = {
  high: (spend: number, savings: number) =>
    `Your current AI tool stack costs $${spend}/month, but our analysis found $${savings}/month in potential savings — $${savings * 12} per year. The biggest opportunity is consolidating overlapping tools and right-sizing plans to your actual team size and usage patterns. These aren't edge cases — they're common mistakes we see across engineering teams at your stage. Redirecting this spend toward infrastructure that actually scales with you is the smarter move.`,
  medium: (spend: number, savings: number) =>
    `At $${spend}/month in AI tool spend, you're running a reasonably lean stack — but there's still $${savings}/month in savings available ($${savings * 12} annualized). The opportunities tend to be in plan mismatches: paying for seat-count tiers or enterprise features your team hasn't grown into yet. Small optimizations compound quickly as your team scales.`,
  low: (spend: number) =>
    `Your AI stack costs $${spend}/month and is already well-optimized for your current team and use case. You're on the right plans at the right scale. The main opportunity going forward is monitoring your API usage as you grow — usage-based costs can spike unexpectedly as product usage scales.`,
  none: (spend: number) =>
    `Your current AI tool spend of $${spend}/month is well-calibrated for your team. You're either on free tiers or right-sized paid plans. Keep an eye on usage trends as you scale — what works at your current team size may warrant a different plan structure at 2x the headcount.`,
};

export async function generateAuditSummary(auditResult: AuditResult): Promise<{ summary: string; isAiGenerated: boolean }> {
  const { totalCurrentSpend, totalMonthlySavings, savingsTier, toolResults } = auditResult;

  const toolSummaries = toolResults.map(
    (r) =>
      `- ${r.toolName}: currently $${r.currentMonthlyCost}/mo (${r.currentPlanName}). ${r.isOptimal ? 'No changes needed.' : `Recommendation: ${r.bestRecommendation.label}. Saves $${r.monthlySavings}/mo.`}`
  ).join('\n');

  const prompt = `You are a financial analyst specializing in SaaS spend optimization for startups. 
Write a concise, personalized ~100-word audit summary paragraph for a startup using the following data:

Current monthly AI tool spend: $${totalCurrentSpend}/month
Potential monthly savings identified: $${totalMonthlySavings}/month  
Potential annual savings: $${totalMonthlySavings * 12}/year
Use case: ${auditResult.input.useCase}
Team size: ${auditResult.input.teamSize}

Per-tool breakdown:
${toolSummaries}

Requirements:
- Write in second person ("you", "your team")
- Be specific about dollar amounts  
- Be honest — if spend is already optimized, say so
- Do NOT use marketing fluff or vague claims
- Sound like a smart CFO giving direct advice
- ~100 words, one paragraph, no bullet points`;

  try {
    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 200,
      temperature: 0.4,
    });

    const summary = completion.choices[0]?.message?.content?.trim();
    if (summary && summary.length > 50) {
      return { summary, isAiGenerated: true };
    }
    throw new Error('Empty or too-short response from Groq');
  } catch (error) {
    // Graceful fallback to template
    console.error('Groq API failed, using template fallback:', error);
    const template = FALLBACK_TEMPLATES[savingsTier];
    const summary =
      savingsTier === 'high' || savingsTier === 'medium'
        ? (template as (s: number, m: number) => string)(totalCurrentSpend, totalMonthlySavings)
        : (template as (s: number) => string)(totalCurrentSpend);
    return { summary, isAiGenerated: false };
  }
}
