export const REVS_KEY = "havoc.sync.revs";
export const ACCOUNT_KEY = "havoc.sync.account";
export const QUEUE_KEY = "havoc.sync.queue";
export const IDMAP_KEY = "havoc.sync.idmap";
export const SENT_KEY = "havoc.sync.sent";
export const LAST_PULL_KEY = "havoc.sync.lastPullAt";
export const PARKED_PREFIX = "havoc.sync.parked.";

export const SYNC_KEY_PREFIX = "havoc.sync.";

export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as unknown;
    return parsed == null ? fallback : (parsed as T);
  } catch {
    return fallback;
  }
}

export function removeKey(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

export function syncKeys(): string[] {
  const out: string[] = [];
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const k = localStorage.key(i);
      if (k && k.startsWith(SYNC_KEY_PREFIX)) out.push(k);
    }
  } catch {
    return out;
  }
  return out;
}
