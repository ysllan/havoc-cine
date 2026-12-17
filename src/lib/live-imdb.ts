import { useEffect, useState } from "react";
import type { Meta } from "@/lib/cinemeta";
import { useTmdbImdbId } from "@/lib/providers/tmdb";
import { havocImdbTitle } from "@/lib/providers/havoc-imdb";

export type LiveImdb = { value: string | undefined; isImdb: boolean };

export function useLiveImdbRating(meta: Meta): LiveImdb {
  const resolved = useTmdbImdbId(meta.id);
  const tt = meta.id.startsWith("tt") ? meta.id : resolved;
  const [havoc, setHavocCine] = useState<string | undefined>(undefined);
  useEffect(() => {
    setHavocCine(undefined);
    if (!tt || !tt.startsWith("tt")) return;
    let cancelled = false;
    havocImdbTitle(tt)
      .then((r) => {
        if (!cancelled && r != null) setHavocCine(r.toFixed(1));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [tt]);
  if (havoc) return { value: havoc, isImdb: true };
  if (meta.imdbRating) return { value: meta.imdbRating, isImdb: meta.id.startsWith("tt") };
  return { value: undefined, isImdb: false };
}
