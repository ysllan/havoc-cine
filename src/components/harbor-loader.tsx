import lottie, { type AnimationItem } from "lottie-web";
import { useCallback, useEffect, useRef, useState } from "react";
import whiteBoat from "@/assets/lottie/addons-boat-white.json";
import darkBoat from "@/assets/lottie/addons-boat-dark.json";
import { CustomArtwork } from "./custom-artwork";
import { HarborMark } from "./icons/harbor-mark";
import {
  prefetchTopAddonLogos,
  prefetchedTopAddonLogos,
} from "@/lib/providers/addon-logo-prefetch";

type Size = "xs" | "sm" | "md" | "lg" | "xl";

const SIZE_CLASS: Record<Size, string> = {
  xs: "h-7 w-7",
  sm: "h-20 w-20",
  md: "h-32 w-32",
  lg: "h-44 w-44",
  xl: "h-60 w-60",
};

const XLINK = "http://www.w3.org/1999/xlink";

function darkBackground(): boolean {
  if (typeof document === "undefined") return true;
  const probe = document.createElement("div");
  probe.style.cssText =
    "background-color:var(--color-canvas);position:absolute;opacity:0;pointer-events:none";
  document.body.appendChild(probe);
  const m = getComputedStyle(probe).backgroundColor.match(/[\d.]+/g);
  probe.remove();
  if (!m || m.length < 3) return true;
  const [r, g, b] = m.map(Number);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.5;
}

function useTopAddonLogos(enabled: boolean): string[] {
  const [logos, setLogos] = useState<string[]>(() => (enabled ? prefetchedTopAddonLogos() : []));
  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    prefetchTopAddonLogos().then((urls) => {
      if (!cancelled) setLogos(urls);
    });
    return () => {
      cancelled = true;
    };
  }, [enabled]);
  return logos;
}

export function HarborLoader({
  size = "md",
  caption,
  className = "",
  keyed = false,
  logos,
  original = false,
}: {
  size?: Size;
  caption?: string;
  className?: string;
  keyed?: boolean;
  logos?: string[];
  original?: boolean;
}) {
  return (
    <div className={`flex flex-col items-center justify-center gap-2 ${className}`}>
      {original ? (
        <Boat size={size} keyed={keyed} logos={logos} />
      ) : (
        <CustomArtwork
          role="loading"
          className={`harbor-loader-art ${SIZE_CLASS[size]}`}
          fallback={<Boat size={size} keyed={keyed} logos={logos} />}
        />
      )}
      {caption && (
        <p className="harbor-loader-cap mt-1 text-[12px] font-semibold uppercase tracking-[0.22em] text-ink-muted">
          {caption}
        </p>
      )}
    </div>
  );
}

function HavocCineSpinner({ size }: { size: Size }) {
  const markSize =
    size === "xs"
      ? "h-3.5 w-3.5"
      : size === "sm"
        ? "h-7 w-7"
        : size === "md"
          ? "h-11 w-11"
          : size === "lg"
            ? "h-14 w-14"
            : "h-16 w-16";
  return (
    <div
      className={`harbor-loader-art relative flex items-center justify-center ${SIZE_CLASS[size]}`}
      aria-hidden
    >
      <svg className="h-full w-full -rotate-90" viewBox="0 0 64 64" fill="none">
        <circle
          cx="32"
          cy="32"
          r="27"
          stroke="currentColor"
          strokeOpacity="0.1"
          strokeWidth="2.5"
          className="text-ink"
        />
        <circle
          cx="32"
          cy="32"
          r="27"
          stroke="var(--color-accent, #e11d2e)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="52 120"
          className="origin-center animate-spin"
          style={{ animationDuration: "1.1s" }}
        />
      </svg>
      <HarborMark
        className={`absolute ${markSize} text-ink drop-shadow-[0_0_12px_rgba(225,29,46,0.35)]`}
      />
    </div>
  );
}

function Boat({ size, keyed, logos }: { size: Size; keyed: boolean; logos?: string[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const cargo = keyed || logos !== undefined;
  const fetched = useTopAddonLogos(keyed && logos === undefined);
  const effective = logos ?? fetched;
  const logosRef = useRef<string[]>([]);
  logosRef.current = effective;
  const cycleRef = useRef(0);
  const [dark] = useState(darkBackground);

  const paint = useCallback(() => {
    const root = ref.current;
    if (!root) return;
    const imgs = root.querySelectorAll<SVGImageElement>("image");
    const list = logosRef.current;
    const count = imgs.length;
    imgs.forEach((img, k) => {
      img.setAttribute("preserveAspectRatio", "xMidYMid meet");
      img.setAttribute("referrerpolicy", "no-referrer");
      const flyPos = count - 1 - k;
      const url = flyPos < list.length ? list[(cycleRef.current + flyPos) % list.length] : "";
      if (url) {
        img.setAttributeNS(XLINK, "href", url);
        img.setAttribute("href", url);
        img.style.opacity = "1";
      } else {
        img.style.opacity = "0";
      }
    });
  }, []);

  useEffect(() => {
    if (!cargo || !ref.current) return;
    const anim: AnimationItem = lottie.loadAnimation({
      container: ref.current,
      renderer: "svg",
      loop: true,
      autoplay: true,
      animationData: dark ? whiteBoat : darkBoat,
    });
    const onLoaded = () => {
      cycleRef.current = 0;
      paint();
    };
    const onLoop = () => {
      cycleRef.current += 3;
      paint();
    };
    anim.addEventListener("DOMLoaded", onLoaded);
    anim.addEventListener("loopComplete", onLoop);
    return () => {
      anim.removeEventListener("DOMLoaded", onLoaded);
      anim.removeEventListener("loopComplete", onLoop);
      anim.destroy();
    };
  }, [dark, paint, cargo]);

  useEffect(() => {
    if (cargo) paint();
  }, [cargo, effective, paint]);

  if (!cargo) return <HavocCineSpinner size={size} />;

  return <div ref={ref} className={`harbor-loader-art ${SIZE_CLASS[size]}`} aria-hidden />;
}
