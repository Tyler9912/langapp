/**
 * SM-2 Spaced Repetition Algorithm
 * Ported from lifeboard/lang_db.py
 *
 * Ratings:
 *   1 = Again  — forgot completely, reset to day 1
 *   2 = Hard   — remembered with difficulty
 *   3 = Good   — normal recall
 *   4 = Easy   — instant recall
 */

export interface CardProgress {
  cardId: string;
  easeFactor: number;   // default 2.5, clamped 1.3–4.0
  interval: number;     // days until next review
  reps: number;         // consecutive successful reviews
  dueDate: string;      // ISO date string YYYY-MM-DD
  lastReviewed: string | null;
}

export function defaultProgress(cardId: string): CardProgress {
  return {
    cardId,
    easeFactor: 2.5,
    interval: 1,
    reps: 0,
    dueDate: today(),
    lastReviewed: null,
  };
}

export function applyRating(prog: CardProgress, rating: 1 | 2 | 3 | 4): CardProgress {
  let { easeFactor: ef, interval: iv, reps } = prog;

  if (rating === 1) {       // Again — forgot
    reps = 0;
    iv = 1;
    ef = Math.max(1.3, ef - 0.2);
  } else if (rating === 2) { // Hard
    reps += 1;
    iv = Math.max(1, Math.round(iv * 1.2));
    ef = Math.max(1.3, ef - 0.15);
  } else if (rating === 3) { // Good
    reps += 1;
    if (reps === 1)      iv = 1;
    else if (reps === 2) iv = 6;
    else                 iv = Math.round(iv * ef);
  } else if (rating === 4) { // Easy
    reps += 1;
    if (reps === 1)      iv = 4;
    else if (reps === 2) iv = 10;
    else                 iv = Math.round(iv * ef * 1.3);
    ef = Math.min(4.0, ef + 0.15);
  }

  const newDue = addDays(today(), iv);
  return { ...prog, easeFactor: ef, interval: iv, reps, dueDate: newDue, lastReviewed: today() };
}

export function isDue(prog: CardProgress): boolean {
  return prog.dueDate <= today();
}

function today(): string {
  return new Date().toISOString().split('T')[0];
}

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}
