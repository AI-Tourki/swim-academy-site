import { Badge } from "@/components/ui/badge";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/cn";

type Group = Dictionary["groups"]["items"][number];

type GroupCardProps = {
  group: Group;
  highlighted: boolean;
  fitsLabel: string;
  levelLabel: string;
};

export function GroupCard({ group, highlighted, fitsLabel, levelLabel }: GroupCardProps) {
  return (
    <article
      className={cn(
        "flex h-full flex-col gap-3 rounded-xl bg-card p-4 text-card-foreground ring-1 ring-foreground/10 transition-all md:p-6",
        highlighted && "ring-2 ring-primary",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-extrabold">{group.name}</h3>
        {highlighted ? <Badge>{fitsLabel}</Badge> : null}
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge variant="secondary">{group.grades}</Badge>
        <Badge variant="outline">{group.ages}</Badge>
      </div>
      <p className="text-sm text-muted-foreground">{group.body}</p>
      <div className="mt-auto flex items-center gap-1" role="img" aria-label={levelLabel}>
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            className={cn("h-1.5 w-6 rounded-full", step <= group.level ? "bg-primary" : "bg-border")}
          />
        ))}
      </div>
    </article>
  );
}
