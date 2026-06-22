export type DayState = 'none' | 'office' | 'wfa' | 'time-off' | 'holiday';

export const DAY_STATES: DayState[] = ['none', 'office', 'wfa', 'time-off', 'holiday'];

export const STATE_LABEL: Record<DayState, string> = {
  none: 'Not marked',
  office: 'Office',
  wfa: 'WFA',
  'time-off': 'Time Off',
  holiday: 'Company Holiday',
};

type Props = {
  date: Date;
  state: DayState;
  isWeekend: boolean;
  isToday: boolean;
  onCycle: () => void;
};

export function DaySquare({ date, state, isWeekend, isToday, onCycle }: Props) {
  const classes = ['day-square', `state-${state}`];
  if (isWeekend) classes.push('weekend');
  if (isToday) classes.push('today');

  return (
    <button
      type="button"
      className={classes.join(' ')}
      onClick={onCycle}
      disabled={isWeekend}
      aria-label={`Day ${date.getDate()}, ${STATE_LABEL[state]}`}
      title={isWeekend ? 'Weekend' : `Click to cycle states`}
    >
      <span className="day-num">{date.getDate()}</span>
      {state !== 'none' && <span className="day-tag">{STATE_LABEL[state][0]}</span>}
    </button>
  );
}
