import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  havocImdbEpisodes,
  havocImdbEpisodesCached,
  subscribeHavocImdbEpisodes,
} from "@/lib/providers/havoc-imdb";
import { omdbSeasonRatings } from "@/lib/providers/omdb";
import { createOmdbSeasonQueue } from "@/lib/omdb-season-queue";
import { searchCinemeta } from "@/lib/search";

const NO_RATINGS = new Map<string, number>();

export function useHavocEpisodeRatings(imdbId: string | null): ReadonlyMap<string, number> {
  const id = imdbId && /^tt\d+$/.test(imdbId) ? imdbId : null;
  const subscribe = useCallback(
    (listener: () => void) => (id ? subscribeHavocImdbEpisodes(id, listener) : () => {}),
    [id],
  );
  const snapshot = useCallback(
    () => (id ? havocImdbEpisodesCached(id) : undefined) ?? NO_RATINGS,
    [id],
  );
  const ratings = useSyncExternalStore(subscribe, snapshot, () => NO_RATINGS);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    let retry: ReturnType<typeof setTimeout> | undefined;
    void havocImdbEpisodes(id)
      .then((map) => {
        if (cancelled || map.size > 0) return;
        // Retry once after the negative cache expires; unmounting or changing
        // titles cancels the retry rather than polling in the background.
        retry = setTimeout(() => {
          if (!cancelled) void havocImdbEpisodes(id).catch(() => {});
        }, 60_000);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      clearTimeout(retry);
    };
  }, [id]);

  return ratings;
}

/**
 * A later anime entry can share its franchise's IMDb id while the entry itself
 * has a separate IMDb series. The shared id has no ratings for the entry's
 * season, so resolve the entry by its own title and read that series' season 1.
 */
export function useEntryEpisodeRatings(
  imdbId: string | null,
  entrySeason: number | null,
  title: string | null,
  year: number | null,
): { ratings: ReadonlyMap<string, number>; season: number | null } {
  const [entryId, setEntryId] = useState<string | null>(null);
  const baseRatings = useHavocEpisodeRatings(imdbId);

  useEffect(() => {
    setEntryId(null);
    if (!imdbId || entrySeason == null || entrySeason <= 1 || !title) return;
    let cancelled = false;
    void havocImdbEpisodes(imdbId)
      .then(async (map) => {
        if (cancelled) return;
        if ([...map.keys()].some((key) => key.startsWith(`${entrySeason}:`))) return;
        const { series } = await searchCinemeta(title).catch(() => ({ series: [] }));
        if (cancelled) return;
        const match = series.find(
          (meta) =>
            meta.id?.startsWith("tt") &&
            meta.id !== imdbId &&
            (year == null || (meta.releaseInfo ?? "").includes(String(year))),
        );
        if (match) setEntryId(match.id);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [imdbId, entrySeason, title, year]);

  const entryRatings = useHavocEpisodeRatings(entryId);
  return entryId ? { ratings: entryRatings, season: 1 } : { ratings: baseRatings, season: null };
}

export function useEpisodeImdbRatings(
  imdbId: string | null,
  seasons: number | readonly number[],
  omdbKey: string,
) {
  const requestedSeasons = [...new Set(typeof seasons === "number" ? [seasons] : seasons)];
  const seasonsKey = JSON.stringify(requestedSeasons);
  // Keep already loaded seasons visible as a user scrolls through an all-episode order.
  const key = JSON.stringify([imdbId, omdbKey]);
  const [result, setResult] = useState({
    key: "",
    havoc: new Map<string, number>(),
    omdb: new Map<string, number>(),
  });
  const queueRef = useRef<{
    key: string;
    enqueue: (seasons: readonly number[]) => void;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    // The two sources answer in whatever order the network gives them, so keep them apart and rank
    // them when read, Havoc Cine first, matching src/lib/imdb-rating.ts. Merging in arrival order would
    // make the badge depend on which request happened to finish last.
    const publish = (source: "havoc" | "omdb", ratings: Map<string, number>) => {
      const valid = new Map<string, number>();
      for (const [coordinate, rating] of ratings) {
        if (Number.isFinite(rating) && rating > 0 && rating <= 10) valid.set(coordinate, rating);
      }
      if (cancelled || valid.size === 0) return;
      setResult((previous) => {
        const held = previous.key === key ? previous : null;
        return {
          key,
          havoc: source === "havoc" ? valid : (held?.havoc ?? new Map<string, number>()),
          omdb:
            source === "omdb"
              ? new Map([...(held?.omdb ?? new Map<string, number>()), ...valid])
              : (held?.omdb ?? new Map<string, number>()),
        };
      });
    };
    if (imdbId?.match(/^tt\d+$/)) {
      // Independent requests: a retired Havoc Cine server must not hold up OMDb.
      void havocImdbEpisodes(imdbId)
        .then((ratings) => publish("havoc", ratings))
        .catch(() => {});
      if (omdbKey) {
        const queue = createOmdbSeasonQueue(
          (season: number) => omdbSeasonRatings(omdbKey, imdbId, season),
          (season, ratings) =>
            publish(
              "omdb",
              new Map([...ratings].map(([ep, rating]) => [`${season}:${ep}`, rating])),
            ),
        );
        queueRef.current = { key, enqueue: queue.enqueue };
        return () => {
          cancelled = true;
          queue.dispose();
          if (queueRef.current?.key === key) queueRef.current = null;
        };
      }
    }
    return () => {
      cancelled = true;
      queueRef.current = null;
    };
  }, [key, imdbId, omdbKey]);

  useEffect(() => {
    // Do not restart existing requests when scrolling exposes another season.
    // The queue retains attempted seasons until this title/API-key scope ends.
    if (queueRef.current?.key === key) queueRef.current.enqueue(requestedSeasons);
  }, [key, seasonsKey]);
  return useMemo(() => {
    if (result.key !== key) return new Map<string, number>();
    return new Map([...result.omdb, ...result.havoc]);
  }, [result, key]);
}
