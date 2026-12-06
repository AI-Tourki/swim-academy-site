import { X } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type KidCardProps = {
  name: string;
  badges: string[];
  /** Pass both to show a remove button (booking); leave out for a read-only row (app preview). */
  onRemove?: () => void;
  removeLabel?: string;
};

// One child: avatar, name, and their group/slot as badges.
export function KidCard({ name, badges, onRemove, removeLabel }: KidCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-card p-4 ring-1 ring-foreground/10">
      <Avatar name={name} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="truncate font-extrabold">{name}</p>
        <div className="flex flex-wrap gap-2">
          {badges.map((badge, index) => (
            <Badge key={badge} variant={index === 0 ? "secondary" : "outline"}>
              {badge}
            </Badge>
          ))}
        </div>
      </div>
      {onRemove ? (
        <Button variant="ghost" size="icon" onClick={onRemove} aria-label={removeLabel}>
          <X aria-hidden="true" />
        </Button>
      ) : null}
    </div>
  );
}
