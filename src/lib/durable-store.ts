import { invoke } from "@tauri-apps/api/core";

// localStorage keys (and their `<key>.<profile>` or `<key>:<profile>` variants) also kept in user-data.json.
export const DURABLE_PREFIXES = [
  "havoc.watchevents.v1",
  // Playback history, the watchlist (not its Stremio aggregate cache) and the manual watched-mark stores.
  "havoc.playback-history.v1",
  "havoc.watchlist.v1",
  "havoc.manualwatched.v1",
  "havoc.manualunwatched.v1",
  "havoc.manualwatched.meta.v1",
  "havoc.manualwatched.dismissed.v1",
  "havoc.manualunwatched.at.v1",
  "havoc.manualwatched.at.v1",
  "havoc.manualwatched.fromremote.v1",
  // Custom and manga lists, collections (havoc.collections.<profile> for separate profiles) and favorites.
  "havoc.customlists.v1",
  "havoc.mangalists.v1",
  "havoc.collections",
  "havoc.favorites.v1",
  "havoc.mangafav.v1",
  "havoc.charfavorites.v1",
  // Local Continue Watching, the local files removed from the library and episodes hidden from a show.
  "havoc.localcw.v1",
  "havoc.localcw.private.v1",
  "havoc.library.local.removed.v1",
  "havoc.hiddenepisodes.v1",
  // Your ratings (havoc.ratings.v1, havoc.ratings.<profile> for separate profiles) and their import receipts.
  "havoc.ratings",
  // Manga reading position per title and the chapters marked read, one key per profile.
  "havoc.mangaread.v1",
  "havoc.mangaread.chapters.v1",
  // Bookmarks and annotations made in the manga and eBook readers (not eBook line positions or resume points).
  "havoc.mangabookmarks.v1",
  "havoc.ebook.bookmarks.v1",
  "havoc.ebook.annotations.v1",
  // Saved games, keyed havoc.games.saved.v1:<profile>.
  "havoc.games.saved.v1",
  // Games library choices per profile: collections, Steam imports, pins and covers, custom games and notes.
  "havoc.games.collections.v1",
  "havoc.games.steam-imports.v1",
  "havoc.games.presentation.v1",
  "havoc.games.custom.v1",
  "havoc.games.notes.v1",
  // Installed addons (manifests slimmed), the disabled set and the display order.
  "havoc.installed-addons",
  "havoc.addons.disabled",
  "havoc.addonOrder",
  // Live TV favorites, pinned channels and per-playlist group and country choices.
  "havoc.iptv.favorites.v2",
  "havoc.iptv.pins.v1",
  "havoc.iptv.groupPrefs.v1",
  "havoc.iptv.countryPrefs.v1",
  // Sports reminders and streams attached to leagues or games.
  "havoc.sports.reminders.v1",
  "havoc.sports.sources.v1",
  // Discovery queue saves and blocks (not the snoozes).
  "havoc.feed.saved",
  "havoc.feed.blocked",
  // Layout and presets: pinned catalogs, detail sections, subtitle presets, hover styles, music EQ.
  "havoc.pinnedcatalogs.v1",
  "havoc.detailLayout",
  // Episode heatmap preferences apply to every series and must survive app restarts.
  "havoc.episodeHeatmap",
  "havoc.sub.presets.v1",
  "havoc.custom-hover.v1",
  "havoc.music.listening-profiles.v1",
  // Home-server connections (tokens stay in secrets.json), auto-download series and kids' quiz stars.
  "havoc.media-server.connections.v1",
  "havoc.auto-download.v1",
  "havoc.kids.learn.v1",
];

// Exact keys, not prefixes: the profile roster the per-profile keys belong to and the onboarding flags (not havoc.onboarding.bp).
const DURABLE_KEYS = ["havoc.profiles.v1", "havoc.onboarding"];

// Set once this WebView profile has been reconciled with user-data.json; without it the file's keys are restored.
const MARKER_KEY = "havoc.durable-store.v1";
const WRITE_DELAY_MS = 300;
// Some durable keys change on every autosave tick, so scheduled writes are spaced out; pagehide still flushes at once.
const MIN_WRITE_INTERVAL_MS = 10_000;

let available = false;
let loaded = false;
let timer: ReturnType<typeof setTimeout> | null = null;
let writeChain: Promise<void> = Promise.resolve();
let lastWriteAt = -Infinity;
let lastContent: string | null = null;

export function isDurableKey(key: string): boolean {
  return (
    DURABLE_KEYS.includes(key) ||
    DURABLE_PREFIXES.some((p) => key === p || key.startsWith(`${p}.`) || key.startsWith(`${p}:`))
  );
}

function snapshot(): Record<string, string> {
  const out: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i += 1) {
    const key = localStorage.key(i);
    if (!key || !isDurableKey(key)) continue;
    const value = localStorage.getItem(key);
    if (value != null) out[key] = value;
  }
  return out;
}

async function writeSnapshot(): Promise<void> {
  if (!available) return;
  const content = JSON.stringify(snapshot());
  if (content === lastContent) return;
  lastWriteAt = Date.now();
  try {
    await invoke("user_data_write", { content });
    lastContent = content;
  } catch (error) {
    console.error("[durable-store] user_data_write failed", error);
  }
}

/** Writes the durable keys to user-data.json now; writes run one at a time. */
export function flushDurableStore(): Promise<void> {
  if (timer != null) clearTimeout(timer);
  timer = null;
  writeChain = writeChain.then(writeSnapshot);
  return writeChain;
}

/** Schedules a write after durable keys changed in localStorage, including direct removals. */
export function syncDurableStore(): void {
  if (!available || timer != null) return;
  const delay = Math.max(WRITE_DELAY_MS, lastWriteAt + MIN_WRITE_INTERVAL_MS - Date.now());
  timer = setTimeout(() => {
    timer = null;
    void flushDurableStore();
  }, delay);
}

/** localStorage.setItem for a durable key; throws like setItem when storage refuses the value. */
export function durableSetItem(key: string, value: string): void {
  localStorage.setItem(key, value);
  syncDurableStore();
}

/** Reconciles localStorage with user-data.json once at startup, before any reader runs. */
export async function loadDurableStore(): Promise<void> {
  if (loaded) return;
  loaded = true;
  let file: Record<string, unknown> = {};
  try {
    const raw = await invoke<string | null>("user_data_read");
    available = true;
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      file = parsed as Record<string, unknown>;
    }
  } catch (error) {
    if (!available) return;
    console.warn(
      "[durable-store] user-data.json is unreadable; rewriting it from localStorage",
      error,
    );
  }
  try {
    if (localStorage.getItem(MARKER_KEY) == null) {
      for (const [key, value] of Object.entries(file)) {
        if (isDurableKey(key) && typeof value === "string" && localStorage.getItem(key) == null) {
          localStorage.setItem(key, value);
        }
      }
      localStorage.setItem(MARKER_KEY, "1");
    }
  } catch (error) {
    console.warn("[durable-store] could not restore durable keys", error);
  }
  await flushDurableStore();
  window.addEventListener("pagehide", () => void flushDurableStore());
}
