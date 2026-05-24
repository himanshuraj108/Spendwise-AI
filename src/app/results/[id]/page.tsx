'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import type { AuditResult, PublicAuditData } from '@/types';
import { formatCurrencyFull, getBaseUrl, getSavingsTierBg, getSavingsTierColor } from '@/lib/utils';
import LeadCaptureModal from '@/components/LeadCaptureModal';
import ShareButton from '@/components/ShareButton';
import {
  Zap, TrendingDown, CheckCircle2, AlertTriangle, ArrowRight,
  Sparkles, ExternalLink, Loader2, Bot, BookOpen,
  Terminal, Cpu, Gem, Wind, MessageSquare, Wrench
} from 'lucide-react';

const TOOL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  cursor: Terminal,
  github_copilot: Bot,
  claude: Sparkles,
  chatgpt: MessageSquare,
  anthropic_api: Cpu,
  openai_api: Cpu,
  gemini: Gem,
  windsurf: Wind,
};

const REC_TYPE_COLORS: Record<string, string> = {
  downgrade_plan: 'text-amber-400 border-amber-500/30 bg-amber-500/5',
  switch_tool: 'text-blue-400 border-blue-500/30 bg-blue-500/5',
  use_credits: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5',
  already_optimal: 'text-slate-400 border-slate-500/30 bg-slate-500/5',
  reduce_seats: 'text-yellow-400 border-yellow-500/30 bg-yellow-500/5',
  upgrade_plan: 'text-purple-400 border-purple-500/30 bg-purple-500/5',
};

export default function ResultsPage() {
  const params = useParams();
  const publicId = params.id as string;

  const [auditData, setAuditData] = useState<PublicAuditData | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [summaryAI, setSummaryAI] = useState(false);
  const [loading, setLoading] = useState(true);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [leadCaptured, setLeadCaptured] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check if lead was already captured or if we came from email link
    const searchParams = new URLSearchParams(window.location.search);
    const hasLeadParam = searchParams.get('lead') === 'true';
    const isSavedCaptured = localStorage.getItem(`lead_captured_${publicId}`) === 'true';

    let timer: NodeJS.Timeout;

    if (hasLeadParam || isSavedCaptured) {
      setTimeout(() => {
        setLeadCaptured(true);
      }, 0);
      if (hasLeadParam) {
        localStorage.setItem(`lead_captured_${publicId}`, 'true');
      }
    }

    async function fetchAudit() {
      try {
        const res = await fetch(`/api/audit?id=${publicId}`);
        if (!res.ok) throw new Error('Audit not found');
        const data: PublicAuditData = await res.json();
        setAuditData(data);

        // Trigger AI summary generation
        setSummaryLoading(true);
        try {
          const summaryRes = await fetch('/api/summary', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              auditResult: {
                ...data,
                input: { teamSize: data.teamSize, useCase: data.useCase, tools: [] },
                totalCurrentSpend: data.totalCurrentSpend,
                totalProjectedSpend: data.totalCurrentSpend - data.totalMonthlySavings,
                generatedAt: data.generatedAt,
              },
            }),
          });
          if (summaryRes.ok) {
            const { summary: s, isAiGenerated } = await summaryRes.json();
            setSummary(s);
            setSummaryAI(isAiGenerated);
          }
        } catch {
          // Summary failure is non-fatal
        } finally {
          setSummaryLoading(false);
        }

        // Show lead modal after 3 seconds if not already captured
        if (!hasLeadParam && !isSavedCaptured) {
          timer = setTimeout(() => setShowLeadModal(true), 3000);
        }
      } catch {
        setError('This audit report could not be found or has expired.');
      } finally {
        setLoading(false);
      }
    }

    fetchAudit();

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [publicId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-violet-400 animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading your audit report...</p>
        </div>
      </div>
    );
  }

  if (error || !auditData) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center glass-card p-12 max-w-md">
          <AlertTriangle className="w-12 h-12 text-amber-400 mx-auto mb-4" />
          <h1 className="text-xl font-bold text-white mb-2">Report not found</h1>
          <p className="text-gray-400 mb-6">{error}</p>
          <a href="/audit" className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-6 py-3 rounded-xl font-medium transition-all">
            Run New Audit <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    );
  }

  const { totalMonthlySavings, totalAnnualSavings, totalCurrentSpend, savingsTier, credexRecommended, toolResults } = auditData;
  const hasSavings = totalMonthlySavings > 0;

  return (
    <div className="min-h-screen">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-[120px] ${
          hasSavings ? 'bg-emerald-600/8' : 'bg-blue-600/8'
        }`} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-8">
        {/* Nav */}
        <div className="flex items-center justify-between mb-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-white">SpendWise AI</span>
          </Link>
          <div className="flex items-center gap-3">
            <ShareButton publicId={publicId} />
            {!leadCaptured && (
              <button
                id="get-report-btn"
                onClick={() => setShowLeadModal(true)}
                className="flex items-center gap-2 bg-white/5 hover:bg-white/8 border border-white/10 text-white text-sm px-4 py-2 rounded-lg transition-all"
              >
                <BookOpen className="w-4 h-4" />
                Get Full Report
              </button>
            )}
          </div>
        </div>

        {/* ── HERO SAVINGS ─────────────────────────────────────────────────── */}
        <div className={`glass-card p-8 mb-6 bg-gradient-to-br ${getSavingsTierBg(savingsTier)} animate-scaleIn`}>
          {hasSavings ? (
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingDown className="w-5 h-5 text-emerald-400" />
                <span className="text-emerald-400 text-sm font-medium uppercase tracking-wider">Savings Found</span>
              </div>
              <div className={`text-6xl sm:text-7xl font-black mb-2 ${getSavingsTierColor(savingsTier)}`}>
                {formatCurrencyFull(totalMonthlySavings)}
                <span className="text-2xl text-gray-400 font-normal">/mo</span>
              </div>
              <div className="text-2xl text-gray-300 font-bold mb-1">
                {formatCurrencyFull(totalAnnualSavings)} per year
              </div>
              <p className="text-gray-400 text-sm">
                You&apos;re currently spending {formatCurrencyFull(totalCurrentSpend)}/mo. 
                Our audit found {formatCurrencyFull(totalMonthlySavings)}/mo you don&apos;t need to pay.
              </p>
            </div>
          ) : (
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-3">
                <CheckCircle2 className="w-6 h-6 text-blue-400" />
                <span className="text-blue-400 text-sm font-medium uppercase tracking-wider">Well Optimized</span>
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">You&apos;re spending well.</h2>
              <p className="text-gray-400">
                Current spend: {formatCurrencyFull(totalCurrentSpend)}/mo — No significant savings found for your stack and team size.
              </p>
              <p className="text-gray-500 text-sm mt-2">
                We don&apos;t manufacture savings. Your AI stack is well-calibrated.
              </p>
            </div>
          )}
        </div>

        {/* ── CREDEX CTA (high savings) ─────────────────────────────────────── */}
        {credexRecommended && (
          <div className="glass-card p-6 mb-6 bg-gradient-to-br from-emerald-500/10 to-green-600/5 border-emerald-500/30 animate-fadeInUp">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400 text-sm font-semibold">Capture even more with Credex</span>
                </div>
                <h3 className="text-white font-bold text-lg mb-1">
                  Your audit shows {formatCurrencyFull(totalMonthlySavings)}/mo in savings
                </h3>
                <p className="text-gray-400 text-sm">
                  Credex sells discounted AI infrastructure credits (Cursor, Claude, ChatGPT Enterprise) 
                  sourced from companies that overforecast. Same tools, real discount — typically 20–30% below retail.
                </p>
              </div>
              <a
                href={process.env.NEXT_PUBLIC_CREDEX_CONSULTATION_URL ?? 'https://credex.rocks'}
                target="_blank"
                rel="noopener noreferrer"
                id="credex-cta"
                className="shrink-0 flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(34,197,94,0.2)]"
              >
                Book Free Consultation
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {/* ── LOW SAVINGS / OPTIMAL ─────────────────────────────────────────── */}
        {!hasSavings && (
          <div className="glass-card p-5 mb-6 bg-gradient-to-br from-blue-500/10 to-indigo-500/5 border-blue-500/30">
            <div className="flex items-start gap-3">
              <Zap className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-white text-sm font-medium mb-1">Stay updated as your stack grows</p>
                <p className="text-gray-400 text-sm">
                  What&apos;s optimized today may not be tomorrow. Get notified when new cost optimizations apply to your stack.
                </p>
                {!leadCaptured && (
                  <button
                    onClick={() => setShowLeadModal(true)}
                    id="notify-btn"
                    className="mt-3 text-sm text-blue-400 hover:text-blue-300 underline transition-colors"
                  >
                    Notify me when new optimizations apply →
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── AI SUMMARY ────────────────────────────────────────────────────── */}
        <div className="glass-card p-6 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Bot className="w-5 h-5 text-violet-400" />
            <span className="text-white font-semibold">AI Analysis</span>
            {summaryAI && (
              <span className="text-xs bg-violet-500/20 text-violet-300 border border-violet-500/30 rounded-full px-2 py-0.5">
                AI Generated
              </span>
            )}
            {!summaryAI && summary && (
              <span className="text-xs bg-slate-500/20 text-slate-400 border border-slate-500/30 rounded-full px-2 py-0.5">
                Template
              </span>
            )}
          </div>
          {summaryLoading ? (
            <div className="flex items-center gap-3">
              <Loader2 className="w-4 h-4 text-violet-400 animate-spin shrink-0" />
              <span className="text-gray-400 text-sm">Generating personalized analysis...</span>
            </div>
          ) : summary ? (
            <p className="text-gray-300 leading-relaxed text-sm">{summary}</p>
          ) : (
            <p className="text-gray-500 text-sm italic">Summary unavailable</p>
          )}
        </div>

        {/* ── PER-TOOL BREAKDOWN ────────────────────────────────────────────── */}
        <h2 className="text-xl font-bold text-white mb-4">Per-tool breakdown</h2>
        <div className="space-y-4 mb-8">
          {toolResults.map((result, i) => (
            <div
              key={result.toolId}
              className="glass-card p-6 animate-fadeInUp"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                {/* Tool info */}
                <div className="flex items-center gap-3 sm:w-48 shrink-0">
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                    {(() => {
                      const Icon = TOOL_ICONS[result.toolId] ?? Wrench;
                      return <Icon className="w-5 h-5 text-violet-400" />;
                    })()}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{result.toolName}</div>
                    <div className="text-gray-500 text-xs">{result.currentPlanName}</div>
                  </div>
                </div>

                {/* Arrow flow */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 flex-1">
                  <div className="text-center">
                    <div className="text-xs text-gray-500 mb-0.5">Current</div>
                    <div className="text-white font-bold">{formatCurrencyFull(result.currentMonthlyCost)}<span className="text-gray-500 text-xs">/mo</span></div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-gray-600 shrink-0 hidden sm:block" />

                  {/* Recommendation */}
                  <div className={`flex-1 border rounded-xl p-3 ${REC_TYPE_COLORS[result.bestRecommendation.type] ?? 'text-gray-400 border-gray-500/30 bg-gray-500/5'}`}>
                    <div className="text-xs font-semibold mb-1">{result.bestRecommendation.label}</div>
                    <div className="text-xs opacity-80 leading-relaxed">{result.bestRecommendation.description}</div>
                  </div>

                  <div className="text-center sm:text-right">
                    <div className="text-xs text-gray-500 mb-0.5">Saves</div>
                    <div className={`font-black text-lg ${result.monthlySavings > 0 ? 'text-emerald-400' : 'text-gray-600'}`}>
                      {result.monthlySavings > 0 ? `+${formatCurrencyFull(result.monthlySavings)}` : '—'}
                    </div>
                    {result.monthlySavings > 0 && (
                      <div className="text-xs text-gray-500">{formatCurrencyFull(result.annualSavings)}/yr</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── RUN ANOTHER AUDIT ─────────────────────────────────────────────── */}
        <div className="text-center py-8 border-t border-white/5">
          <p className="text-gray-500 text-sm mb-4">Changed your stack? Run a new audit anytime.</p>
          <Link
            href="/audit"
            className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/8 border border-white/10 text-white text-sm px-6 py-3 rounded-xl transition-all"
          >
            Run New Audit <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Footer */}
        <div className="text-center pt-4 pb-8">
          <p className="text-gray-600 text-xs">
            SpendWise AI by <a href="https://credex.rocks" className="underline hover:text-gray-400">Credex</a> ·
            Pricing data verified May 2026
          </p>
        </div>
      </div>

      {/* Lead Capture Modal */}
      {showLeadModal && !leadCaptured && (
        <LeadCaptureModal
          auditPublicId={publicId}
          totalMonthlySavings={totalMonthlySavings}
          onClose={() => setShowLeadModal(false)}
          onSuccess={() => {
            setLeadCaptured(true);
            localStorage.setItem(`lead_captured_${publicId}`, 'true');
            setShowLeadModal(false);
          }}
        />
      )}
    </div>
  );
}
