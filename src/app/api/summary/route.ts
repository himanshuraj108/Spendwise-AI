import { NextRequest, NextResponse } from 'next/server';
import { generateAuditSummary } from '@/lib/groq';
import type { SummaryRequest } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: SummaryRequest = await request.json();

    if (!body.auditResult) {
      return NextResponse.json({ error: 'auditResult required' }, { status: 400 });
    }

    const { summary, isAiGenerated } = await generateAuditSummary(body.auditResult);

    return NextResponse.json({ summary, isAiGenerated });
  } catch (err) {
    console.error('Summary API error:', err);
    return NextResponse.json({ error: 'Failed to generate summary' }, { status: 500 });
  }
}
