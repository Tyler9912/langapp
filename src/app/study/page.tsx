"use client";
/**
 * Study page — language picker + difficulty selector.
 * After picking, renders the flashcard session inline.
 */

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { LANGUAGES, type LanguageMeta, type Difficulty, type FlashCard } from '@/lib/languages';
import { applyRating, defaultProgress, isDue, type CardProgress } from '@/lib/sm2';
import { loadStreak, recordStudyActivity, type StreakData } from '@/lib/streak';

// ── Local storage key ──────────────────────────────────────────────────────
const STORAGE_KEY = 'linguarep_progress';

function loadProgress(): Record<string, CardProgress> {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch { return {}; }
}

function saveProgress(p: Record<string, CardProgress>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}

// ── Free tier card limit (Pro users get unlimited) ────────────────────────
const FREE_LIMIT = 10;

// Whop OAuth URL — uses OAuth Client ID (from Whop OAuth section)
const WHOP_OAUTH_URL =
  `https://whop.com/oauth?client_id=${process.env.NEXT_PUBLIC_WHOP_CLIENT_ID}` +
  `&redirect_uri=${encodeURIComponent(
    (process.env.NEXT_PUBLIC_BASE_URL ?? 'https://langapp-rho.vercel.app') +
    '/api/whop/callback'
  )}&response_type=code`;

// ── BCP-47 language codes for Web Speech API TTS ─────────────────────────
const LANG_BCP47: Record<string, string> = {
  chinese:  'zh-CN',
  japanese: 'ja-JP',
  russian:  'ru-RU',
  spanish:  'es-ES',
  thai:     'th-TH',
};

function speak(text: string, langCode: string) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  window.speechSynthesis.cancel(); // stop anything currently playing
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = LANG_BCP47[langCode] ?? 'en-US';
  window.speechSynthesis.speak(utt);
}

// ── Rating button config ───────────────────────────────────────────────────
const RATINGS = [
  { value: 1 as const, label: 'Again', sublabel: '< 1 day',  color: 'bg-red-600 hover:bg-red-500' },
  { value: 2 as const, label: 'Hard',  sublabel: '~1 day',   color: 'bg-orange-600 hover:bg-orange-500' },
  { value: 3 as const, label: 'Good',  sublabel: '~6 days',  color: 'bg-emerald-600 hover:bg-emerald-500' },
  { value: 4 as const, label: 'Easy',  sublabel: '~10 days', color: 'bg-indigo-600 hover:bg-indigo-500' },
];

// ──────────────────────────────────────────────────────────────────────────
// Main component
// ──────────────────────────────────────────────────────────────────────────
export default function StudyPage() {
  const [selectedLang, setSelectedLang] = useState<LanguageMeta | null>(null);
  const [difficulty, setDifficulty]     = useState<Difficulty>('easy');
  const [cards, setCards]               = useState<FlashCard[]>([]);
  const [queue, setQueue]               = useState<FlashCard[]>([]);
  const [current, setCurrent]           = useState<FlashCard | null>(null);
  const [flipped, setFlipped]           = useState(false);
  const [progress, setProgress]         = useState<Record<string, CardProgress>>({});
  const [sessionDone, setSessionDone]   = useState<number>(0);
  const [loading, setLoading]           = useState(false);
  const [isPro, setIsPro]       = useState(false);
  const [streak, setStreak]     = useState<StreakData | null>(null);

  // Load progress, streak, and Pro status on mount
  useEffect(() => {
    setProgress(loadProgress());
    setStreak(loadStreak());
    fetch('/api/whop/verify')
      .then(r => r.json())
      .then(({ pro }) => setIsPro(Boolean(pro)))
      .catch(() => {});
  }, []);

  // Load cards when language/difficulty changes
  useEffect(() => {
    if (!selectedLang) return;
    setLoading(true);
    setFlipped(false);
    setSessionDone(0);

    // Dynamic import of the JSON card file
    import(`@/lib/cards/${selectedLang.code}.json`)
      .then((mod) => {
        const allCards: FlashCard[] = mod[difficulty] ?? [];
        // Pro users get all cards; free tier capped at FREE_LIMIT
        const limited = isPro ? allCards : allCards.slice(0, FREE_LIMIT);
        setCards(limited);

        // Build queue: due cards first, then new cards
        const stored = loadProgress();
        const due = limited.filter(c => {
          const p = stored[c.id];
          return !p || isDue(p);
        });
        setQueue(due);
        setCurrent(due[0] ?? null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [selectedLang, difficulty]);

  const handleRating = useCallback((rating: 1 | 2 | 3 | 4) => {
    if (!current) return;

    const stored = loadProgress();
    const prev   = stored[current.id] ?? defaultProgress(current.id);
    const next   = applyRating(prev, rating);

    const updated = { ...stored, [current.id]: next };
    saveProgress(updated);
    setProgress(updated);
    setStreak(recordStudyActivity());

    const remaining = queue.slice(1);
    setQueue(remaining);
    setCurrent(remaining[0] ?? null);
    setFlipped(false);
    setSessionDone(d => d + 1);
  }, [current, queue]);

  // Keyboard shortcuts: Space = flip, 1/2/3/4 = rate
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!current) return;
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setFlipped(f => !f); }
      if (flipped) {
        if (e.key === '1') handleRating(1);
        if (e.key === '2') handleRating(2);
        if (e.key === '3') handleRating(3);
        if (e.key === '4') handleRating(4);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [current, flipped, handleRating]);

  // ── Stats for current deck ───────────────────────────────────────────────
  function deckStats() {
    const total   = cards.length;
    const learned = cards.filter(c => (progress[c.id]?.reps ?? 0) > 0).length;
    const due     = cards.filter(c => { const p = progress[c.id]; return !p || isDue(p); }).length;
    return { total, learned, due };
  }

  // ── Language picker screen ───────────────────────────────────────────────
  if (!selectedLang) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white">
        <nav className="border-b border-white/5 px-4 sm:px-6 h-14 flex items-center justify-between max-w-6xl mx-auto">
          <Link href="/" className="font-bold text-lg tracking-tight">
            Lingua<span className="text-indigo-400">Rep</span>
          </Link>
          <div className="flex items-center gap-2">
            {/* Streak counter */}
            {streak && streak.currentStreak > 0 && (
              <Link href="/stats" className="flex items-center gap-1 text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20 px-3 py-1 rounded-full hover:bg-orange-500/20 transition-colors">
                🔥 {streak.currentStreak} day{streak.currentStreak !== 1 ? 's' : ''}
              </Link>
            )}
            <Link href="/stats" className="text-xs text-white/40 hover:text-white/70 transition-colors px-2 py-1">
              Stats
            </Link>
            {isPro ? (
              <span className="text-xs font-semibold bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 px-3 py-1 rounded-full">
                ✦ Pro
              </span>
            ) : (
              <a
                href={WHOP_OAUTH_URL}
                className="text-xs font-semibold bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 px-3 py-1 rounded-full transition-colors"
              >
                Already paid? Connect →
              </a>
            )}
          </div>
        </nav>

        <main className="max-w-4xl mx-auto px-4 py-12">
          <h1 className="text-3xl font-bold mb-2">Choose a language</h1>
          <p className="text-white/50 mb-8">Pick where you want to start. You can switch anytime.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {LANGUAGES.map(lang => {
              const stored = loadProgress();
              const allCards = cards; // empty here — just show counts from metadata
              void allCards;
              return (
                <button
                  key={lang.code}
                  onClick={() => { setSelectedLang(lang); setDifficulty('easy'); }}
                  className="bg-[#111] hover:bg-[#1a1a1a] border border-white/8 hover:border-indigo-500/40 rounded-2xl p-6 text-left transition-all group"
                >
                  <div className="text-4xl mb-3">{lang.flag}</div>
                  <div className="font-semibold text-lg mb-1">{lang.label}</div>
                  <div className="text-white/40 text-xs mb-3">{lang.script}</div>
                  <div className="flex gap-3 text-xs">
                    <span className="bg-white/5 px-2 py-1 rounded-full">Easy: {lang.easyCount} cards</span>
                    <span className="bg-white/5 px-2 py-1 rounded-full">Adv: {lang.advancedCount} cards</span>
                  </div>
                  <div className="mt-4 text-indigo-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Start studying →
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 bg-indigo-600/10 border border-indigo-500/20 rounded-xl p-4 text-sm text-white/60">
            <span className="text-indigo-400 font-medium">Free tier:</span> 10 preview cards per language.{' '}
            <Link href="/#pricing" className="text-indigo-400 hover:underline">Upgrade to Pro</Link>{' '}
            for full access to all decks.
          </div>
        </main>
      </div>
    );
  }

  // ── Deck / difficulty picker ─────────────────────────────────────────────
  if (selectedLang && !current && sessionDone === 0) {
    const stats = deckStats();
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white">
        <nav className="border-b border-white/5 px-4 sm:px-6 h-14 flex items-center gap-4 max-w-6xl mx-auto">
          <button onClick={() => setSelectedLang(null)} className="text-white/40 hover:text-white text-sm transition-colors">
            ← Back
          </button>
          <span className="text-xl">{selectedLang.flag}</span>
          <span className="font-semibold">{selectedLang.label}</span>
        </nav>

        <main className="max-w-2xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold mb-6">Choose difficulty</h2>
          <div className="grid grid-cols-2 gap-4 mb-8">
            {(['easy', 'advanced'] as Difficulty[]).map(d => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={`rounded-2xl p-6 border text-left transition-all ${
                  difficulty === d
                    ? 'border-indigo-500 bg-indigo-600/10'
                    : 'border-white/8 bg-[#111] hover:border-white/20'
                }`}
              >
                <div className="font-semibold text-lg mb-1 capitalize">{d === 'easy' ? '🟢 Easy' : '🔴 Advanced'}</div>
                <div className="text-white/50 text-sm">
                  {d === 'easy' ? 'Top 100 most common words' : 'Top 1,000 most common words'}
                </div>
                <div className="text-white/30 text-xs mt-2">
                  {d === 'easy' ? `${selectedLang.easyCount} cards` : `${selectedLang.advancedCount} cards`}
                </div>
              </button>
            ))}
          </div>

          {/* Stats */}
          {stats.total > 0 && (
            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { label: 'Total', value: stats.total },
                { label: 'Due today', value: stats.due },
                { label: 'Learned', value: stats.learned },
              ].map(s => (
                <div key={s.label} className="bg-[#111] border border-white/8 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-indigo-400">{s.value}</div>
                  <div className="text-white/40 text-xs mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          )}

          <button
            onClick={() => {
              // re-trigger the card load effect
              setSelectedLang({ ...selectedLang });
            }}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-4 rounded-full transition-colors text-base"
          >
            {loading ? 'Loading...' : `Start ${difficulty === 'easy' ? 'Easy' : 'Advanced'} deck →`}
          </button>
        </main>
      </div>
    );
  }

  // ── Session complete screen ──────────────────────────────────────────────
  if (!current && sessionDone > 0) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center px-4 text-center">
        <div className="text-6xl mb-6">🎉</div>
        <h2 className="text-3xl font-bold mb-2">Session complete!</h2>
        <p className="text-white/50 mb-2">You reviewed <span className="text-white font-semibold">{sessionDone} cards</span> in {selectedLang.label}.</p>
        <p className="text-white/40 text-sm mb-8">Come back tomorrow for your next due cards.</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={() => { setSessionDone(0); setSelectedLang({ ...selectedLang! }); }}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3 rounded-full transition-colors"
          >
            Review again
          </button>
          <button
            onClick={() => setSelectedLang(null)}
            className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-full transition-colors"
          >
            Switch language
          </button>
        </div>
      </div>
    );
  }

  // ── Main flashcard study UI ──────────────────────────────────────────────
  const remaining = queue.length;
  const totalInSession = sessionDone + remaining;
  const progressPct = totalInSession > 0 ? Math.round((sessionDone / totalInSession) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
      {/* Header */}
      <nav className="border-b border-white/5 px-4 sm:px-6 h-14 flex items-center gap-4 max-w-6xl mx-auto w-full">
        <button
          onClick={() => { setSelectedLang(null); setCurrent(null); setSessionDone(0); }}
          className="text-white/40 hover:text-white text-sm transition-colors"
        >
          ← Exit
        </button>
        <span className="text-xl">{selectedLang?.flag}</span>
        <span className="text-sm font-medium">{selectedLang?.label} · {difficulty === 'easy' ? 'Easy' : 'Advanced'}</span>
        <div className="ml-auto text-white/40 text-sm">{remaining} remaining</div>
      </nav>

      {/* Progress bar */}
      <div className="w-full h-1 bg-white/5">
        <div
          className="h-full bg-indigo-500 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Card area */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 gap-6">
        {current && (
          <>
            {/* Flip card — height is auto so long sentences don't overflow */}
            <div
              className="flip-card w-full max-w-lg cursor-pointer select-none"
              onClick={() => setFlipped(f => !f)}
              role="button"
              aria-label={flipped ? 'Card showing answer' : 'Card showing question — click to flip'}
            >
              <div className={`flip-card-inner ${flipped ? 'flipped' : ''}`}>
                {/* Front — native script */}
                <div className="flip-card-front bg-[#111] border border-white/10 rounded-2xl flex flex-col items-center justify-center p-8 gap-3 min-h-[220px]">
                  <div className="text-white/50 text-xs uppercase tracking-widest mb-2">
                    {selectedLang?.label} · {difficulty === 'easy' ? 'Easy' : 'Advanced'}
                  </div>
                  {/* Font size shrinks for longer text so it always fits */}
                  <div className={`font-bold text-center leading-tight ${
                    current.native.length > 20 ? 'text-2xl sm:text-3xl' :
                    current.native.length > 8  ? 'text-3xl sm:text-4xl' :
                                                  'text-4xl sm:text-5xl'
                  }`}>
                    {current.native}
                  </div>
                  {current.phonetic && (
                    <div className="text-white/50 text-sm mt-1 text-center">{current.phonetic}</div>
                  )}
                  {/* Audio button — speaks the native word/phrase aloud */}
                  <button
                    onClick={(e) => { e.stopPropagation(); speak(current.native, selectedLang?.code ?? ''); }}
                    aria-label="Hear pronunciation"
                    className="mt-2 flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-colors bg-indigo-500/10 hover:bg-indigo-500/20 px-3 py-1.5 rounded-full"
                  >
                    🔊 Hear it
                  </button>
                  <div className="mt-2 text-white/50 text-xs">Click or press Space to flip</div>
                </div>

                {/* Back — English translation */}
                <div className="flip-card-back bg-[#1a1a1a] border border-indigo-500/30 rounded-2xl flex flex-col items-center justify-center p-8 gap-3 min-h-[220px]">
                  <div className="text-indigo-400 text-xs uppercase tracking-widest mb-2">Translation</div>
                  <div className={`font-semibold text-center leading-snug ${
                    current.english.length > 30 ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
                  }`}>
                    {current.english}
                  </div>
                  <div className="mt-4 text-white/50 text-xs">How well did you know this?</div>
                </div>
              </div>
            </div>

            {/* Rating buttons — only show after flip */}
            {flipped ? (
              <div className="flex flex-wrap gap-3 justify-center w-full max-w-lg">
                {RATINGS.map(r => (
                  <button
                    key={r.value}
                    onClick={() => handleRating(r.value)}
                    aria-label={`${r.label} — next review in ${r.sublabel} (press ${r.value})`}
                    className={`flex-1 min-w-[80px] ${r.color} text-white font-semibold py-3 px-4 rounded-xl transition-all text-sm`}
                  >
                    <div>{r.label}</div>
                    <div className="text-white/60 text-xs font-normal">{r.sublabel}</div>
                  </button>
                ))}
              </div>
            ) : (
              <button
                onClick={() => setFlipped(true)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-10 py-4 rounded-full transition-colors"
              >
                Flip card
              </button>
            )}

            <p className="text-white/50 text-xs text-center">
              Keyboard: <kbd className="bg-white/5 px-1.5 py-0.5 rounded text-xs">Space</kbd> to flip ·{' '}
              <kbd className="bg-white/5 px-1.5 py-0.5 rounded text-xs">1</kbd>–
              <kbd className="bg-white/5 px-1.5 py-0.5 rounded text-xs">4</kbd> to rate
            </p>
          </>
        )}
      </main>
    </div>
  );
}
