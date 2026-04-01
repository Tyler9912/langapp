"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { LANGUAGES } from '@/lib/languages';
import { loadStreak, type StreakData } from '@/lib/streak';
import { type CardProgress } from '@/lib/sm2';

const STORAGE_KEY  = 'linguarep_progress';
const DAYS_TO_SHOW = 30; // heatmap window

function loadProgress(): Record<string, CardProgress> {
  if (typeof window === 'undefined') return {};
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
  catch { return {}; }
}

// Last N days as YYYY-MM-DD strings
function lastNDays(n: number): string[] {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (n - 1 - i));
    return d.toISOString().slice(0, 10);
  });
}

export default function StatsPage() {
  const [streak,   setStreak]   = useState<StreakData | null>(null);
  const [progress, setProgress] = useState<Record<string, CardProgress>>({});

  useEffect(() => {
    setStreak(loadProgress() && loadStreak());
    setProgress(loadProgress());
  }, []);

  if (!streak) return null;

  const days = lastNDays(DAYS_TO_SHOW);
  const maxActivity = Math.max(1, ...days.map(d => streak.activityByDate[d] ?? 0));

  // Per-language stats
  const langStats = LANGUAGES.map(lang => {
    const keys    = Object.keys(progress).filter(id => id.startsWith(lang.code));
    const learned = keys.filter(id => (progress[id]?.reps ?? 0) > 0).length;
    const total   = Object.values(progress).filter(p =>
      Object.keys(progress).find(k => k === p.cardId)?.startsWith(lang.code)
    ).length;
    return { lang, learned, total: keys.length };
  });

  const totalCardsLearned = Object.values(progress).filter(p => p.reps > 0).length;
  const totalReviews      = Object.values(progress).reduce((sum, p) => sum + p.reps, 0);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Nav */}
      <nav className="border-b border-white/5 px-4 sm:px-6 h-14 flex items-center justify-between max-w-4xl mx-auto">
        <Link href="/" className="font-bold text-lg tracking-tight">
          Lingua<span className="text-indigo-400">Rep</span>
        </Link>
        <Link href="/study" className="text-sm text-white/50 hover:text-white transition-colors">
          ← Back to study
        </Link>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-10 space-y-10">
        <div>
          <h1 className="text-3xl font-bold mb-1">Your progress</h1>
          <p className="text-white/40 text-sm">All data stored locally in your browser.</p>
        </div>

        {/* Top stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Current streak',  value: streak.currentStreak,   suffix: streak.currentStreak === 1 ? ' day' : ' days', icon: '🔥' },
            { label: 'Longest streak',  value: streak.longestStreak,   suffix: streak.longestStreak === 1 ? ' day' : ' days', icon: '🏆' },
            { label: 'Cards learned',   value: totalCardsLearned,      suffix: '',       icon: '🧠' },
            { label: 'Total reviews',   value: totalReviews,           suffix: '',       icon: '📊' },
          ].map(s => (
            <div key={s.label} className="bg-[#111] border border-white/8 rounded-2xl p-5 text-center">
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className="text-3xl font-bold text-white">
                {s.value}<span className="text-lg font-normal text-white/50">{s.suffix}</span>
              </div>
              <div className="text-white/40 text-xs mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Activity heatmap — last 30 days */}
        <div className="bg-[#111] border border-white/8 rounded-2xl p-6">
          <h2 className="text-sm font-semibold text-white/60 uppercase tracking-widest mb-4">
            Activity — last {DAYS_TO_SHOW} days
          </h2>
          <div className="flex gap-1 flex-wrap">
            {days.map(d => {
              const count     = streak.activityByDate[d] ?? 0;
              const intensity = count === 0 ? 0 : Math.ceil((count / maxActivity) * 4);
              const bg = [
                'bg-white/5',
                'bg-indigo-900/60',
                'bg-indigo-700/70',
                'bg-indigo-500/80',
                'bg-indigo-400',
              ][intensity];
              return (
                <div
                  key={d}
                  title={`${d}: ${count} card${count !== 1 ? 's' : ''}`}
                  className={`w-7 h-7 rounded ${bg} transition-colors`}
                />
              );
            })}
          </div>
          <div className="flex items-center gap-2 mt-3 text-xs text-white/30">
            <span>Less</span>
            {['bg-white/5','bg-indigo-900/60','bg-indigo-700/70','bg-indigo-500/80','bg-indigo-400'].map(c => (
              <div key={c} className={`w-3 h-3 rounded ${c}`} />
            ))}
            <span>More</span>
          </div>
        </div>

        {/* Per-language breakdown */}
        <div className="bg-[#111] border border-white/8 rounded-2xl p-6">
          <h2 className="text-sm font-semibold text-white/60 uppercase tracking-widest mb-4">
            By language
          </h2>
          <div className="space-y-4">
            {langStats.map(({ lang, learned, total }) => {
              const pct = total > 0 ? Math.round((learned / total) * 100) : 0;
              return (
                <div key={lang.code}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-xl">{lang.flag}</span>
                      <span className="font-medium">{lang.label}</span>
                    </div>
                    <span className="text-white/40 text-xs">{learned} / {total || '—'} cards</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Days studied */}
        <p className="text-white/30 text-sm text-center">
          You've studied on {streak.totalDaysStudied} day{streak.totalDaysStudied !== 1 ? 's' : ''} total.
        </p>

        <div className="text-center">
          <Link
            href="/study"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-4 rounded-full transition-colors"
          >
            Keep studying →
          </Link>
        </div>
      </main>
    </div>
  );
}
