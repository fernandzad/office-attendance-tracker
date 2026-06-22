import { useEffect, useMemo, useState } from 'react';
import { MonthGrid } from './components/MonthGrid';
import { StatsPanel } from './components/StatsPanel';
import { DAY_STATES, STATE_LABEL, type DayState } from './components/DaySquare';
import { dayKey, getMonthDays, monthKey } from './lib/dates';
import { loadDays, saveDays } from './lib/storage';
import { computeStats } from './lib/stats';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const LEGEND_STATES: DayState[] = ['office', 'wfa', 'time-off', 'holiday'];

export default function App() {
  const today = useMemo(() => new Date(), []);
  const year = today.getFullYear();
  const month = today.getMonth();
  const mKey = monthKey(today);

  const [days, setDays] = useState<Record<string, DayState>>(() => loadDays(mKey));

  useEffect(() => {
    saveDays(mKey, days);
  }, [mKey, days]);

  const monthDays = useMemo(() => getMonthDays(year, month), [year, month]);
  const stats = useMemo(() => computeStats(monthDays, days), [monthDays, days]);

  const cycle = (date: Date) => {
    const k = dayKey(date);
    const current: DayState = days[k] ?? 'none';
    const nextIndex = (DAY_STATES.indexOf(current) + 1) % DAY_STATES.length;
    const next = DAY_STATES[nextIndex];
    setDays((prev) => {
      const updated = { ...prev };
      if (next === 'none') delete updated[k];
      else updated[k] = next;
      return updated;
    });
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Office Attendance Tracker</h1>
        <p className="subtitle">{MONTH_NAMES[month]} {year}</p>
      </header>

      <div className="legend">
        {LEGEND_STATES.map((s) => (
          <span key={s} className="legend-item">
            <span className={`swatch state-${s}`} />
            {STATE_LABEL[s]}
          </span>
        ))}
        <span className="legend-hint">Click a day to cycle through states</span>
      </div>

      <main className="app-main">
        <MonthGrid
          monthDays={monthDays}
          days={days}
          today={today}
          onCycle={cycle}
        />
        <StatsPanel stats={stats} />
      </main>

      <footer className="app-footer">
        Office days count toward goal. WFA, Time Off, and Company Holidays are excluded.
        Weeks where all working days are excluded are dropped from the average.
      </footer>
    </div>
  );
}
