import { Clock } from "lucide-react";
import Link from "next/link";
import { SeasonTile } from "@/components/brand/season-tile";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/cn";

export function SeasonsSection({ t, bookHref }: { t: Dictionary["seasons"]; bookHref: string }) {
  return (
    <section id="seasons" aria-labelledby="seasons-title" className="py-12 md:py-16">
      <Container>
        <SectionHeading id="seasons-title" title={t.title} body={t.body} />
        <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
          {t.items.map((season) => (
            <li key={season.id}>
              <Card className="h-full">
                <div className="flex items-start gap-4">
                  <SeasonTile season={season.id} />
                  <div className="flex flex-col gap-1 pt-1">
                    <CardTitle>{season.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{season.months}</p>
                    {season.open ? <Badge className="mt-1">{season.status}</Badge> : null}
                  </div>
                </div>
                <p className="text-sm font-bold">{season.lessons}</p>
                <p className="flex flex-wrap items-baseline gap-x-1.5">
                  <span className="text-sm font-bold text-muted-foreground">{t.from}</span>
                  <span className="text-3xl font-extrabold">{season.price}</span>
                  <span className="text-sm font-bold">{t.currency}</span>
                  <span className="text-sm text-muted-foreground">{t.perChild}</span>
                </p>
                <div className="mt-auto">
                  {season.open ? (
                    <Link href={bookHref} className={cn(buttonVariants({ size: "touch" }), "w-full")}>
                      {season.action}
                    </Link>
                  ) : (
                    <p className="flex h-touch items-center justify-center gap-2 rounded-xl bg-muted text-sm font-bold text-muted-foreground">
                      <Clock aria-hidden="true" className="size-4" />
                      {season.action}
                    </p>
                  )}
                </div>
              </Card>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">{t.note}</p>
      </Container>
    </section>
  );
}
