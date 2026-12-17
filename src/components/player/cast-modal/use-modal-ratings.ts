import { useEffect, useState } from "react";
import { useSettings } from "@/lib/settings";
import { omdbScores, type OmdbScores } from "@/lib/providers/omdb";
import { useMdblistScores } from "@/lib/providers/mdblist";
import { havocImdbTitle } from "@/lib/providers/havoc-imdb";

export function useModalRatings(imdbId: string | null, mediaType: "movie" | "show") {
  const { settings } = useSettings();
  const [scores, setScores] = useState<OmdbScores | null>(null);
  const [havocImdb, setHavocImdb] = useState<string | null>(null);
  const mdblist = useMdblistScores(settings.mdblistKey, imdbId, mediaType);

  useEffect(() => {
    if (!imdbId || !settings.omdbKey) {
      setScores(null);
      return;
    }
    let cancelled = false;
    setScores(null);
    omdbScores(settings.omdbKey, imdbId)
      .then((s) => {
        if (!cancelled) setScores(s);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [imdbId, settings.omdbKey]);

  useEffect(() => {
    if (!imdbId?.startsWith("tt")) {
      setHavocImdb(null);
      return;
    }
    let cancelled = false;
    setHavocImdb(null);
    havocImdbTitle(imdbId)
      .then((r) => {
        if (!cancelled && r != null) setHavocImdb(r.toFixed(1));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [imdbId]);

  return { scores, mdblist, havocImdb };
}
