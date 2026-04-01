"use client";
// Landing / marketing page

import Link from 'next/link';
import { LANGUAGES } from '@/lib/languages';

const FEATURES = [
  {
    icon: '🧠',
    title: 'SM-2 Spaced Repetition',
    desc: 'The same algorithm used by Anki. Cards you struggle with come back sooner. Cards you know get spaced out — you never waste time on what you already know.',
  },
  {
    icon: '📊',
    title: 'Tracks Every Card',
    desc: 'Each card has its own ease factor, interval, and due date. Your progress adapts to exactly how well you know each individual word.',
  },
  {
    icon: '🎯',
    title: 'High-Frequency Words First',
    desc: 'Every deck is built around the most common words in each language. The top 100 words cover ~50% of everyday speech. We start there.',
  },
  {
    icon: '🌍',
    title: '5 Languages at Launch',
    desc: 'Chinese, Japanese, Russian, Spanish, and Thai. Each with native script, phonetic pronunciation, and English translation on every card.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#0a0a0a] text-white">

      {/* ── NAV ── */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-sm border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <span className="font-bold text-lg tracking-tight">
            Lingua<span className="text-indigo-400">Rep</span>
          </span>
          <div className="flex items-center gap-3">
            <Link href="/study" className="text-sm text-white/60 hover:text-white transition-colors px-4 py-2">
              Study
            </Link>
            <Link
              href="/study"
              className="text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-full transition-colors"
            >
              Start Free →
            </Link>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="pt-32 pb-20 px-4 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
          ✦ Spaced Repetition · Science-Backed · 5 Languages
        </div>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight tracking-tight mb-6">
          Learn languages<br />
          <span className="text-indigo-400">the smart way.</span>
        </h1>
        <p className="text-white/60 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Master the top 1,000 most common words in 5 languages using the same
          spaced repetition algorithm trusted by millions of learners worldwide.
        </p>
        <Link
          href="/study"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-4 rounded-full transition-all text-base"
        >
          Try it free — no account needed →
        </Link>

        {/* Language flags */}
        <div className="mt-12 flex items-center justify-center gap-3 flex-wrap">
          {LANGUAGES.map(lang => (
            <div key={lang.code} className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-sm">
              <span className="text-xl">{lang.flag}</span>
              <span className="text-white/80">{lang.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-3">How It Works</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Study smarter, not harder</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { step: '01', title: 'Pick a language + deck', desc: 'Choose Easy (Top 100 words) or Advanced (Top 1,000). Start wherever you are.' },
            { step: '02', title: 'Review your due cards', desc: 'See the native script. Recall the meaning. Flip the card to check.' },
            { step: '03', title: 'Rate your recall', desc: 'Again / Hard / Good / Easy. The algorithm schedules when you see each card again.' },
          ].map(s => (
            <div key={s.step} className="bg-[#111] border border-white/8 rounded-2xl p-6">
              <div className="text-indigo-400 text-xs font-bold tracking-widest mb-3">{s.step}</div>
              <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-20 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-3">Features</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Built for real retention</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {FEATURES.map(f => (
            <div key={f.title} className="bg-[#111] border border-white/8 rounded-2xl p-6">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="py-20 px-4 max-w-4xl mx-auto" id="pricing">
        <div className="text-center mb-12">
          <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-3">Pricing</p>
          <h2 className="text-3xl sm:text-4xl font-bold">One plan. All languages.</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Free tier */}
          <div className="bg-[#111] border border-white/8 rounded-2xl p-8">
            <div className="text-sm font-medium text-white/50 mb-2">Free Forever</div>
            <div className="text-4xl font-bold mb-1">$0</div>
            <div className="text-white/40 text-sm mb-6">No account needed</div>
            <ul className="space-y-3 text-sm text-white/70 mb-8">
              <li className="flex items-start gap-2"><span className="text-indigo-400 mt-0.5">✓</span> 10 preview cards per language</li>
              <li className="flex items-start gap-2"><span className="text-indigo-400 mt-0.5">✓</span> All 5 languages</li>
              <li className="flex items-start gap-2"><span className="text-indigo-400 mt-0.5">✓</span> Progress saved in browser</li>
            </ul>
            <Link
              href="/study"
              className="block text-center text-sm font-semibold border border-white/20 hover:border-white/40 text-white px-6 py-3 rounded-full transition-colors"
            >
              Try Free
            </Link>
          </div>
          {/* Pro tier */}
          <div className="bg-indigo-600/10 border border-indigo-500/40 rounded-2xl p-8 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
              MOST POPULAR
            </div>
            <div className="text-sm font-medium text-indigo-400 mb-2">Pro</div>
            <div className="text-4xl font-bold mb-1">$9.99</div>
            <div className="text-white/40 text-sm mb-6">per month · cancel anytime</div>
            <ul className="space-y-3 text-sm text-white/70 mb-8">
              <li className="flex items-start gap-2"><span className="text-indigo-400 mt-0.5">✓</span> All 5 languages</li>
              <li className="flex items-start gap-2"><span className="text-indigo-400 mt-0.5">✓</span> Easy deck — Top 100 words</li>
              <li className="flex items-start gap-2"><span className="text-indigo-400 mt-0.5">✓</span> Advanced deck — Top 1,000 words</li>
              <li className="flex items-start gap-2"><span className="text-indigo-400 mt-0.5">✓</span> Progress synced across devices</li>
              <li className="flex items-start gap-2"><span className="text-indigo-400 mt-0.5">✓</span> Streak tracking + stats</li>
            </ul>
            <a
              href="https://whop.com/checkout/plan_GK7p2zHt1GmbD"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-full transition-colors"
            >
              Get Pro — $9.99/mo
            </a>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-2xl mx-auto bg-[#111] border border-white/8 rounded-3xl p-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Start learning today.</h2>
          <p className="text-white/50 text-lg mb-8">No account required. 10 free cards per language to get started.</p>
          <Link
            href="/study"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-4 rounded-full transition-all text-base"
          >
            Start studying →
          </Link>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/5 py-8 px-4 text-center text-white/50 text-sm">
        <p>© {new Date().getFullYear()} LinguaRep. All rights reserved.</p>
      </footer>
    </div>
  );
}
