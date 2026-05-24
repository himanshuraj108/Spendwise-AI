'use client';

import { useState } from 'react';
import { X, Mail, Building2, Briefcase, Users, Loader2, CheckCircle2, Sparkles } from 'lucide-react';
import { formatCurrencyFull } from '@/lib/utils';

interface Props {
  auditPublicId: string;
  totalMonthlySavings: number;
  onClose: () => void;
  onSuccess: () => void;
}

export default function LeadCaptureModal({ auditPublicId, totalMonthlySavings, onClose, onSuccess }: Props) {
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [honeypot, setHoneypot] = useState(''); // bots fill this
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasSavings = totalMonthlySavings > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          auditPublicId,
          email,
          company: company || undefined,
          role: role || undefined,
          teamSize: teamSize ? parseInt(teamSize) : undefined,
          honeypot,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? 'Failed to submit');
      }

      onSuccess();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md glass-card p-8 animate-scaleIn">
        <button
          id="modal-close"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-300 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          {hasSavings ? (
            <>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                <span className="text-emerald-400 text-sm font-semibold">Your report is ready</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Send me my full report
              </h2>
              <p className="text-gray-400 text-sm">
                We found <strong className="text-emerald-400">{formatCurrencyFull(totalMonthlySavings)}/month</strong> in savings.
                Get the full breakdown delivered to your inbox — and we'll flag new optimizations as they arise.
              </p>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-5 h-5 text-blue-400" />
                <span className="text-blue-400 text-sm font-semibold">Stack looks good</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Stay ahead of AI pricing changes
              </h2>
              <p className="text-gray-400 text-sm">
                Get notified when new optimizations apply to your stack — pricing changes, new tools, or better alternatives for your use case.
              </p>
            </>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Honeypot — hidden from humans, filled by bots */}
          <input
            type="text"
            name="website"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            style={{ display: 'none' }}
            tabIndex={-1}
            autoComplete="off"
          />

          {/* Email (required) */}
          <div>
            <label className="flex items-center gap-1.5 text-xs text-gray-400 mb-1.5">
              <Mail className="w-3.5 h-3.5" />
              Work email <span className="text-red-400">*</span>
            </label>
            <input
              id="lead-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full px-4 py-3 text-sm rounded-xl"
            />
          </div>

          {/* Optional fields */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="flex items-center gap-1.5 text-xs text-gray-400 mb-1.5">
                <Building2 className="w-3.5 h-3.5" />
                Company <span className="text-gray-600 text-xs">(optional)</span>
              </label>
              <input
                id="lead-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Acme Inc."
                className="w-full px-4 py-3 text-sm rounded-xl"
              />
            </div>
            <div>
              <label className="flex items-center gap-1.5 text-xs text-gray-400 mb-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                Role <span className="text-gray-600 text-xs">(optional)</span>
              </label>
              <input
                id="lead-role"
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="CTO / Eng Manager"
                className="w-full px-4 py-3 text-sm rounded-xl"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}

          <button
            id="lead-submit"
            type="submit"
            disabled={loading || !email}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-all"
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
            ) : (
              hasSavings ? 'Send My Report' : 'Notify Me'
            )}
          </button>

          <p className="text-center text-xs text-gray-600">
            No spam. Unsubscribe anytime. Credex may reach out for high-savings cases.
          </p>
        </form>
      </div>
    </div>
  );
}
