import { CircleCheck } from "lucide-react";
import { DiscountBanner } from "@/components/brand/discount-banner";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { AppPreview } from "./app-preview";

// A white band breaks up the long mist page and frames the phone preview.
export function FamilySection({ t }: { t: Dictionary["family"] }) {
  return (
    <section id="family" aria-labelledby="family-title" className="border-y border-border bg-card py-16 md:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-8">
          <SectionHeading id="family-title" title={t.title} body={t.body} />
          <ul className="flex flex-col gap-3">
            {t.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-base font-bold">
                <CircleCheck aria-hidden="true" className="mt-1 size-5 shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
          <DiscountBanner title={t.discount.title} lines={[t.discount.two, t.discount.three]} />
        </div>
        <AppPreview t={t.preview} />
      </Container>
    </section>
  );
}
