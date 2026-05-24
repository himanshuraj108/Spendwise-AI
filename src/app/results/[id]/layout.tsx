import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';

  let savings = 0;
  let toolCount = 0;

  try {
    const res = await fetch(`${baseUrl}/api/audit?id=${params.id}`, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      savings = data.totalMonthlySavings ?? 0;
      toolCount = data.toolResults?.length ?? 0;
    }
  } catch {
    // Use defaults
  }

  const title = savings > 0
    ? `$${Math.round(savings)}/mo in AI savings found — SpendWise AI`
    : 'AI Spend Audit — SpendWise AI';

  const description = savings > 0
    ? `This audit of ${toolCount} AI tool${toolCount !== 1 ? 's' : ''} found $${Math.round(savings)}/month ($${Math.round(savings * 12)}/year) in potential savings. Get your free audit.`
    : `AI spend audit of ${toolCount} tool${toolCount !== 1 ? 's' : ''} — stack is well optimized. Get your own free audit at SpendWise AI.`;

  const auditUrl = `${baseUrl}/results/${params.id}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: auditUrl,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default function ResultLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
