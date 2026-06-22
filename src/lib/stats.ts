import type { DayState } from '../components/DaySquare';
import { dayKey, getWeekKey, isWeekend } from './dates';

export type WeekStat = {
  weekKey: string;
  count: number;
  availableDays: number;
  excluded: boolean;
};
export type Stats = {
  weeks: WeekStat[];
  avg: number;
  passed: boolean;
  goal: number;
  countedWeeks: number;
};

export const GOAL = 2;
const FULL_WEEK_DAYS = 5;

export function computeStats(
  monthDays: Date[],
  days: Record<string, DayState>,
): Stats {
  type Acc = { attended: number; availableDays: number };
  const byWeek = new Map<string, Acc>();
  const seenWeeks: string[] = [];

  for (const d of monthDays) {
    const wk = getWeekKey(d);
    if (!byWeek.has(wk)) {
      byWeek.set(wk, { attended: 0, availableDays: 0 });
      seenWeeks.push(wk);
    }
    if (isWeekend(d)) continue;
    const acc = byWeek.get(wk)!;
    const state: DayState = days[dayKey(d)] ?? 'none';
    if (state === 'office') {
      acc.attended++;
      acc.availableDays++;
    } else if (state === 'none') {
      acc.availableDays++;
    }
    // wfa, time-off, holiday → excluded from both
  }

  const weeks: WeekStat[] = seenWeeks.map((w) => {
    const a = byWeek.get(w)!;
    return {
      weekKey: w,
      count: a.attended,
      availableDays: a.availableDays,
      excluded: a.availableDays === 0,
    };
  });

  const counted = weeks.filter((w) => !w.excluded);
  const totalAttended = counted.reduce((s, w) => s + w.count, 0);
  const totalAvailable = counted.reduce((s, w) => s + w.availableDays, 0);

  // Normalize to equivalent full-week rate.
  // If you attend exactly GOAL/5 fraction of available days → avg = GOAL exactly.
  const avg = totalAvailable > 0
    ? (totalAttended / totalAvailable) * FULL_WEEK_DAYS
    : 0;

  return {
    weeks,
    avg,
    passed: avg >= GOAL,
    goal: GOAL,
    countedWeeks: counted.length,
  };
}
