const ATTENDED_PREFIX = 'attendance-';
const VACATION_PREFIX = 'vacation-';

function loadSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return new Set();
    return new Set(arr.filter((x): x is string => typeof x === 'string'));
  } catch {
    return new Set();
  }
}

function saveSet(key: string, set: Set<string>): void {
  localStorage.setItem(key, JSON.stringify([...set]));
}

export const loadAttended = (monthKey: string) => loadSet(ATTENDED_PREFIX + monthKey);
export const saveAttended = (monthKey: string, set: Set<string>) =>
  saveSet(ATTENDED_PREFIX + monthKey, set);

export const loadVacation = (monthKey: string) => loadSet(VACATION_PREFIX + monthKey);
export const saveVacation = (monthKey: string, set: Set<string>) =>
  saveSet(VACATION_PREFIX + monthKey, set);
