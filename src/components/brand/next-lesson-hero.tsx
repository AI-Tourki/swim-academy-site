import { PoolLanes } from "@/components/illustrations/pool-lanes";
import { Badge } from "@/components/ui/badge";

type NextLessonHeroProps = {
  eyebrow: string;
  date: string;
  time: string;
  badges: string[];
};

// The app's home-screen hero: the next lesson over a pool seen from above.
// Text stays on the dark half (max 50%) so foam-on-teal keeps 7.5:1 contrast.
export function NextLessonHero({ eyebrow, date, time, badges }: NextLessonHeroProps) {
  return (
    <section className="relative flex min-h-60 flex-col justify-between gap-4 overflow-hidden rounded-3xl bg-pool-teal p-6 text-pool-foam">
      <PoolLanes />
      <div className="relative flex max-w-[50%] flex-col gap-1">
        <span className="text-sm font-extrabold text-pool-sun">{eyebrow}</span>
        <p className="text-2xl font-extrabold text-balance">{date}</p>
        <span className="text-sm">{time}</span>
      </div>
      <div className="relative flex flex-wrap gap-2">
        {badges.map((badge) => (
          <Badge key={badge} variant="secondary">
            {badge}
          </Badge>
        ))}
      </div>
    </section>
  );
}
