import type { Stats } from '../lib/stats';

type Props = { stats: Stats };

export function StatsPanel({ stats }: Props) {
  return (
    <aside className="stats-panel">
      <div className={`goal-badge ${stats.passed ? 'pass' : 'fail'}`}>
        {stats.passed ? 'GOAL MET' : 'GOAL NOT MET'}
      </div>

      <div className="stat-row">
        <span className="stat-label">Weekly avg</span>
        <span className="stat-value">{stats.avg.toFixed(2)} days/week</span>
      </div>
      <div className="stat-row">
        <span className="stat-label">Goal</span>
        <span className="stat-value">≥ {stats.goal}.00 days/week</span>
      </div>
      <div className="stat-row">
        <span className="stat-label">Weeks counted</span>
        <span className="stat-value">{stats.countedWeeks} / {stats.weeks.length}</span>
      </div>
    </aside>
  );
}
