import { DiscountBanner } from "@/components/brand/discount-banner";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { fillTemplate } from "@/i18n/fill-template";
import { formatAmount, type PriceBreakdown } from "@/lib/pricing";
import type { SeasonItem } from "@/types/season";
import type { BookingCopy, DayOption } from "./types";

type ReviewStepProps = {
  t: BookingCopy["review"];
  kidNames: string[];
  season: SeasonItem;
  currency: string;
  day: DayOption;
  time: string;
  price: PriceBreakdown;
};

// A <dl> is the right element for label → value pairs, and screen readers announce it as such.
export function ReviewStep({ t, kidNames, season, currency, day, time, price }: ReviewStepProps) {
  const rows = [
    { label: t.season, value: `${season.name} · ${season.months}` },
    { label: t.slot, value: `${day.label} · ${time}` },
    { label: t.firstLesson, value: day.firstLesson },
  ];

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <dl className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <dt className="text-sm text-muted-foreground">{t.children}</dt>
            <dd className="flex flex-wrap gap-2">
              {kidNames.map((name, index) => (
                <Badge key={`${name}-${index}`} variant="secondary">
                  {name}
                </Badge>
              ))}
            </dd>
          </div>
          {rows.map((row) => (
            <div key={row.label} className="flex flex-col gap-0.5">
              <dt className="text-sm text-muted-foreground">{row.label}</dt>
              <dd className="font-bold">{row.value}</dd>
            </div>
          ))}
        </dl>
      </Card>

      {price.discountPercent > 0 ? (
        <DiscountBanner
          title={fillTemplate(t.discount, { percent: price.discountPercent })}
          lines={[`− ${formatAmount(price.discount)} ${currency}`]}
        />
      ) : null}

      <Card>
        <div className="flex items-baseline justify-between gap-4 text-sm">
          <span>
            {fillTemplate(t.lineItem, { count: kidNames.length, price: formatAmount(season.price), currency })}
          </span>
          <span className="font-bold">
            {formatAmount(price.subtotal)} {currency}
          </span>
        </div>
        <div className="flex items-baseline justify-between gap-4 border-t border-border pt-4">
          <span className="text-lg font-extrabold">{t.total}</span>
          <span className="text-2xl font-extrabold">
            {formatAmount(price.total)} {currency}
          </span>
        </div>
      </Card>
    </div>
  );
}
