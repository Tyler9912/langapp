"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { LANGUAGES } from '@/lib/languages';

const FEATURES = [
  {
    icon: '🧠',
    title: 'SM-2 Spaced Repetition',
    desc: 'The same algorithm used by Anki. Cards you struggle with come back sooner. Cards you nail get spaced out — you never waste time on what you already know.',
    tag: 'Science-backed',
  },
  {
    icon: '📊',
    title: 'Per-Card Progress Tracking',
    desc: 'Each card has its own ease factor, interval, and due date. Your progress adapts to exactly how well you know each individual word.',
    tag: 'Adaptive',
  },
  {
    icon: '🎯',
    title: 'High-Frequency Words First',
    desc: 'Every deck is built around the most common words in each language. The top 100 words cover ~50% of everyday speech. We start there.',
    tag: 'Efficient',
  },
  {
    icon: '🔊',
    title: 'Native Pronunciation',
    desc: 'Tap any card to hear the word spoken aloud in the native language using your device\'s speech synthesis. Real audio, no recordings needed.',
    tag: 'Audio',
  },
  {
    icon: '🌍',
    title: '5 Languages at Launch',
    desc: 'Chinese, Japanese, Russian, Spanish, and Thai. Each with native script, phonetic pronunciation, and English translation on every card.',
    tag: '5 Languages',
  },
  {
    icon: '🔥',
    title: 'Streak & Stats Tracking',
    desc: 'Build a daily habit with streak tracking. See exactly how many cards you\'ve learned, what\'s due, and how your retention is trending.',
    tag: 'Motivation',
  },
];

const STEPS = [
  { n: '01', title: 'Pick a language + deck', desc: 'Choose Easy (Top 100 words) or Advanced (Top 1,000). Start wherever you are — no account needed.' },
  { n: '02', title: 'Review your due cards', desc: 'See the native script and phonetic. Recall the meaning. Flip the card to check yourself.' },
  { n: '03', title: 'Rate your recall', desc: 'Again / Hard / Good / Easy. The SM-2 algorithm schedules exactly when you see each card again.' },
];

const STATS = [
  { value: '1,000+', label: 'Cards per language' },
  { value: '5',      label: 'Languages' },
  { value: 'SM-2',   label: 'Proven algorithm' },
  { value: '100%',   label: 'Free to start' },
];

// Subtle animated gradient orb — pure CSS, no JS
function Orb({ className, style }: { className: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`pointer-events-none absolute rounded-full blur-3xl ${className}`}
      style={style}
      aria-hidden="true"
    />
  );
}

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden" style={{ background: 'var(--bg)', color: 'var(--text)' }}>

      {/* ═══════════════════════════════════════ NAV ═══════════════════════════════════════ */}
      <nav
        className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(10,10,10,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <Link href="/" className="font-bold text-xl tracking-tight" style={{ color: 'var(--text)' }}>
            Lingua<span style={{ color: 'var(--accent)' }}>Rep</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/#pricing" className="text-sm transition-colors px-3 py-1.5 hidden sm:block"
              style={{ color: 'var(--muted)' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
            >
              Pricing
            </Link>
            <Link href="/study" className="text-sm transition-colors px-3 py-1.5"
              style={{ color: 'var(--muted)' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
            >
              Study
            </Link>
            <Link
              href="/study"
              className="text-sm font-semibold px-5 py-2 rounded-full transition-all"
              style={{ background: 'var(--accent)', color: '#fff' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--accent-h)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--accent)')}
            >
              Start Free →
            </Link>
          </div>
        </div>
      </nav>

      {/* ═══════════════════════════════════════ HERO ═══════════════════════════════════════ */}
      <section className="relative pt-36 pb-24 px-4 text-center overflow-hidden">
        <Orb className="top-[-10%] left-[10%] w-[600px] h-[600px] opacity-[0.07]" style={{ background: 'var(--accent)' } as React.CSSProperties} />
        <Orb className="top-[20%] right-[5%] w-[400px] h-[400px] opacity-[0.05]" style={{ background: '#818cf8' } as React.CSSProperties} />

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold mb-8"
            style={{ borderColor: 'rgba(99,102,241,0.3)', background: 'rgba(99,102,241,0.08)', color: 'var(--accent-h)' }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--accent)' }} aria-hidden="true" />
            Spaced Repetition · Science-Backed · 5 Languages
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black leading-none tracking-tight mb-6"
            style={{ letterSpacing: '-0.03em', color: 'var(--text)' }}>
            Learn languages<br />
            <span style={{
              background: 'linear-gradient(135deg, var(--accent) 0%, #a5b4fc 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              the smart way.
            </span>
          </h1>

          <p className="text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: 'var(--muted)' }}>
            Master the top 1,000 most common words in 5 languages using the same
            spaced repetition algorithm trusted by millions of learners worldwide.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/study"
              className="inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full transition-all text-base"
              style={{ background: 'var(--accent)', color: '#fff' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--accent-h)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 32px rgba(99,102,241,0.35)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--accent)'; (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = ''; }}
            >
              Try it free — no account needed →
            </Link>
            <Link href="/#how-it-works" className="text-sm font-medium transition-colors"
              style={{ color: 'var(--muted)' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
            >
              How it works ↓
            </Link>
          </div>

          {/* Language flags row */}
          <div className="flex items-center justify-center gap-3 flex-wrap">
            {LANGUAGES.map(lang => (
              <Link key={lang.code} href="/study"
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'rgba(241,245,249,0.75)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(99,102,241,0.4)'; (e.currentTarget as HTMLElement).style.background = 'rgba(99,102,241,0.08)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.background = 'var(--surface)'; }}
              >
                <span className="text-xl" aria-hidden="true">{lang.flag}</span>
                <span>{lang.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════ STATS BAR ═══════════════════════════════════════ */}
      <div className="border-y py-10" style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'var(--surface)' }}>
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {STATS.map(s => (
            <div key={s.label}>
              <div className="text-3xl font-black" style={{ color: 'var(--accent-h)' }}>{s.value}</div>
              <div className="text-xs font-semibold uppercase tracking-widest mt-1" style={{ color: 'var(--muted)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════ HOW IT WORKS ═══════════════════════════════════════ */}
      <section id="how-it-works" className="py-28 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-[0.2em] uppercase mb-3" style={{ color: 'var(--accent)' }}>How It Works</p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight" style={{ letterSpacing: '-0.02em' }}>
            Study smarter, not harder.
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {STEPS.map((s, i) => (
            <div key={s.n}
              className="rounded-2xl p-7 transition-all duration-300 group"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(99,102,241,0.4)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 1px rgba(99,102,241,0.1), 0 8px 24px rgba(99,102,241,0.08)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.boxShadow = ''; }}
            >
              <div className="text-4xl font-black mb-5 leading-none" style={{ color: 'rgba(99,102,241,0.2)' }}>{s.n}</div>
              <h3 className="font-bold text-lg mb-3" style={{ color: 'var(--text)' }}>{s.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{s.desc}</p>
              {i < STEPS.length - 1 && (
                <div className="mt-5 h-0.5 w-8 rounded-full" style={{ background: 'var(--accent)' }} aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════ FEATURES ═══════════════════════════════════════ */}
      <section className="py-28 px-4" style={{ background: 'var(--surface)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold tracking-[0.2em] uppercase mb-3" style={{ color: 'var(--accent)' }}>Features</p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight" style={{ letterSpacing: '-0.02em' }}>
              Built for real retention.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map(f => (
              <div key={f.title}
                className="rounded-2xl p-7 transition-all duration-300"
                style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(99,102,241,0.35)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.transform = ''; }}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl" aria-hidden="true">{f.icon}</span>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                    style={{ background: 'rgba(99,102,241,0.1)', color: 'var(--accent-h)', border: '1px solid rgba(99,102,241,0.2)' }}>
                    {f.tag}
                  </span>
                </div>
                <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--text)' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════ LANGUAGE SHOWCASE ═══════════════════════════════════════ */}
      <section className="py-28 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-[0.2em] uppercase mb-3" style={{ color: 'var(--accent)' }}>Languages</p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight" style={{ letterSpacing: '-0.02em' }}>
            5 languages. One app.
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            Each language comes with native script, phonetic pronunciation, and curated high-frequency word decks.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {LANGUAGES.map(lang => (
            <Link key={lang.code} href="/study"
              className="group rounded-2xl p-6 transition-all duration-300 block"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(99,102,241,0.4)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 16px 40px rgba(99,102,241,0.12)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = ''; }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl" aria-hidden="true">{lang.flag}</span>
                <div>
                  <div className="font-bold text-lg leading-tight" style={{ color: 'var(--text)' }}>{lang.label}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{lang.script}</div>
                </div>
              </div>
              <div className="flex gap-2 mb-5">
                <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--muted)' }}>
                  Easy: {lang.easyCount} cards
                </span>
                <span className="text-xs px-2.5 py-1 rounded-full" style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--muted)' }}>
                  Adv: {lang.advancedCount} cards
                </span>
              </div>
              <div className="text-sm font-semibold flex items-center gap-1 transition-all duration-200"
                style={{ color: 'var(--accent)' }}>
                Start studying <span aria-hidden="true">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════ PRICING ═══════════════════════════════════════ */}
      <section id="pricing" className="py-28 px-4" style={{ background: 'var(--surface)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold tracking-[0.2em] uppercase mb-3" style={{ color: 'var(--accent)' }}>Pricing</p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight" style={{ letterSpacing: '-0.02em' }}>
              One plan. All languages.
            </h2>
            <p className="mt-4 text-sm" style={{ color: 'var(--muted)' }}>No account needed to get started. Upgrade when you&apos;re ready.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Free */}
            <div className="rounded-2xl p-8" style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}>
              <div className="text-sm font-medium mb-2" style={{ color: 'var(--muted)' }}>Free Forever</div>
              <div className="text-5xl font-black mb-1" style={{ color: 'var(--text)' }}>$0</div>
              <div className="text-sm mb-8" style={{ color: 'var(--muted)' }}>No account needed</div>
              <ul className="space-y-3 text-sm mb-8" style={{ color: 'rgba(241,245,249,0.7)' }}>
                {['10 preview cards per language', 'All 5 languages', 'Progress saved in browser', 'Full SM-2 algorithm'].map(item => (
                  <li key={item} className="flex items-start gap-2">
                    <span style={{ color: 'var(--accent)' }} aria-hidden="true">✓</span> {item}
                  </li>
                ))}
              </ul>
              <Link href="/study"
                className="block text-center text-sm font-semibold py-3 rounded-full transition-all"
                style={{ border: '1px solid rgba(255,255,255,0.15)', color: 'var(--text)' }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)')}
              >
                Try Free
              </Link>
            </div>

            {/* Pro */}
            <div className="rounded-2xl p-8 relative"
              style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.4)' }}>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-black px-4 py-1.5 rounded-full"
                style={{ background: 'var(--accent)', color: '#fff', letterSpacing: '0.08em' }}>
                MOST POPULAR
              </div>
              <div className="text-sm font-medium mb-2" style={{ color: 'var(--accent-h)' }}>Pro</div>
              <div className="text-5xl font-black mb-1" style={{ color: 'var(--text)' }}>$9.99</div>
              <div className="text-sm mb-8" style={{ color: 'var(--muted)' }}>per month · cancel anytime</div>
              <ul className="space-y-3 text-sm mb-8" style={{ color: 'rgba(241,245,249,0.7)' }}>
                {[
                  'All 5 languages',
                  'Easy deck — Top 100 words',
                  'Advanced deck — Top 1,000 words',
                  'Progress synced across devices',
                  'Streak tracking + stats dashboard',
                ].map(item => (
                  <li key={item} className="flex items-start gap-2">
                    <span style={{ color: 'var(--accent-h)' }} aria-hidden="true">✓</span> {item}
                  </li>
                ))}
              </ul>
              <a
                href="https://whop.com/checkout/plan_GK7p2zHt1GmbD"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center text-sm font-bold py-3 rounded-full transition-all"
                style={{ background: 'var(--accent)', color: '#fff' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--accent-h)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(99,102,241,0.4)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--accent)'; (e.currentTarget as HTMLElement).style.boxShadow = ''; }}
              >
                Get Pro — $9.99/mo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════ FINAL CTA ═══════════════════════════════════════ */}
      <section className="py-28 px-4 text-center relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true"
          style={{ background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.07) 0%, transparent 70%)' }} />
        <div className="relative z-10 max-w-2xl mx-auto rounded-3xl p-14"
          style={{ background: 'var(--surface)', border: '1px solid rgba(99,102,241,0.2)' }}>
          <div className="text-4xl mb-4" aria-hidden="true">🚀</div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4" style={{ letterSpacing: '-0.02em' }}>
            Start learning today.
          </h2>
          <p className="text-lg mb-10" style={{ color: 'var(--muted)' }}>
            No account required. 10 free cards per language to get started.
          </p>
          <Link
            href="/study"
            className="inline-flex items-center gap-2 font-bold px-10 py-4 rounded-full transition-all text-base"
            style={{ background: 'var(--accent)', color: '#fff' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--accent-h)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 32px rgba(99,102,241,0.4)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--accent)'; (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = ''; }}
          >
            Start studying for free →
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════ FOOTER ═══════════════════════════════════════ */}
      <footer className="border-t py-10 px-4" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link href="/" className="font-bold text-lg tracking-tight" style={{ color: 'var(--text)' }}>
            Lingua<span style={{ color: 'var(--accent)' }}>Rep</span>
          </Link>
          <p className="text-sm" style={{ color: 'var(--muted)' }}>
            © {new Date().getFullYear()} LinguaRep · Built for real language learners.
          </p>
          <div className="flex items-center gap-6 text-sm" style={{ color: 'var(--muted)' }}>
            <Link href="/#how-it-works"
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
            >How it works</Link>
            <Link href="/#pricing"
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
            >Pricing</Link>
            <Link href="/study"
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
            >Study</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}
