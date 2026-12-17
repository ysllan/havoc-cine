function resolveBase(raw: string | undefined, fallback: string): string {
  const value = typeof raw === "string" && raw.trim() ? raw.trim() : fallback;
  return value.replace(/\/+$/, "");
}

export const HAVOC_API_BASE = resolveBase(
  (import.meta.env.VITE_HAVOC_API_BASE ?? import.meta.env.VITE_HARBOR_API_BASE),
  "https://harborcommunity.site",
);

export const HAVOC_TRAKT_BASE = resolveBase(
  (import.meta.env.VITE_HAVOC_TRAKT_BASE ?? import.meta.env.VITE_HARBOR_TRAKT_BASE),
  HAVOC_API_BASE,
);

export const HAVOC_MAL_BASE = resolveBase((import.meta.env.VITE_HAVOC_MAL_BASE ?? import.meta.env.VITE_HARBOR_MAL_BASE), HAVOC_API_BASE);

export const HAVOC_TVDB_BASE = resolveBase((import.meta.env.VITE_HAVOC_TVDB_BASE ?? import.meta.env.VITE_HARBOR_TVDB_BASE), HAVOC_API_BASE);

export const HAVOC_BUGS_BASE = resolveBase(
  (import.meta.env.VITE_HAVOC_BUGS_BASE ?? import.meta.env.VITE_HARBOR_BUGS_BASE),
  "https://bugs.harborcommunity.site",
);

export const HAVOC_SYNC_BASE = resolveBase(
  (import.meta.env.VITE_HAVOC_SYNC_BASE ?? import.meta.env.VITE_HARBOR_SYNC_BASE),
  "https://sync.harborcommunity.site",
);

export const HAVOC_RELAY_BASE = resolveBase(
  (import.meta.env.VITE_HAVOC_RELAY_BASE ?? import.meta.env.VITE_HARBOR_RELAY_BASE),
  HAVOC_API_BASE,
);

export const HAVOC_DISCORD_INVITE = resolveBase(
  (import.meta.env.VITE_HAVOC_DISCORD_INVITE ?? import.meta.env.VITE_HARBOR_DISCORD_INVITE),
  "https://havoc.gg/discord",
);
