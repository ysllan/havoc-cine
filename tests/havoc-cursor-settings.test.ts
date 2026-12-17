import assert from "node:assert/strict";
import test from "node:test";
import "./_localstorage-stub.ts";
import { DEFAULT } from "../src/lib/settings/defaults.ts";
import { parseStoredSettings } from "../src/lib/settings/load.ts";
import {
  PROFILES_KEY,
  forkToProfile,
  loadEffective,
  persistEffective,
  readActiveSource,
  recoverSettingsFile,
} from "../src/lib/settings/profile-store.ts";

test("the Havoc Cine mouse cursor is off by default and requires a boolean opt-in", () => {
  assert.equal(parseStoredSettings(null).settings.havocCursor, false);
  assert.equal(parseStoredSettings('{"uiScale":1.2}').settings.havocCursor, false);
  for (const value of ["true", 1, null, {}, [], false]) {
    const raw = JSON.stringify({ havocCursor: value });
    assert.equal(parseStoredSettings(raw).settings.havocCursor, false, raw);
  }
  assert.equal(parseStoredSettings('{"havocCursor":true}').settings.havocCursor, true);
});

test("the manual cursor scale defaults to 100% and accepts only supported slider steps", () => {
  assert.equal(parseStoredSettings(null).settings.havocCursorScale, 1);
  assert.equal(parseStoredSettings('{"havocCursor":true}').settings.havocCursorScale, 1);
  for (const value of ["1.5", null, {}, [], true]) {
    const raw = JSON.stringify({ havocCursorScale: value });
    assert.equal(parseStoredSettings(raw).settings.havocCursorScale, 1, raw);
  }
  assert.equal(parseStoredSettings('{"havocCursorScale":1e999}').settings.havocCursorScale, 1);
  for (const [value, expected] of [
    [-10, 0.75],
    [0.74, 0.75],
    [0.79, 0.8],
    [1.19, 1.2],
    [1.23, 1.25],
    [2.2, 2],
    [1e300, 2],
  ]) {
    const raw = JSON.stringify({ havocCursorScale: value });
    assert.equal(parseStoredSettings(raw).settings.havocCursorScale, expected, raw);
  }
  for (let percent = 75; percent <= 200; percent += 5) {
    const scale = percent / 100;
    const raw = JSON.stringify({ havocCursorScale: scale });
    assert.equal(parseStoredSettings(raw).settings.havocCursorScale, scale, raw);
  }
});

test("the Havoc Cine mouse cursor survives theme changes and uses the active profile's settings", () => {
  localStorage.clear();
  try {
    persistEffective({ ...DEFAULT, havocCursor: true, havocCursorScale: 1.4 }, "default", true);
    forkToProfile("private");
    assert.equal(loadEffective("private", false).havocCursor, true);
    assert.equal(loadEffective("private", false).havocCursorScale, 1.4);

    const shared = loadEffective("default", true);
    persistEffective(
      { ...shared, theme: { ...shared.theme, preset: "midnight" } },
      "default",
      true,
    );
    const separate = loadEffective("private", false);
    persistEffective(
      { ...separate, havocCursor: false, havocCursorScale: 0.85 },
      "private",
      false,
    );

    const profiles = [{ id: "linked" }, { id: "private", settingsLinked: false }];
    for (const [activeId, enabled, scale] of [
      ["private", false, 0.85],
      ["linked", true, 1.4],
      ["private", false, 0.85],
    ] as const) {
      localStorage.setItem(PROFILES_KEY, JSON.stringify({ activeId, profiles }));
      const { profileId, linked } = readActiveSource();
      const settings = loadEffective(profileId, linked);
      assert.equal(settings.havocCursor, enabled);
      assert.equal(settings.havocCursorScale, scale);
    }
  } finally {
    localStorage.clear();
  }
});

test("the native settings backup restores the cursor preference through validation", () => {
  localStorage.clear();
  try {
    const backup = persistEffective(
      { ...DEFAULT, havocCursor: true, havocCursorScale: 1.45 },
      "default",
      true,
    );
    localStorage.clear();
    const recovered = recoverSettingsFile(backup, "default", true);
    assert.equal(recovered?.havocCursor, true);
    assert.equal(recovered?.havocCursorScale, 1.45);
    assert.equal(loadEffective("default", true).havocCursor, true);
    assert.equal(loadEffective("default", true).havocCursorScale, 1.45);
    localStorage.clear();
    assert.equal(
      recoverSettingsFile('{"havocCursor":"true"}', "default", true)?.havocCursor,
      false,
    );
  } finally {
    localStorage.clear();
  }
});
