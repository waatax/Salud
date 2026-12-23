import { useCallback, useEffect, useState } from 'react';
import { localDateKey } from './useActionPlan';

/** When each skill was last practised (YYYY-MM-DD). Kept in this browser only. */
const KEY = 'salud_skill_log_v1';
const EVENT = 'salud:skill-log';

export type SkillLog = Record<string, string>;

function load(): SkillLog {
  try {
    const p: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    if (!p || typeof p !== 'object' || Array.isArray(p)) return {};
    return Object.fromEntries(Object.entries(p).filter(([, v]) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)));
  } catch {
    return {};
  }
}

/** Whole days between two local dates; 0 when practised today. */
export function daysSince(date: string, today = localDateKey()): number {
  return Math.round((Date.parse(`${today}T00:00:00Z`) - Date.parse(`${date}T00:00:00Z`)) / 86_400_000);
}

export type SkillStatus = 'new' | 'fresh' | 'due';
export function skillStatus(last: string | undefined, refreshDays: number, today = localDateKey()): SkillStatus {
  if (!last) return 'new';
  return daysSince(last, today) >= refreshDays ? 'due' : 'fresh';
}

export function useSkillLog() {
  const [log, setLog] = useState<SkillLog>(load);
  useEffect(() => {
    const sync = () => setLog(load());
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const write = useCallback((next: SkillLog) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable: the tick lasts until the page closes */
    }
    setLog(next);
    window.dispatchEvent(new CustomEvent(EVENT));
  }, []);

  const markToday = useCallback((id: string) => write({ ...load(), [id]: localDateKey() }), [write]);
  const clear = useCallback((id: string) => {
    const next = load();
    delete next[id];
    write(next);
  }, [write]);
  return { log, markToday, clear };
}
