import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase';
import { Resend } from 'resend';
import crypto from 'crypto';
import type { CreateLeadRequest } from '@/types';

const resend = new Resend(process.env.RESEND_API_KEY);

// Simple rate limiting: max 5 lead submissions per IP per hour
async function checkRateLimit(ipHash: string): Promise<boolean> {
  const supabase = createServerSupabaseClient();
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();

  const { count } = await supabase
    .from('rate_limits')
    .select('*', { count: 'exact', head: true })
    .eq('ip_hash', ipHash)
    .eq('endpoint', 'leads')
    .gte('created_at', oneHourAgo);

  if ((count ?? 0) >= 5) return false;

  // Log this request
  await supabase.from('rate_limits').insert({
    ip_hash: ipHash,
    endpoint: 'leads',
  });

  return true;
}

function hashIp(ip: string): string {
  return crypto.createHash('sha256').update(ip + 'spendwise_salt_2024').digest('hex').slice(0, 16);
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateLeadRequest = await request.json();

    // ── Honeypot check: bots fill the honeypot field, humans don't ──────────
    if (body.honeypot && body.honeypot.length > 0) {
      // Silently succeed — don't tell bots they were caught
      return NextResponse.json({ success: true });
    }

    // ── Validate required fields ─────────────────────────────────────────────
    if (!body.email || !body.auditPublicId) {
      return NextResponse.json({ error: 'email and auditPublicId required' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
    }

    // ── Rate limiting ────────────────────────────────────────────────────────
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      request.headers.get('x-real-ip') ?? 'unknown';
    const ipHash = hashIp(ip);

    const allowed = await checkRateLimit(ipHash);
    if (!allowed) {
      return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
    }

    // ── Fetch the audit to get savings data for email ────────────────────────
    const supabase = createServerSupabaseClient();

    const { data: audit } = await supabase
      .from('audits')
      .select('result_data, id')
      .eq('public_id', body.auditPublicId)
      .single();

    const totalMonthlySavings = audit?.result_data?.totalMonthlySavings ?? 0;
    const totalAnnualSavings = audit?.result_data?.totalAnnualSavings ?? 0;
    const credexRecommended = audit?.result_data?.credexRecommended ?? false;

    // ── Save lead to Supabase ─────────────────────────────────────────────────
    const { error: dbError } = await supabase.from('leads').insert({
      audit_id: audit?.id ?? null,
      audit_public_id: body.auditPublicId,
      email: body.email.toLowerCase().trim(),
      company: body.company?.trim() ?? null,
      role: body.role?.trim() ?? null,
      team_size: body.teamSize ?? null,
    });

    if (dbError) {
      console.error('Lead insert error:', dbError);
    }

    // ── Send confirmation email via Resend ────────────────────────────────────
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://spendwiseai.vercel.app';
    const auditUrl = `${baseUrl}/results/${body.auditPublicId}?lead=true`;

    const credexSection = credexRecommended
      ? `<p style="background:#0f3a1a;border-left:4px solid #22c55e;padding:16px;border-radius:6px;margin-top:16px;">
           <strong style="color:#4ade80;">💡 High Savings Alert:</strong> Your audit shows <strong>$${Math.round(totalMonthlySavings)}/month</strong> ($${Math.round(totalAnnualSavings)}/year) in potential savings. A Credex consultant can help you capture these savings immediately through discounted AI infrastructure credits. 
           <a href="https://credex.rocks/contact" style="color:#4ade80;">Book a free consultation →</a>
         </p>`
      : '';

    try {
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL ?? 'audits@spendwiseai.com',
        to: body.email,
        subject: `Your AI Spend Audit — ${totalMonthlySavings > 0 ? `$${Math.round(totalMonthlySavings)}/mo savings found` : 'You\'re spending well'}`,
        html: `
          <!DOCTYPE html>
          <html>
          <body style="font-family:system-ui,sans-serif;background:#0a0a0a;color:#e5e7eb;max-width:600px;margin:0 auto;padding:40px 20px;">
            <div style="background:linear-gradient(135deg,#1a1a2e,#16213e);border:1px solid #1f2937;border-radius:12px;padding:32px;">
              <h1 style="font-size:24px;font-weight:700;margin:0 0 8px;background:linear-gradient(135deg,#a78bfa,#60a5fa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">SpendWise AI</h1>
              <p style="color:#9ca3af;margin:0 0 24px;font-size:14px;">Your AI Spend Audit Report</p>
              
              <h2 style="color:#f9fafb;font-size:18px;margin:0 0 16px;">Here's what we found${body.company ? ` for ${body.company}` : ''}:</h2>
              
              <div style="background:#111827;border-radius:8px;padding:24px;margin-bottom:16px;">
                ${totalMonthlySavings > 0 ? `
                  <p style="margin:0;font-size:14px;color:#9ca3af;">Potential Monthly Savings</p>
                  <p style="margin:4px 0 16px;font-size:36px;font-weight:800;color:#4ade80;">$${Math.round(totalMonthlySavings)}<span style="font-size:18px;color:#9ca3af;">/mo</span></p>
                  <p style="margin:0;font-size:14px;color:#9ca3af;">That's <strong style="color:#f9fafb;">$${Math.round(totalAnnualSavings)}/year</strong> back in your budget.</p>
                ` : `
                  <p style="margin:0;font-size:18px;font-weight:600;color:#60a5fa;">✓ You're spending well</p>
                  <p style="margin:8px 0 0;font-size:14px;color:#9ca3af;">Your AI stack is well-optimized for your current team and use case.</p>
                `}
              </div>

              ${credexSection}

              <a href="${auditUrl}" style="display:block;background:linear-gradient(135deg,#7c3aed,#2563eb);color:#fff;text-decoration:none;padding:14px 24px;border-radius:8px;text-align:center;font-weight:600;margin-top:24px;">View Full Audit Report →</a>
              
              <p style="font-size:12px;color:#4b5563;margin-top:24px;text-align:center;">SpendWise AI by Credex · <a href="https://credex.rocks" style="color:#6b7280;">credex.rocks</a></p>
            </div>
          </body>
          </html>
        `,
      });
    } catch (emailError) {
      // Email failure should not block the response
      console.error('Resend email error:', emailError);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Leads API error:', err);
    return NextResponse.json({ error: 'Failed to save lead' }, { status: 500 });
  }
}
