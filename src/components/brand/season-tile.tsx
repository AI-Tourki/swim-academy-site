import { SeasonFace } from "@/components/illustrations/season-face";
import type { Season } from "@/types/season";

// 80×96 tile: the season's face on a soft teal ground with a wave at its foot.
export function SeasonTile({ season }: { season: Season }) {
  return (
    <span className="relative flex h-24 w-20 shrink-0 justify-center overflow-hidden rounded-2xl bg-secondary pt-3">
      <SeasonFace season={season} className="size-[52px]" />
      <svg
        width="80"
        height="28"
        viewBox="0 0 80 28"
        aria-hidden="true"
        className="absolute start-0 bottom-0 fill-pool-wave"
      >
        <path d="M0 12q10-8 20 0t20 0t20 0t20 0V28H0Z" />
      </svg>
    </span>
  );
}
