import { dayKey, getWeekKey, isWeekend } from './dates';

export type WeekStat = {
  weekKey: string;
  count: number;
  vacation: number;
  excluded: boolean;
};
export type Stats = {
  weeks: WeekStat[];
  avg: number;
  passed: boolean;
  goal: number;
  vacationDays: number;
  countedWeeks: number;
};

export const GOAL = 2;

export function computeStats(
  monthDays: Date[],
  attended: Set<string>,
  vacation: Set<string>,
): Stats {
  type Acc = { attended: number; vacationWD: number; weekdayCount: number };
  const byWeek = new Map<string, Acc>();
  const seenWeeks: string[] = [];

  for (const d of monthDays) {
    const wk = getWeekKey(d);
    if (!byWeek.has(wk)) {
      byWeek.set(wk, { attended: 0, vacationWD: 0, weekdayCount: 0 });
      seenWeeks.push(wk);
    }
    if (isWeekend(d)) continue;
    const acc = byWeek.get(wk)!;
    acc.weekdayCount++;
    const k = dayKey(d);
    if (vacation.has(k)) acc.vacationWD++;
    else if (attended.has(k)) acc.attended++;
  }

  const weeks: WeekStat[] = seenWeeks.map((w) => {
    const a = byWeek.get(w)!;
    const excluded = a.weekdayCount > 0 && a.vacationWD === a.weekdayCount;
    return { weekKey: w, count: a.attended, vacation: a.vacationWD, excluded };
  });

  const counted = weeks.filter((w) => !w.excluded);
  const total = counted.reduce((s, w) => s + w.count, 0);
  const avg = counted.length ? total / counted.length : 0;

  let vacationDays = 0;
  for (const d of monthDays) {
    if (!isWeekend(d) && vacation.has(dayKey(d))) vacationDays++;
  }

  return {
    weeks,
    avg,
    passed: counted.length > 0 && avg >= GOAL,
    goal: GOAL,
    vacationDays,
    countedWeeks: counted.length,
  };
}
