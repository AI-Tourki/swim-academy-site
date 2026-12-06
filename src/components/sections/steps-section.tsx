import { CalendarCheck, MessageCircle, UserPlus, type LucideIcon } from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries/en";

// Icons follow the order of the copy: WhatsApp login, add children, pick a season.
const stepIcons: LucideIcon[] = [MessageCircle, UserPlus, CalendarCheck];

export function StepsSection({ t }: { t: Dictionary["steps"] }) {
  return (
    <section id="how-it-works" aria-labelledby="steps-title" className="py-12 md:py-16">
      <Container>
        <SectionHeading id="steps-title" title={t.title} body={t.body} />
        <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
          {t.items.map((step, index) => {
            const Icon = stepIcons[index] ?? CalendarCheck;
            return (
              <li key={step.title}>
                <Card className="h-full">
                  <div className="flex items-center justify-between gap-4">
                    <span className="grid size-12 place-content-center rounded-full bg-secondary text-secondary-foreground">
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <span className="text-sm font-extrabold text-muted-foreground">
                      {t.stepLabel} {index + 1}
                    </span>
                  </div>
                  <CardTitle>{step.title}</CardTitle>
                  <CardDescription>{step.body}</CardDescription>
                </Card>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
