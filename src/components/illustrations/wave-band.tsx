import { cn } from "@/lib/cn";

type WaveBandProps = {
  id: string;
  className?: string;
};

// Two rows of waves (mist behind, pool-wave in front) as in the cover.
// A repeating pattern keeps each wave 60px wide at any screen width,
// instead of stretching one long path. `id` must be unique on the page.
export function WaveBand({ id, className }: WaveBandProps) {
  return (
    <svg aria-hidden="true" className={cn("block h-12 w-full", className)}>
      <defs>
        <pattern id={`${id}-back`} width="60" height="48" patternUnits="userSpaceOnUse">
          <path d="M0 8q15-8 30 0t30 0V48H0Z" className="fill-pool-mist" />
        </pattern>
        <pattern id={`${id}-front`} x="30" width="60" height="48" patternUnits="userSpaceOnUse">
          <path d="M0 32q15-8 30 0t30 0V48H0Z" className="fill-pool-wave" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}-back)`} />
      <rect width="100%" height="100%" fill={`url(#${id}-front)`} />
    </svg>
  );
}
