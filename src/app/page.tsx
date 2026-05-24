'use client';

import Link from 'next/link';
import { ArrowRight, Zap, Shield, BarChart3, Sparkles, CheckCircle2, TrendingDown } from 'lucide-react';

const TOOLS = ['Cursor', 'Claude', 'ChatGPT', 'GitHub Copilot', 'Gemini', 'Windsurf'];

const FEATURES = [
  {
    icon: BarChart3,
    title: 'Per-tool breakdown',
    desc: 'See exactly what you\'re overpaying on — down to the dollar, per tool, per seat.',
  },
  {
    icon: TrendingDown,
    title: 'Defensible savings math',
    desc: 'Not vibes — actual pricing logic a finance person would sign off on.',
  },
  {
    icon: Sparkles,
    title: 'AI-personalized summary',
    desc: 'A 100-word CFO-style analysis of your specific stack, generated instantly.',
  },
  {
    icon: Shield,
    title: 'No login required',
    desc: 'Get your full audit instantly. Email only asked after you see your results.',
  },
];

const TESTIMONIALS = [
  { quote: 'Found $800/month we were wasting on overlapping tools. 10 minutes, zero effort.', name: 'Head of Eng', company: 'Series A startup', savings: '$9,600/yr' },
  { quote: 'We had Cursor AND Copilot for the same 4 devs. Nobody noticed until this audit.', name: 'CTO', company: 'B2B SaaS', savings: '$480/yr' },
  { quote: 'Honest tool — it told me our stack was actually fine. That kind of honesty earns trust.', name: 'Solo Founder', company: 'Bootstrapped', savings: 'Already optimal' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-violet-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-0 w-[500px] h-[400px] bg-blue-600/8 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-0 w-[400px] h-[300px] bg-emerald-600/6 rounded-full blur-[80px]" />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white text-lg tracking-tight">SpendWise AI</span>
        </div>
        <Link
          href="/audit"
          id="nav-cta"
          className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-violet-500/40 text-white text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200"
        >
          Start Free Audit
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-4 py-1.5 text-sm text-violet-300 mb-8">
          <Sparkles className="w-3.5 h-3.5" />
          Free · No signup required · Instant results
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.05] mb-6">
          Stop overpaying for
          <br />
          <span className="gradient-text">AI tools.</span>
        </h1>

        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Most startups waste <strong className="text-white">$300–$800/month</strong> on AI tools they don't need — wrong plans, redundant subscriptions, retail pricing.
          <br className="hidden sm:block" />
          <span className="text-gray-300"> Get your free audit in 60 seconds.</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <Link
            href="/audit"
            id="hero-cta"
            className="group flex items-center gap-3 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-200 shadow-[0_0_40px_rgba(124,58,237,0.3)] hover:shadow-[0_0_60px_rgba(124,58,237,0.4)]"
          >
            Audit My AI Spend — Free
            <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <p className="text-sm text-gray-500">
          Supports {TOOLS.join(', ')} & more
        </p>

        {/* Floating stats */}
        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mt-16">
          {[
            { label: 'avg monthly savings', value: '$480' },
            { label: 'tools audited', value: '8+' },
            { label: 'time to results', value: '60s' },
          ].map((stat) => (
            <div key={stat.label} className="glass-card p-4 text-center">
              <div className="text-2xl font-black gradient-text">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-3">How it works</h2>
          <p className="text-gray-400">Answer 10 questions. Get a CFO-grade AI spend analysis.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((f, i) => (
            <div key={f.title} className="glass-card p-6 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/20 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <f.icon className="w-5 h-5 text-violet-400" />
              </div>
              <div className="text-xs text-gray-600 font-mono mb-2">0{i + 1}</div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Supported tools */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        <div className="glass rounded-2xl p-8 text-center">
          <p className="text-gray-400 text-sm mb-6 uppercase tracking-widest font-medium">Audits these tools</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              { name: 'Cursor', color: '#000', bg: 'bg-white/10' },
              { name: 'Claude', color: '#D4A882', bg: 'bg-amber-500/10' },
              { name: 'ChatGPT', color: '#10A37F', bg: 'bg-emerald-500/10' },
              { name: 'GitHub Copilot', color: '#24292F', bg: 'bg-white/10' },
              { name: 'Gemini', color: '#4285F4', bg: 'bg-blue-500/10' },
              { name: 'Windsurf', color: '#5B8AF5', bg: 'bg-indigo-500/10' },
              { name: 'Anthropic API', color: '#D4A882', bg: 'bg-amber-500/10' },
              { name: 'OpenAI API', color: '#10A37F', bg: 'bg-emerald-500/10' },
            ].map((tool) => (
              <div
                key={tool.name}
                className={`${tool.bg} border border-white/8 rounded-full px-4 py-1.5 text-sm font-medium text-gray-300`}
              >
                {tool.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <p className="text-gray-500 text-sm italic mb-1">* Testimonials are illustrative examples of common findings</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="glass-card p-6">
              <div className="flex items-center gap-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-amber-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">"{t.quote}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white text-sm font-medium">{t.name}</div>
                  <div className="text-gray-500 text-xs">{t.company}</div>
                </div>
                <div className="text-emerald-400 text-sm font-bold">{t.savings}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-16 text-center">
        <div className="glass rounded-2xl p-12 glow-purple">
          <h2 className="text-3xl font-bold text-white mb-3">
            Find out what you're wasting — for free
          </h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Takes 60 seconds. No credit card. No login. Just an honest look at your AI stack.
          </p>
          <Link
            href="/audit"
            id="bottom-cta"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 shadow-[0_0_40px_rgba(124,58,237,0.3)]"
          >
            Start My Free Audit
            <ArrowRight className="w-5 h-5" />
          </Link>
          <div className="flex items-center justify-center gap-6 mt-8">
            {['No login required', 'Results in 60 seconds', 'Finance-grade analysis'].map((item) => (
              <div key={item} className="flex items-center gap-1.5 text-gray-500 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 max-w-6xl mx-auto px-6 py-8 border-t border-white/5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="text-gray-400 text-sm">SpendWise AI by <a href="https://credex.rocks" className="text-gray-300 hover:text-white transition-colors">Credex</a></span>
          </div>
          <p className="text-gray-600 text-xs">
            Pricing data current as of May 2026. See{' '}
            <a href="https://github.com" className="underline hover:text-gray-400 transition-colors">
              PRICING_DATA.md
            </a>{' '}
            for sources.
          </p>
        </div>
      </footer>
    </div>
  );
}
