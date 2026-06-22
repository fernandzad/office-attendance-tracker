import type { DayState } from '../components/DaySquare';

const PREFIX = 'days-';

export function loadDays(monthKey: string): Record<string, DayState> {
  try {
    const raw = localStorage.getItem(PREFIX + monthKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return {};
    return parsed as Record<string, DayState>;
  } catch {
    return {};
  }
}

export function saveDays(monthKey: string, days: Record<string, DayState>): void {
  localStorage.setItem(PREFIX + monthKey, JSON.stringify(days));
}
