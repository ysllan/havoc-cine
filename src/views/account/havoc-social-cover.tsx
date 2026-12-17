import { usePageVisible } from "@/lib/visibility";
import { HavocSocialArt } from "./havoc-social-art";
import "./havoc-social-cover.css";

export function HavocSocialCover({ active = true }: { active?: boolean }) {
  const visible = usePageVisible();
  return (
    <div
      className="havoc-social-cover mx-6 mt-4 aspect-[1005/405] shrink-0 overflow-hidden rounded-xl border border-edge-soft bg-canvas"
      aria-hidden="true"
      data-active={active}
      data-paused={!visible}
    >
      <HavocSocialArt />
    </div>
  );
}
