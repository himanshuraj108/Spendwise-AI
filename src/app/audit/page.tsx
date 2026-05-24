'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { TOOLS } from '@/data/pricing';
import type { AuditInput, ToolEntry, ToolId, UseCase } from '@/types';
import {
  Users, Briefcase, Code2, PenTool, Database, FlaskConical, LayoutGrid,
  ArrowRight, ArrowLeft, Plus, Trash2, Zap, CheckCircle2, Loader2,
  Terminal, Bot, Sparkles, MessageSquare, Cpu, Gem, Wind
} from 'lucide-react';

const STORAGE_KEY = 'spendwise_form_state';

const USE_CASE_OPTIONS: { id: UseCase; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'coding', label: 'Coding & Development', icon: Code2 },
  { id: 'writing', label: 'Writing & Content', icon: PenTool },
  { id: 'data', label: 'Data & Analytics', icon: Database },
  { id: 'research', label: 'Research', icon: FlaskConical },
  { id: 'mixed', label: 'Mixed / General', icon: LayoutGrid },
];

const TOOL_ICONS: Record<ToolId, React.ComponentType<{ className?: string }>> = {
  cursor: Terminal,
  github_copilot: Bot,
  claude: Sparkles,
  chatgpt: MessageSquare,
  anthropic_api: Cpu,
  openai_api: Cpu,
  gemini: Gem,
  windsurf: Wind,
};

interface FormState {
  step: number;
  teamSize: number;
  useCase: UseCase | null;
  selectedTools: ToolId[];
  toolEntries: Partial<Record<ToolId, { planId: string; seats: number; monthlySpend: number }>>;
}

const DEFAULT_STATE: FormState = {
  step: 1,
  teamSize: 1,
  useCase: null,
  selectedTools: [],
  toolEntries: {},
};

export default function AuditPage() {
  const router = useRouter();
  const [state, setState] = useState<FormState>(DEFAULT_STATE);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as FormState;
        setState({ ...parsed, step: 1 }); // Always start from step 1 on reload
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  const update = (patch: Partial<FormState>) => setState((s) => ({ ...s, ...patch }));

  const totalSteps = 3;
  const progress = (state.step / totalSteps) * 100;

  // ── Step 1: Team & Use Case ─────────────────────────────────────────────

  function Step1() {
    return (
      <div className="animate-fadeInUp">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Tell us about your team</h2>
          <p className="text-gray-400">This helps calibrate the audit to your scale.</p>
        </div>

        <div className="space-y-6">
          {/* Team size */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              <Users className="inline w-4 h-4 mr-1.5 text-violet-400" />
              Team size (total headcount)
            </label>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 5, 10, 25, 50, 100, 250, 500].slice(0, 9).map((n) => (
                <button
                  key={n}
                  id={`team-size-${n}`}
                  onClick={() => update({ teamSize: n })}
                  className={`py-3 rounded-lg text-sm font-medium transition-all ${
                    state.teamSize === n
                      ? 'bg-violet-600 text-white shadow-[0_0_20px_rgba(124,58,237,0.3)]'
                      : 'bg-white/5 text-gray-400 hover:bg-white/8 border border-white/8 hover:border-white/15'
                  }`}
                >
                  {n < 100 ? n : `${n}+`}
                </button>
              ))}
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-xs text-gray-500">Or enter exact:</span>
              <input
                id="team-size-input"
                type="number"
                min={1}
                max={10000}
                value={state.teamSize}
                onChange={(e) => update({ teamSize: Math.max(1, parseInt(e.target.value) || 1) })}
                className="w-24 px-3 py-1.5 text-sm"
              />
            </div>
          </div>

          {/* Use case */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              <Briefcase className="inline w-4 h-4 mr-1.5 text-violet-400" />
              Primary AI use case
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {USE_CASE_OPTIONS.map((uc) => (
                <button
                  key={uc.id}
                  id={`use-case-${uc.id}`}
                  onClick={() => update({ useCase: uc.id })}
                  className={`flex items-center gap-3 p-4 rounded-xl text-left transition-all ${
                    state.useCase === uc.id
                      ? 'bg-violet-600/20 border border-violet-500/50 text-violet-300'
                      : 'bg-white/3 border border-white/8 text-gray-400 hover:bg-white/6 hover:border-white/15'
                  }`}
                >
                  <uc.icon className="w-5 h-5 shrink-0" />
                  <span className="text-sm font-medium">{uc.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          id="step1-next"
          onClick={() => update({ step: 2 })}
          disabled={!state.useCase}
          className="mt-8 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-all"
        >
          Select Your Tools
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  // ── Step 2: Tool Selection ───────────────────────────────────────────────

  function Step2() {
    const toggleTool = (id: ToolId) => {
      const selected = state.selectedTools.includes(id)
        ? state.selectedTools.filter((t) => t !== id)
        : [...state.selectedTools, id];

      // Initialize entry if new
      const toolEntries = { ...state.toolEntries };
      if (!selected.includes(id)) {
        delete toolEntries[id];
      } else if (!toolEntries[id]) {
        const tool = TOOLS.find((t) => t.id === id);
        const defaultPlan = tool?.plans[1] ?? tool?.plans[0];
        toolEntries[id] = {
          planId: defaultPlan?.id ?? '',
          seats: Math.min(state.teamSize, 3),
          monthlySpend: (defaultPlan?.pricePerSeat ?? 0) * Math.min(state.teamSize, 3),
        };
      }
      update({ selectedTools: selected, toolEntries });
    };

    return (
      <div className="animate-fadeInUp">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Which AI tools do you pay for?</h2>
          <p className="text-gray-400">Select all tools your team currently has active subscriptions for.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {TOOLS.map((tool) => {
            const selected = state.selectedTools.includes(tool.id);
            return (
              <button
                key={tool.id}
                id={`tool-${tool.id}`}
                onClick={() => toggleTool(tool.id)}
                className={`relative flex flex-col items-start p-4 rounded-xl border transition-all text-left ${
                  selected
                    ? 'bg-violet-600/15 border-violet-500/50 shadow-[0_0_20px_rgba(124,58,237,0.15)]'
                    : 'bg-white/3 border-white/8 hover:bg-white/6 hover:border-white/15'
                }`}
              >
                {selected && (
                  <CheckCircle2 className="absolute top-3 right-3 w-4 h-4 text-violet-400" />
                )}
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center mb-2">
                  {(() => {
                    const Icon = TOOL_ICONS[tool.id];
                    return <Icon className="w-5 h-5 text-violet-400" />;
                  })()}
                </div>
                <div className="text-sm font-semibold text-white">{tool.name}</div>
                <div className="text-xs text-gray-500 mt-0.5">{tool.vendor}</div>
              </button>
            );
          })}
        </div>

        {state.selectedTools.length === 0 && (
          <p className="text-center text-gray-500 text-sm mt-4">Select at least one tool to continue</p>
        )}

        <div className="flex gap-3 mt-8">
          <button
            onClick={() => update({ step: 1 })}
            className="flex items-center gap-2 text-gray-400 hover:text-white px-4 py-3 rounded-xl hover:bg-white/5 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <button
            id="step2-next"
            onClick={() => update({ step: 3 })}
            disabled={state.selectedTools.length === 0}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-all"
          >
            Enter Spending Details ({state.selectedTools.length} tool{state.selectedTools.length !== 1 ? 's' : ''})
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // ── Step 3: Tool Details ─────────────────────────────────────────────────

  function Step3() {
    const updateToolEntry = (toolId: ToolId, patch: Partial<{ planId: string; seats: number; monthlySpend: number }>) => {
      setState((s) => ({
        ...s,
        toolEntries: {
          ...s.toolEntries,
          [toolId]: { ...s.toolEntries[toolId]!, ...patch },
        },
      }));
    };

    const allFilled = state.selectedTools.every((id) => {
      const entry = state.toolEntries[id];
      return entry && entry.planId && entry.monthlySpend >= 0 && entry.seats >= 1;
    });

    const handleSubmit = async () => {
      if (!allFilled || !state.useCase) return;
      setLoading(true);
      setError(null);

      const tools: ToolEntry[] = state.selectedTools.map((toolId) => ({
        toolId,
        planId: state.toolEntries[toolId]!.planId,
        seats: state.toolEntries[toolId]!.seats,
        monthlySpend: state.toolEntries[toolId]!.monthlySpend,
      }));

      const input: AuditInput = {
        teamSize: state.teamSize,
        useCase: state.useCase,
        tools,
      };

      try {
        const res = await fetch('/api/audit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ input }),
        });

        if (!res.ok) throw new Error('Audit request failed');
        const data = await res.json();

        // Clear form state after successful submission
        localStorage.removeItem(STORAGE_KEY);
        router.push(`/results/${data.publicId}`);
      } catch (err) {
        setError('Something went wrong. Please try again.');
        setLoading(false);
      }
    };

    return (
      <div className="animate-fadeInUp">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Your spending details</h2>
          <p className="text-gray-400">For each tool, select your plan and enter what you actually pay per month.</p>
        </div>

        <div className="space-y-4">
          {state.selectedTools.map((toolId) => {
            const tool = TOOLS.find((t) => t.id === toolId)!;
            const entry = state.toolEntries[toolId] ?? { planId: '', seats: 1, monthlySpend: 0 };

            return (
              <div key={toolId} className="glass-card p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                    {(() => {
                      const Icon = TOOL_ICONS[toolId];
                      return <Icon className="w-5 h-5 text-violet-400" />;
                    })()}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{tool.name}</div>
                    <div className="text-gray-500 text-xs">{tool.vendor}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Plan selector */}
                  <div>
                    <label className="text-xs text-gray-500 mb-1.5 block">Plan</label>
                    <select
                      id={`${toolId}-plan`}
                      value={entry.planId}
                      onChange={(e) => {
                        const plan = tool.plans.find((p) => p.id === e.target.value);
                        updateToolEntry(toolId, {
                          planId: e.target.value,
                          monthlySpend: (plan?.pricePerSeat ?? 0) * entry.seats,
                        });
                      }}
                      className="w-full px-3 py-2.5 text-sm rounded-lg"
                    >
                      <option value="">Select plan...</option>
                      {tool.plans.map((plan) => (
                        <option key={plan.id} value={plan.id}>
                          {plan.name}
                          {!plan.isEnterprise && !plan.isUsageBased && plan.pricePerSeat > 0
                            ? ` — $${plan.pricePerSeat}/seat`
                            : plan.isEnterprise
                            ? ' — Contact sales'
                            : plan.isUsageBased
                            ? ' — Usage-based'
                            : ' — Free'}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Seats */}
                  <div>
                    <label className="text-xs text-gray-500 mb-1.5 block">Number of seats</label>
                    <input
                      id={`${toolId}-seats`}
                      type="number"
                      min={1}
                      max={10000}
                      value={entry.seats}
                      onChange={(e) => {
                        const seats = Math.max(1, parseInt(e.target.value) || 1);
                        const plan = tool.plans.find((p) => p.id === entry.planId);
                        updateToolEntry(toolId, {
                          seats,
                          monthlySpend: plan?.isUsageBased ? entry.monthlySpend : (plan?.pricePerSeat ?? 0) * seats,
                        });
                      }}
                      className="w-full px-3 py-2.5 text-sm rounded-lg"
                    />
                  </div>

                  {/* Monthly spend */}
                  <div>
                    <label className="text-xs text-gray-500 mb-1.5 block">Monthly spend (USD)</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                      <input
                        id={`${toolId}-spend`}
                        type="number"
                        min={0}
                        value={entry.monthlySpend}
                        onChange={(e) => updateToolEntry(toolId, { monthlySpend: Math.max(0, parseFloat(e.target.value) || 0) })}
                        className="w-full pl-7 pr-3 py-2.5 text-sm rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        <div className="flex gap-3 mt-8">
          <button
            onClick={() => update({ step: 2 })}
            disabled={loading}
            className="flex items-center gap-2 text-gray-400 hover:text-white px-4 py-3 rounded-xl hover:bg-white/5 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <button
            id="run-audit-btn"
            onClick={handleSubmit}
            disabled={!allFilled || loading}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-all shadow-[0_0_30px_rgba(124,58,237,0.3)]"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Running your audit...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                Run My Free Audit
              </>
            )}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-violet-600/8 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <a href="/" className="flex items-center gap-2 mb-8 w-fit">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-white">SpendWise AI</span>
          </a>

          {/* Progress */}
          <div className="flex items-center gap-3 mb-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-3">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    state.step > s
                      ? 'bg-violet-600 text-white'
                      : state.step === s
                      ? 'bg-violet-600 text-white ring-2 ring-violet-400/30'
                      : 'bg-white/8 text-gray-500'
                  }`}
                >
                  {state.step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
                </div>
                {s < 3 && (
                  <div className={`h-px flex-1 w-12 transition-all ${state.step > s ? 'bg-violet-600' : 'bg-white/10'}`} />
                )}
              </div>
            ))}
          </div>
          <div className="progress-bar mt-3" style={{ width: `${progress}%` }} />

          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>Team info</span>
            <span>Select tools</span>
            <span>Enter spending</span>
          </div>
        </div>

        {/* Step content */}
        <div className="glass-card p-6 sm:p-8">
          {state.step === 1 && Step1()}
          {state.step === 2 && Step2()}
          {state.step === 3 && Step3()}
        </div>
      </div>
    </div>
  );
}
