const WINDOW_MS = 10 * 60 * 1000;
const MAX_IN_WINDOW = 5;
const MAX_KEYS = 5000;

const recent = new Map<string, number[]>();

/**
 * Records an attempt and says whether the caller has made too many in the last ten minutes.
 * Counts live in this server instance's memory, so this slows abuse but is not an exact limit.
 */
export function isRateLimited(key: string, now = Date.now()): boolean {
  if (recent.size >= MAX_KEYS) {
    for (const [k, times] of recent) {
      if (now - times[times.length - 1] >= WINDOW_MS) recent.delete(k);
    }
    // Still full of active callers: drop the oldest entry so that memory stays bounded.
    if (recent.size >= MAX_KEYS) recent.delete(recent.keys().next().value!);
  }
  const times = (recent.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= MAX_IN_WINDOW) {
    recent.set(key, times);
    return true;
  }
  recent.set(key, [...times, now]);
  return false;
}
