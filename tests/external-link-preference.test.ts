import assert from "node:assert/strict";
import test from "node:test";
import {
  readExternalLinkDestinationPreference,
  resolveExternalLinkActionLayout,
  writeExternalLinkDestinationPreference,
  type ExternalLinkPreferenceStorage,
} from "../src/lib/social/external-link-preference.ts";

function memoryStorage(initial: string | null = null): ExternalLinkPreferenceStorage {
  let value = initial;
  return {
    getItem: () => value,
    setItem: (_key, next) => {
      value = next;
    },
  };
}

test("defaults invalid or unavailable storage to browser", () => {
  assert.equal(readExternalLinkDestinationPreference(null), "browser");
  assert.equal(readExternalLinkDestinationPreference(memoryStorage("unknown")), "browser");
  assert.equal(
    readExternalLinkDestinationPreference({
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {},
    }),
    "browser",
  );
});

test("round-trips browser and Havoc Cine without throwing on write failure", () => {
  for (const preference of ["browser", "havoc"] as const) {
    const storage = memoryStorage();
    writeExternalLinkDestinationPreference(preference, storage);
    assert.equal(readExternalLinkDestinationPreference(storage), preference);
  }
  assert.doesNotThrow(() =>
    writeExternalLinkDestinationPreference("havoc", {
      getItem: () => null,
      setItem: () => {
        throw new Error("quota");
      },
    }),
  );
});

test("resolves one direct action and one eligible alternate", () => {
  assert.deepEqual(resolveExternalLinkActionLayout("browser", true), {
    main: "browser",
    alternate: "havoc",
  });
  assert.deepEqual(resolveExternalLinkActionLayout("havoc", true), {
    main: "havoc",
    alternate: "browser",
  });
  assert.deepEqual(resolveExternalLinkActionLayout("havoc", false), {
    main: "browser",
    alternate: null,
  });
});

test("HTTP fallback does not overwrite a stored Havoc Cine preference", () => {
  const storage = memoryStorage("havoc");
  const preference = readExternalLinkDestinationPreference(storage);
  assert.deepEqual(resolveExternalLinkActionLayout(preference, false), {
    main: "browser",
    alternate: null,
  });
  assert.equal(readExternalLinkDestinationPreference(storage), "havoc");
});

test("alternate selections become the next main action in both directions", () => {
  const storage = memoryStorage();
  assert.deepEqual(
    resolveExternalLinkActionLayout(readExternalLinkDestinationPreference(storage), true),
    {
      main: "browser",
      alternate: "havoc",
    },
  );
  writeExternalLinkDestinationPreference("havoc", storage);
  assert.deepEqual(
    resolveExternalLinkActionLayout(readExternalLinkDestinationPreference(storage), true),
    {
      main: "havoc",
      alternate: "browser",
    },
  );
  writeExternalLinkDestinationPreference("browser", storage);
  assert.deepEqual(
    resolveExternalLinkActionLayout(readExternalLinkDestinationPreference(storage), true),
    {
      main: "browser",
      alternate: "havoc",
    },
  );
});
