export function HavocMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden className={className}>
      <defs>
        <linearGradient id="havocPlay" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff5a4e" />
          <stop offset="0.55" stopColor="#ff2d3f" />
          <stop offset="1" stopColor="#d61f4b" />
        </linearGradient>
        <linearGradient id="havocTile" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#15151d" />
          <stop offset="1" stopColor="#0a0a0f" />
        </linearGradient>
      </defs>
      {/* Havoc Cine tile */}
      <rect
        className="havoc-mark-hull"
        x="5"
        y="5"
        width="54"
        height="54"
        rx="15"
        fill="url(#havocTile)"
        stroke="#2c2c36"
        strokeWidth="1.25"
      />
      {/* Play */}
      <path className="havoc-mark-sail" fill="url(#havocPlay)" d="M27.2 21.6c0-1.7 1.9-2.8 3.4-1.9l15.6 9c1.5.9 1.5 3 0 3.9l-15.6 9c-1.5.9-3.4-.2-3.4-1.9V21.6Z" />
    </svg>
  );
}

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
