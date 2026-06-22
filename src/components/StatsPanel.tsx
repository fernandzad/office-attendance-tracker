import type { Stats } from '../lib/stats';

type Props = { stats: Stats };

export function StatsPanel({ stats }: Props) {
  return (
    <aside className="stats-panel">
      <div className={`goal-badge ${stats.passed ? 'pass' : 'fail'}`}>
        {stats.passed ? 'GOAL MET' : 'GOAL NOT MET'}
      </div>

      <div className="stat-row">
        <span className="stat-label">Monthly avg</span>
        <span className="stat-value">{stats.avg.toFixed(2)} days/week</span>
      </div>
      <div className="stat-row">
        <span className="stat-label">Goal</span>
        <span className="stat-value">≥ {stats.goal} days/week</span>
      </div>
      <div className="stat-row">
        <span className="stat-label">Vacation days</span>
        <span className="stat-value">{stats.vacationDays}</span>
      </div>
      <div className="stat-row">
        <span className="stat-label">Weeks counted</span>
        <span className="stat-value">{stats.countedWeeks} / {stats.weeks.length}</span>
      </div>

      {/* <h3>Per week</h3>
      <ul className="week-list">
        {stats.weeks.map((w) => (
          <li key={w.weekKey} className={w.count >= stats.goal ? 'ok' : 'low'}>
            <span>{w.weekKey}</span>
            <span>{w.count} day{w.count === 1 ? '' : 's'}</span>
          </li>
        ))}
      </ul> */}
    </aside>
  );
}
