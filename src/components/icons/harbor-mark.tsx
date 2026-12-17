export function HarborMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden className={className}>
      {/* Left architectural pillar */}
      <path
        className="harbor-mark-hull"
        fill="currentColor"
        d="M11 10H22V54H11C9.89543 54 9 53.1046 9 52V12C9 10.8954 9.89543 10 11 10Z"
      />
      {/* Right architectural pillar */}
      <path
        className="harbor-mark-hull"
        fill="currentColor"
        d="M42 10H53C54.1046 10 55 10.8954 55 12V52C55 53.1046 54.1046 54 53 54H42V10Z"
      />
      {/* Kinetic crimson cinema play-beam */}
      <path
        className="harbor-mark-sail"
        fill="var(--color-accent, #e11d2e)"
        d="M22 22.5L42 30.2V33.8L22 41.5V22.5Z"
      />
    </svg>
  );
}

export const HavocMark = HarborMark;

export function HavocWordmark({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const sizeCls =
    size === "sm"
      ? "text-[16px]"
      : size === "lg"
        ? "text-[26px]"
        : size === "xl"
          ? "text-[54px] sm:text-[64px]"
          : "text-[21px]";
  return (
    <span
      className={`inline-flex items-baseline gap-1.5 whitespace-nowrap leading-none select-none ${sizeCls} ${className}`}
      style={{ fontFamily: "var(--font-display)" }}
    >
      <span className="font-extrabold tracking-[0.06em] text-ink">HAVOC</span>
      <span className="font-semibold tracking-[0.18em] text-accent">CINE</span>
    </span>
  );
}
