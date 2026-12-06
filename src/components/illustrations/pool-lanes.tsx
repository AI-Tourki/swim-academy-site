import { cn } from "@/lib/cn";

type PoolLanesProps = {
  className?: string;
};

// The pool seen from above (from pool-hero.svg): a lighter lane with three
// foam-and-sun ropes. Built from boxes instead of a sliced SVG so it always
// sits on the "end" side, which also mirrors it in Arabic for free.
// Place it inside a `relative` pool-teal container.
export function PoolLanes({ className }: PoolLanesProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-y-7 end-2.5 flex w-[47.5%] justify-evenly rounded-[18px] bg-pool-light py-2.5",
        className,
      )}
    >
      <span className="lane-rope h-full w-[5px]" />
      <span className="lane-rope h-full w-[5px]" />
      <span className="lane-rope h-full w-[5px]" />
    </div>
  );
}
