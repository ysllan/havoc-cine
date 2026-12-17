import { invoke } from "@tauri-apps/api/core";
import { REMOTE_PROTO, REMOTE_WS_PATH, WEB_PORT } from "@/lib/remote/protocol";
import { getThemeById } from "@/lib/theme";

export type HavocIdentity = {
  id: string;
  name: string;
  platform: string;
  version: string;
};

export type HavocInstance = {
  id: string;
  name: string;
  host: string;
  port: number;
  platform: string;
  version: string;
  commandable: boolean;
  theme: string | null;
  isSelf: boolean;
};

export type HavocTrust = "unknown" | "paired" | "pairable";

export type HavocReach = "unknown" | "checking" | "reachable" | "unreachable";

export type HavocDeviceState =
  | "self"
  | "paired"
  | "pairable"
  | "ready"
  | "checking"
  | "remote-off"
  | "unreachable";

export const isTauri = typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;

const PLATFORM_LABEL: Record<string, string> = {
  windows: "Windows",
  macos: "Mac",
  linux: "Linux",
  android: "Android TV",
  ios: "iOS",
};

export function platformLabel(platform: string): string {
  return PLATFORM_LABEL[platform] ?? (platform ? platform : "Havoc Cine");
}

export function describeInstance(instance: HavocInstance): string {
  const bits = [platformLabel(instance.platform)];
  if (instance.version) bits.push(`Havoc Cine ${instance.version}`);
  const theme = themeLabel(instance.theme ?? "");
  if (theme) bits.push(theme);
  return bits.join(" / ");
}

function titleCase(id: string): string {
  return id
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function themeLabel(id: string): string {
  const clean = id.trim();
  if (!clean) return "";
  const known = getThemeById(clean);
  if (known?.name) return known.name;
  return titleCase(clean.startsWith("user:") ? clean.slice(5) : clean);
}

export type ThemeSwatch = readonly [string, string, string];

export function themeSwatch(id: string | null | undefined): ThemeSwatch | null {
  const clean = (id ?? "").trim();
  if (!clean) return null;
  const known = getThemeById(clean);
  const raw = known?.swatch;
  if (!Array.isArray(raw) || raw.length !== 3) return null;
  if (!raw.every((entry) => typeof entry === "string" && entry.length > 0)) return null;
  return [raw[0], raw[1], raw[2]] as const;
}

export function deviceStateOf(
  instance: HavocInstance,
  trust: HavocTrust,
  reach: HavocReach,
): HavocDeviceState {
  if (instance.isSelf) return "self";
  if (!instance.commandable) return "remote-off";
  if (reach === "unreachable") return "unreachable";
  if (reach === "checking") return "checking";
  if (trust === "paired") return "paired";
  if (trust === "pairable") return "pairable";
  return "ready";
}

let identityCache: HavocIdentity | null = null;

export async function havocIdentity(): Promise<HavocIdentity | null> {
  if (!isTauri) return null;
  if (identityCache) return identityCache;
  try {
    identityCache = await invoke<HavocIdentity>("havoc_lan_identity");
    return identityCache;
  } catch {
    return null;
  }
}

export async function advertiseHavocCine(opts: {
  commandable: boolean;
  theme?: string | null;
  port?: number;
}): Promise<boolean> {
  if (!isTauri) return false;
  try {
    await invoke<string>("havoc_lan_advertise", {
      port: opts.port ?? WEB_PORT,
      commandable: opts.commandable,
      theme: opts.theme ?? null,
    });
    return true;
  } catch {
    return false;
  }
}

export async function stopAdvertisingHavocCine(): Promise<void> {
  if (!isTauri) return;
  try {
    await invoke("havoc_lan_stop_advertise");
  } catch {
    return;
  }
}

export async function discoverHavocInstances(timeoutMs?: number): Promise<HavocInstance[]> {
  if (!isTauri) return [];
  try {
    const found = await invoke<HavocInstance[]>("havoc_lan_discover", {
      timeoutMs: timeoutMs ?? null,
    });
    return Array.isArray(found) ? found : [];
  } catch {
    return [];
  }
}

const PROBE_MS = 2400;

export function probeInstance(instance: HavocInstance, timeoutMs = PROBE_MS): Promise<boolean> {
  if (!instance.commandable) return Promise.resolve(false);
  return new Promise<boolean>((resolve) => {
    let socket: WebSocket;
    try {
      socket = new WebSocket(`ws://${instance.host}:${instance.port}${REMOTE_WS_PATH}`);
    } catch {
      resolve(false);
      return;
    }
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(guard);
      try {
        socket.close();
      } catch {
        void 0;
      }
      resolve(ok);
    };
    const guard = window.setTimeout(() => finish(false), timeoutMs);
    socket.onopen = () => {
      socket.send(JSON.stringify({ t: "hello", client: "havoc-remote", proto: REMOTE_PROTO }));
    };
    socket.onmessage = (event) => {
      if (typeof event.data !== "string") return;
      try {
        const parsed = JSON.parse(event.data) as { t?: unknown };
        if (parsed && parsed.t === "hello") finish(true);
      } catch {
        void 0;
      }
    };
    socket.onerror = () => finish(false);
    socket.onclose = () => finish(false);
  });
}

export type SweepHandle = { cancel: () => void };

const SWEEP_WINDOWS = [800, 900, 1500];

function changedFrom(prev: HavocInstance | undefined, next: HavocInstance): boolean {
  if (!prev) return true;
  return (
    prev.commandable !== next.commandable ||
    prev.theme !== next.theme ||
    prev.host !== next.host ||
    prev.port !== next.port ||
    prev.name !== next.name ||
    prev.version !== next.version
  );
}

export function sweepHavocInstances(
  onPeers: (peers: HavocInstance[], settled: boolean) => void,
): SweepHandle {
  let cancelled = false;
  const seen = new Map<string, HavocInstance>();

  const run = async () => {
    if (!isTauri) {
      if (!cancelled) onPeers([], true);
      return;
    }
    for (const span of SWEEP_WINDOWS) {
      const found = await discoverHavocInstances(span);
      if (cancelled) return;
      let changed = false;
      for (const instance of found) {
        if (instance.isSelf) continue;
        if (!changedFrom(seen.get(instance.id), instance)) continue;
        seen.set(instance.id, instance);
        changed = true;
      }
      if (changed) onPeers([...seen.values()], false);
    }
    if (cancelled) return;
    onPeers([...seen.values()], true);
  };

  void run();
  return {
    cancel: () => {
      cancelled = true;
    },
  };
}
