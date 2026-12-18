import { useEffect, useMemo, useRef, useState } from "react";
import { HavocMark, HavocWordmark } from "@/components/icons/havoc-mark";
import { CustomArtwork } from "@/components/custom-artwork";
import { Poster } from "@/components/poster";
import { topMovies, topSeries, type Meta } from "@/lib/cinemeta";
import { useT } from "@/lib/i18n";

const SPLASH_DURATION_MS = 2600;

export function SplashStep({ onAdvance }: { onAdvance: () => void }) {
  const t = useT();
  const [posters, setPosters] = useState<string[]>([]);
  const [out, setOut] = useState(false);
  const advanced = useRef(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all([topMovies(), topSeries()])
      .then(([m, s]) => {
        if (cancelled) return;
        const all: Meta[] = [...m, ...s];
        const urls = all.map((x) => x.poster).filter((p): p is string => !!p);
        for (let i = urls.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [urls[i], urls[j]] = [urls[j], urls[i]];
        }
        setPosters(urls.slice(0, 60));
      })
      .catch(() => {});

    const fadeAt = window.setTimeout(() => setOut(true), SPLASH_DURATION_MS - 380);
    const advanceAt = window.setTimeout(() => {
      if (advanced.current) return;
      advanced.current = true;
      onAdvance();
    }, SPLASH_DURATION_MS);

    return () => {
      cancelled = true;
      clearTimeout(fadeAt);
      clearTimeout(advanceAt);
    };
  }, [onAdvance]);

  return (
    <div
      className={`relative h-[528px] w-full overflow-hidden bg-canvas ${out ? "animate-splash-out" : ""}`}
    >
      <div className="absolute inset-0 flex gap-2 px-2">
        {[0, 1, 2, 3, 4].map((col) => (
          <PosterColumn key={col} idx={col} posters={posters} />
        ))}
      </div>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(124,58,237,0.22) 0%, rgba(7,7,9,0.88) 54%, rgba(7,7,9,0.98) 100%)",
        }}
      />
      <div className="relative flex h-full flex-col items-center justify-center gap-4 text-center">
        <CustomArtwork
          role="launch"
          className="h-44 w-64"
          fallback={
            <h1 className="animate-splash-title flex items-center gap-4 font-display leading-none text-ink">
              <HavocMark className="h-16 w-16 shrink-0 drop-shadow-[0_0_28px_rgba(255, 45, 63,0.35)] sm:h-20 sm:w-20" />
              <HavocWordmark size="xl" />
            </h1>
          }
        />
        <p
          className="animate-splash-title text-[12px] font-semibold uppercase tracking-[0.42em] text-ink-muted"
          style={{ animationDelay: "260ms" }}
        >
          {t("Your movie night starts now")}
        </p>
      </div>
    </div>
  );
}

const COLUMN_SPEEDS = [22, 32, 26, 38, 30];
const COLUMN_DELAYS = [-5, -14, -3, -19, -9];
const COLUMN_DIRS = ["up", "down", "up", "down", "up"] as const;

function PosterColumn({ idx, posters }: { idx: number; posters: string[] }) {
  const slice = useMemo(() => {
    const out: (string | null)[] = [];
    for (let i = 0; i < 8; i++) {
      const k = (idx * 8 + i) % Math.max(posters.length, 1);
      out.push(posters[k] ?? null);
    }
    return out;
  }, [idx, posters]);

  return (
    <div className="flex-1 overflow-hidden opacity-55">
      <div
        className="flex flex-col gap-3 will-change-transform"
        style={{
          animation: `splash-scroll-${COLUMN_DIRS[idx]} ${COLUMN_SPEEDS[idx]}s linear infinite`,
          animationDelay: `${COLUMN_DELAYS[idx]}s`,
        }}
      >
        {[...slice, ...slice].map((url, i) => (
          <Poster key={i} src={url ?? undefined} seed={`splash-${idx}-${i}`} className="w-full" />
        ))}
      </div>
    </div>
  );
}
