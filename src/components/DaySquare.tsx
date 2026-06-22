export type DayState = 'none' | 'attended' | 'vacation';

type Props = {
  date: Date;
  state: DayState;
  isWeekend: boolean;
  isToday: boolean;
  onCycle: () => void;
};

export function DaySquare({ date, state, isWeekend, isToday, onCycle }: Props) {
  const classes = ['day-square'];
  if (isWeekend) classes.push('weekend');
  if (state === 'attended') classes.push('attended');
  if (state === 'vacation') classes.push('vacation');
  if (isToday) classes.push('today');

  const stateLabel =
    state === 'attended' ? ', attended' : state === 'vacation' ? ', vacation' : '';

  return (
    <button
      type="button"
      className={classes.join(' ')}
      onClick={onCycle}
      disabled={isWeekend}
      aria-pressed={state === 'attended'}
      aria-label={`Day ${date.getDate()}${stateLabel}`}
      title={
        isWeekend
          ? 'Weekend'
          : 'Click to cycle: empty → attended → vacation → empty'
      }
    >
      <span className="day-num">{date.getDate()}</span>
      {state === 'vacation' && <span className="day-tag">V</span>}
    </button>
  );
}
