import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries/en";

// Native <details>: keyboard and screen-reader support with zero JavaScript.
export function FaqSection({ t }: { t: Dictionary["faq"] }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-12 md:py-16">
      <Container className="grid gap-10 lg:grid-cols-3 lg:gap-16">
        <SectionHeading id="faq-title" title={t.title} body={t.body} />
        <div className="flex flex-col gap-3 lg:col-span-2">
          {t.items.map((item) => (
            <details key={item.q} className="group rounded-xl bg-card text-card-foreground ring-1 ring-foreground/10">
              <summary className="flex min-h-touch cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-3 text-base font-extrabold outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 md:px-6 md:py-4">
                {item.q}
                <ChevronDown aria-hidden="true" className="size-4 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-4 pb-4 text-sm text-muted-foreground md:px-6 md:pb-6 md:text-base">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
