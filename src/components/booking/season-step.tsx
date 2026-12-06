import { SeasonTile } from "@/components/brand/season-tile";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";
import type { Season } from "@/types/season";
import type { SeasonsCopy } from "./types";

type SeasonStepProps = {
  seasons: SeasonsCopy;
  value: Season | null;
  onChange: (season: Season) => void;
};

// Big pressable cards, one per season. Closed seasons stay visible (parents
// want to know when they open) but are disabled.
export function SeasonStep({ seasons, value, onChange }: SeasonStepProps) {
  return (
    <ul className="flex flex-col gap-3">
      {seasons.items.map((season) => (
        <li key={season.id}>
          <button
            type="button"
            aria-pressed={season.id === value}
            disabled={!season.open}
            onClick={() => onChange(season.id)}
            className={cn(
              "flex w-full items-center gap-4 rounded-xl border-2 border-border bg-card p-3 text-start text-card-foreground",
              "transition-all outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
              "enabled:not-aria-pressed:hover:bg-muted enabled:active:translate-y-px disabled:opacity-60",
              "aria-pressed:border-primary aria-pressed:bg-secondary",
            )}
          >
            <SeasonTile season={season.id} />
            <span className="flex min-w-0 flex-col items-start gap-1">
              <span className="text-lg font-extrabold">{season.name}</span>
              <span className="text-sm text-muted-foreground">
                {season.months} · {season.lessons}
              </span>
              <span className="text-sm font-bold">
                {season.price} {seasons.currency} {seasons.perChild}
              </span>
              <Badge variant={season.open ? "default" : "outline"}>{season.status}</Badge>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
