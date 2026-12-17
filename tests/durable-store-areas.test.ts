// @ts-expect-error Node test types are intentionally outside the browser-only tsconfig.
import assert from "node:assert/strict";
// @ts-expect-error Node test types are intentionally outside the browser-only tsconfig.
import test from "node:test";
import "./_localstorage-stub.ts";

// A Rust user-data.json behind a fake Tauri bridge.
let userDataFile: string | null = null;
(globalThis as { __TAURI_INTERNALS__?: unknown }).__TAURI_INTERNALS__ = {
  invoke: async (cmd: string, args: { content?: string }) => {
    if (cmd === "user_data_read") return userDataFile;
    if (cmd === "user_data_write") {
      userDataFile = args.content ?? null;
      return null;
    }
    throw new Error(`unexpected command ${cmd}`);
  },
  transformCallback: () => 0,
};

const store = await import("../src/lib/durable-store.ts");
const recovery = await import("../src/lib/storage-recovery.ts");
await store.loadDurableStore();
const fileKeys = () => JSON.parse(userDataFile ?? "{}") as Record<string, string>;

// Every stored key of one area, as an existing user has them in localStorage before the update.
const AREAS: Record<string, string[]> = {
  history: [
    "havoc.playback-history.v1.p1",
    "havoc.watchlist.v1.p1",
    "havoc.watchlist.v1",
    "havoc.manualwatched.v1.p1",
    "havoc.manualunwatched.v1.p1",
    "havoc.manualwatched.meta.v1.p1",
    "havoc.manualwatched.dismissed.v1.p1",
    "havoc.manualunwatched.at.v1.p1",
    "havoc.manualwatched.at.v1.p1",
    "havoc.manualwatched.fromremote.v1.p1",
    "havoc.manualwatched.v1.nuvio.2",
  ],
  lists: [
    "havoc.customlists.v1",
    "havoc.customlists.v1.p2",
    "havoc.mangalists.v1",
    "havoc.collections.v1",
    "havoc.collections.p2",
    "havoc.favorites.v1.p1",
    "havoc.mangafav.v1.p1",
    "havoc.charfavorites.v1.p1",
    "havoc.localcw.v1.p1",
    "havoc.localcw.private.v1.p1",
    "havoc.library.local.removed.v1",
    "havoc.hiddenepisodes.v1",
  ],
  ratings: ["havoc.ratings.v1", "havoc.ratings.p2", "havoc.ratings.imports.v1"],
  manga: ["havoc.mangaread.v1.p1", "havoc.mangaread.chapters.v1.p1"],
  bookmarks: [
    "havoc.mangabookmarks.v1.p1",
    "havoc.ebook.bookmarks.v1.p1.book-1",
    "havoc.ebook.annotations.v1.p1.book-1",
  ],
  games: ["havoc.games.saved.v1:p1"],
  preferences: [
    "havoc.games.collections.v1:p1",
    "havoc.games.steam-imports.v1:p1",
    "havoc.games.presentation.v1:p1",
    "havoc.games.custom.v1:p1",
    "havoc.games.notes.v1:p1:game-1",
    "havoc.installed-addons.p1",
    "havoc.addons.disabled.p1",
    "havoc.addonOrder",
    "havoc.iptv.favorites.v2",
    "havoc.iptv.pins.v1",
    "havoc.iptv.groupPrefs.v1",
    "havoc.iptv.countryPrefs.v1",
    "havoc.sports.reminders.v1",
    "havoc.sports.sources.v1",
    "havoc.feed.saved",
    "havoc.feed.blocked",
    "havoc.pinnedcatalogs.v1",
    "havoc.detailLayout",
    "havoc.sub.presets.v1",
    "havoc.custom-hover.v1",
    "havoc.music.listening-profiles.v1",
    "havoc.media-server.connections.v1",
    "havoc.auto-download.v1",
    "havoc.kids.learn.v1",
  ],
};
// Caches and per-device state next to them that must stay out of the file.
const LOCAL_ONLY = [
  "havoc.watchlist.aggregate.v1.p1",
  "havoc.playback-online-source.v1.p1",
  "havoc.mangalists.migrated.v1",
  "havoc.ratingposters.v1",
  "havoc.manga.match.mal.v2.p1",
  "havoc.ebook.progress.v1.p1.book-1.ch-1",
  "havoc.ebook.resume.v1.p1.book-1",
  "havoc.feed.skipped",
  "havoc.addonOrderBackups",
  "havoc.addons.seeded.v1",
  "havoc.media-server.token.v1",
  "havoc.omdb.v1",
];

for (const [area, keys] of Object.entries(AREAS)) {
  test(`${area}: an existing user's data reaches user-data.json unchanged and comes back after a WebView wipe`, async () => {
    localStorage.clear();
    userDataFile = null;
    const values = Object.fromEntries(keys.map((key, i) => [key, JSON.stringify({ key, i })]));
    for (const [key, value] of Object.entries(values)) localStorage.setItem(key, value);
    for (const key of LOCAL_ONLY) localStorage.setItem(key, "cache");
    const first = await import(`../src/lib/durable-store.ts?first=${area}`);
    await first.loadDurableStore();
    assert.deepEqual(fileKeys(), values);
    localStorage.clear();
    const after = await import(`../src/lib/durable-store.ts?after=${area}`);
    await after.loadDurableStore();
    for (const [key, value] of Object.entries(values))
      assert.equal(localStorage.getItem(key), value, key);
    for (const key of LOCAL_ONLY) assert.equal(localStorage.getItem(key), null, key);
  });

  test(`${area}: quota recovery never prunes its keys`, () => {
    for (const key of keys) assert.equal(store.isDurableKey(key), true, key);
    localStorage.clear();
    for (const key of keys) localStorage.setItem(key, "[]");
    recovery.freeStorageSpace();
    for (const key of keys) assert.equal(localStorage.getItem(key), "[]", key);
  });
}

test("history: dismissing a watched mark reaches user-data.json", async () => {
  localStorage.clear();
  localStorage.setItem(
    "havoc.profiles.v1",
    JSON.stringify({ activeId: "p1", profiles: [{ id: "p1", isPrimary: true }] }),
  );
  await store.flushDurableStore();
  const watched = await import("../src/lib/manual-watched.ts");
  watched.dismissManualWatched("tt0903747");
  await store.flushDurableStore();
  assert.match(fileKeys()["havoc.manualwatched.dismissed.v1.p1"] ?? "", /tt0903747/);
});

test("lists: removing a local file from the library reaches user-data.json", async () => {
  localStorage.clear();
  await store.flushDurableStore();
  const removals = await import("../src/lib/local-library/removals.ts");
  removals.rememberLocalRemovals(["D:/Movies/Heat (1995).mkv"]);
  await store.flushDurableStore();
  assert.match(fileKeys()["havoc.library.local.removed.v1"] ?? "", /heat \(1995\)\.mkv/);
  removals.clearLocalRemovals();
  await store.flushDurableStore();
  assert.equal(fileKeys()["havoc.library.local.removed.v1"], undefined);
});
