import { ArrowRight, CircleCheck } from "lucide-react";
import Link from "next/link";
import { SwimKid } from "@/components/illustrations/swim-kid";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function HeroSection({ t, bookHref }: { t: Dictionary["hero"]; bookHref: string }) {
  return (
    <section aria-labelledby="hero-title">
      <Container className="grid items-center gap-10 pt-8 pb-4 md:grid-cols-2 md:gap-12 md:pt-16 md:pb-8 lg:gap-16">
        <div className="flex flex-col gap-6">
          <p className="text-sm font-extrabold text-muted-foreground">{t.eyebrow}</p>
          <h1 id="hero-title" className="text-3xl font-extrabold text-balance sm:text-5xl lg:text-6xl">
            {t.title}
          </h1>
          <p className="max-w-xl text-base text-muted-foreground md:text-lg">{t.body}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href={bookHref} className={buttonVariants({ size: "touch" })}>
              {t.primary}
              <ArrowRight aria-hidden="true" className="rtl:-scale-x-100" />
            </Link>
            <a href="#seasons" className={buttonVariants({ variant: "outline", size: "touch" })}>
              {t.secondary}
            </a>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {t.facts.map((fact) => (
              <li key={fact} className="flex items-center gap-2 text-sm font-bold">
                <CircleCheck aria-hidden="true" className="size-4 shrink-0" />
                {fact}
              </li>
            ))}
          </ul>
        </div>
        {/* First on phones, like the app's welcome screen; beside the text from tablet up. */}
        <div className="-order-1 overflow-hidden rounded-3xl bg-secondary md:order-none">
          <SwimKid title={t.illustrationAlt} className="block h-auto w-full rtl:-scale-x-100" />
        </div>
      </Container>
    </section>
  );
}
