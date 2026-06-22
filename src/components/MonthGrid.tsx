import { DaySquare, type DayState } from './DaySquare';
import { dayKey, isSameDay, isWeekend, mondayIndex } from '../lib/dates';

type Props = {
  monthDays: Date[];
  attended: Set<string>;
  vacation: Set<string>;
  today: Date;
  onCycle: (date: Date) => void;
};

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function MonthGrid({ monthDays, attended, vacation, today, onCycle }: Props) {
  if (monthDays.length === 0) return null;
  const leadingBlanks = mondayIndex(monthDays[0]);

  return (
    <div className="month-grid">
      {WEEKDAYS.map((w) => (
        <div key={w} className="weekday-header">
          {w}
        </div>
      ))}
      {Array.from({ length: leadingBlanks }).map((_, i) => (
        <div key={`blank-${i}`} className="day-square blank" />
      ))}
      {monthDays.map((d) => {
        const k = dayKey(d);
        const state: DayState = vacation.has(k)
          ? 'vacation'
          : attended.has(k)
          ? 'attended'
          : 'none';
        return (
          <DaySquare
            key={k}
            date={d}
            state={state}
            isWeekend={isWeekend(d)}
            isToday={isSameDay(d, today)}
            onCycle={() => onCycle(d)}
          />
        );
      })}
    </div>
  );
}
