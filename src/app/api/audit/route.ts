import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase';
import { runAudit } from '@/lib/audit-engine';
import { generatePublicId } from '@/lib/utils';
import type { CreateAuditRequest } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: CreateAuditRequest = await request.json();

    if (!body.input || !body.input.tools || body.input.tools.length === 0) {
      return NextResponse.json({ error: 'Invalid input: tools array required' }, { status: 400 });
    }

    if (body.input.tools.length > 20) {
      return NextResponse.json({ error: 'Too many tools' }, { status: 400 });
    }

    // Run the audit engine (pure, deterministic)
    const result = runAudit(body.input);

    // Generate a short public ID for sharing
    const publicId = generatePublicId();

    // Persist to Supabase
    const supabase = createServerSupabaseClient();
    const { error: dbError } = await supabase.from('audits').insert({
      public_id: publicId,
      input_data: body.input,
      result_data: result,
      total_monthly_savings: result.totalMonthlySavings,
      total_annual_savings: result.totalAnnualSavings,
    });

    if (dbError) {
      console.error('Supabase insert error:', dbError);
      // Don't fail the request — return the result with a temporary ID
      return NextResponse.json({ publicId: `tmp_${publicId}`, result });
    }

    return NextResponse.json({ publicId, result });
  } catch (err) {
    console.error('Audit API error:', err);
    return NextResponse.json({ error: 'Failed to process audit' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const publicId = searchParams.get('id');

  if (!publicId) {
    return NextResponse.json({ error: 'id parameter required' }, { status: 400 });
  }

  const supabase = createServerSupabaseClient();
  const { data, error } = await supabase
    .from('audits')
    .select('*')
    .eq('public_id', publicId)
    .single();

  if (error || !data) {
    return NextResponse.json({ error: 'Audit not found' }, { status: 404 });
  }

  // Strip PII from public response — tools and savings only, no email/company
  const publicData = {
    publicId: data.public_id,
    toolResults: data.result_data.toolResults,
    totalMonthlySavings: data.result_data.totalMonthlySavings,
    totalAnnualSavings: data.result_data.totalAnnualSavings,
    totalCurrentSpend: data.result_data.totalCurrentSpend,
    savingsTier: data.result_data.savingsTier,
    credexRecommended: data.result_data.credexRecommended,
    useCase: data.input_data.useCase,
    teamSize: data.input_data.teamSize,
    generatedAt: data.created_at,
  };

  return NextResponse.json(publicData);
}
