import { Users } from "lucide-react";

type DiscountBannerProps = {
  title: string;
  lines: string[];
};

// The page's one sun-yellow (accent) moment: good news only.
// The icon disc is pool-foam, not `card`: in dark mode `card` turns deep teal
// and the teal icon would disappear into it.
export function DiscountBanner({ title, lines }: DiscountBannerProps) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-accent p-4 text-accent-foreground">
      <span className="grid size-12 shrink-0 place-content-center rounded-full bg-pool-foam">
        <Users aria-hidden="true" className="size-6" />
      </span>
      <div>
        <p className="text-base font-extrabold">{title}</p>
        {lines.map((line) => (
          <p key={line} className="text-sm font-bold">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
