import { useEffect, useMemo, useState } from 'react';
import { MonthGrid } from './components/MonthGrid';
import { StatsPanel } from './components/StatsPanel';
import { dayKey, getMonthDays, monthKey } from './lib/dates';
import {
  loadAttended,
  loadVacation,
  saveAttended,
  saveVacation,
} from './lib/storage';
import { computeStats } from './lib/stats';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function App() {
  const today = useMemo(() => new Date(), []);
  const year = today.getFullYear();
  const month = today.getMonth();
  const mKey = monthKey(today);

  const [attended, setAttended] = useState<Set<string>>(() => loadAttended(mKey));
  const [vacation, setVacation] = useState<Set<string>>(() => loadVacation(mKey));

  useEffect(() => {
    saveAttended(mKey, attended);
  }, [mKey, attended]);

  useEffect(() => {
    saveVacation(mKey, vacation);
  }, [mKey, vacation]);

  const monthDays = useMemo(() => getMonthDays(year, month), [year, month]);
  const stats = useMemo(
    () => computeStats(monthDays, attended, vacation),
    [monthDays, attended, vacation],
  );

  // Cycle: none -> attended -> vacation -> none
  const cycle = (date: Date) => {
    const k = dayKey(date);
    const isAttended = attended.has(k);
    const isVacation = vacation.has(k);

    if (!isAttended && !isVacation) {
      setAttended((prev) => new Set(prev).add(k));
    } else if (isAttended) {
      setAttended((prev) => {
        const n = new Set(prev);
        n.delete(k);
        return n;
      });
      setVacation((prev) => new Set(prev).add(k));
    } else {
      setVacation((prev) => {
        const n = new Set(prev);
        n.delete(k);
        return n;
      });
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Office Attendance Tracker</h1>
        <p className="subtitle">
          {MONTH_NAMES[month]} {year}
        </p>
      </header>

      <div className="legend">
        <span className="legend-item">
          <span className="swatch attended" /> Attended
        </span>
        <span className="legend-item">
          <span className="swatch vacation" /> Vacation
        </span>
        <span className="legend-item">
          <span className="swatch none" /> Not marked
        </span>
        <span className="legend-hint">Click a day to cycle through states</span>
      </div>

      <main className="app-main">
        <MonthGrid
          monthDays={monthDays}
          attended={attended}
          vacation={vacation}
          today={today}
          onCycle={cycle}
        />
        <StatsPanel stats={stats} />
      </main>

      <footer className="app-footer">
        Vacation days are excluded from the average. Weeks where every working day is
        marked as vacation are dropped entirely from the monthly calculation.
      </footer>
    </div>
  );
}
