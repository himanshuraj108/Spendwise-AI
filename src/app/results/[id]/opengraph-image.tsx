import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';
export const alt = 'SpendWise AI — AI Spend Audit Report';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({ params }: { params: { id: string } }) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';

  let savings = 0;
  let annualSavings = 0;
  let toolCount = 0;
  let savingsTier = 'none';

  try {
    const res = await fetch(`${baseUrl}/api/audit?id=${params.id}`);
    if (res.ok) {
      const data = await res.json();
      savings = data.totalMonthlySavings ?? 0;
      annualSavings = data.totalAnnualSavings ?? 0;
      toolCount = data.toolResults?.length ?? 0;
      savingsTier = data.savingsTier ?? 'none';
    }
  } catch {
    // Use defaults
  }

  const hasSavings = savings > 0;
  const accentColor = hasSavings ? '#22c55e' : '#60a5fa';
  const savingsText = hasSavings
    ? `$${Math.round(savings)}/mo in savings found`
    : 'Stack is well optimized';

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          background: 'linear-gradient(135deg, #050508 0%, #0d0d1a 50%, #080810 100%)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 80px',
          fontFamily: 'system-ui, sans-serif',
          position: 'relative',
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: 'absolute',
            top: '-100px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '800px',
            height: '500px',
            background: hasSavings
              ? 'radial-gradient(ellipse, rgba(34,197,94,0.08) 0%, transparent 70%)'
              : 'radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 70%)',
          }}
        />

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #7c3aed, #2563eb)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
            }}
          >
            ⚡
          </div>
          <span style={{ color: '#ffffff', fontSize: '24px', fontWeight: '700' }}>SpendWise AI</span>
          <span style={{ color: '#4b5563', fontSize: '16px', marginLeft: '8px' }}>by Credex</span>
        </div>

        {/* Main content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ color: '#9ca3af', fontSize: '18px', fontWeight: '500' }}>
            AI Spend Audit Report · {toolCount} tool{toolCount !== 1 ? 's' : ''} analyzed
          </div>

          <div
            style={{
              color: accentColor,
              fontSize: hasSavings ? '80px' : '60px',
              fontWeight: '900',
              lineHeight: '1',
              letterSpacing: '-2px',
            }}
          >
            {hasSavings ? `$${Math.round(savings).toLocaleString()}` : '✓ Optimized'}
          </div>

          <div style={{ color: '#f9fafb', fontSize: '28px', fontWeight: '600' }}>
            {savingsText}
          </div>

          {hasSavings && annualSavings > 0 && (
            <div style={{ color: '#9ca3af', fontSize: '20px' }}>
              That's ${Math.round(annualSavings).toLocaleString()} per year
            </div>
          )}
        </div>

        {/* Bottom */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '12px',
              padding: '12px 24px',
              color: '#9ca3af',
              fontSize: '16px',
            }}
          >
            spendwiseai.vercel.app/results/{params.id}
          </div>

          <div
            style={{
              background: hasSavings
                ? 'linear-gradient(135deg, #16a34a, #15803d)'
                : 'linear-gradient(135deg, #7c3aed, #2563eb)',
              borderRadius: '12px',
              padding: '14px 28px',
              color: '#ffffff',
              fontSize: '18px',
              fontWeight: '700',
            }}
          >
            Get your free audit →
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
