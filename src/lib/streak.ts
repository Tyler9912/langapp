/**
 * Streak and activity tracking — stored in localStorage.
 *
 * Streak logic:
 * - A "study day" = any day where at least 1 card is rated.
 * - Streak increments when you study on consecutive calendar days.
 * - Missing a day resets streak to 0 (but history is preserved).
 * - All dates are YYYY-MM-DD strings in local time.
 */

export interface StreakData {
  currentStreak: number;      // consecutive days studied
  longestStreak: number;      // all-time best
  lastStudyDate: string | null; // YYYY-MM-DD
  totalDaysStudied: number;
  activityByDate: Record<string, number>; // date → cards reviewed that day
}

const STREAK_KEY = 'linguarep_streak';

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function loadStreak(): StreakData {
  if (typeof window === 'undefined') return defaultStreak();
  try {
    return JSON.parse(localStorage.getItem(STREAK_KEY) || 'null') ?? defaultStreak();
  } catch { return defaultStreak(); }
}

function defaultStreak(): StreakData {
  return {
    currentStreak:   0,
    longestStreak:   0,
    lastStudyDate:   null,
    totalDaysStudied: 0,
    activityByDate:  {},
  };
}

/**
 * Call this every time a card is rated.
 * Updates streak and daily activity count, saves to localStorage.
 */
export function recordStudyActivity(): StreakData {
  const data   = loadStreak();
  const t      = today();

  // Increment today's card count
  data.activityByDate[t] = (data.activityByDate[t] ?? 0) + 1;

  // Only update streak logic once per day (first card of the day)
  if (data.lastStudyDate !== t) {
    if (data.lastStudyDate === yesterday()) {
      // Studied yesterday → extend streak
      data.currentStreak += 1;
    } else {
      // Gap of 1+ days → reset streak
      data.currentStreak = 1;
    }

    data.longestStreak    = Math.max(data.longestStreak, data.currentStreak);
    data.totalDaysStudied += 1;
    data.lastStudyDate    = t;
  }

  localStorage.setItem(STREAK_KEY, JSON.stringify(data));
  return data;
}
