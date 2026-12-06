import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { PoolLanes } from "@/components/illustrations/pool-lanes";
import { WaveBand } from "@/components/illustrations/wave-band";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/cn";

// The cover composition at page scale: teal slab, lane on the end side,
// sun breaking the corner, waves at the foot. Lane and sun are tablet-up only:
// on a phone they would sit under the headline.
export function CtaSection({ t, bookHref }: { t: Dictionary["cta"]; bookHref: string }) {
  return (
    <section id="book" aria-labelledby="cta-title" className="py-12 md:py-16">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-pool-teal px-6 pt-10 pb-24 text-pool-foam md:px-12 md:pt-16 md:pb-28">
          <PoolLanes className="inset-y-10 end-10 hidden w-[38%] md:flex lg:w-[34%]" />
          <span aria-hidden="true" className="absolute -end-8 -top-8 hidden size-28 rounded-full bg-pool-sun md:block" />
          <div className="relative flex max-w-md flex-col gap-4 md:max-w-[50%]">
            <h2 id="cta-title" className="text-3xl font-extrabold text-balance md:text-5xl">
              {t.title}
            </h2>
            <p className="text-base text-pool-mist md:text-lg">{t.body}</p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href={bookHref} className={buttonVariants({ variant: "secondary", size: "touch" })}>
                {t.primary}
                <ArrowRight aria-hidden="true" className="rtl:-scale-x-100" />
              </Link>
              {siteConfig.whatsappUrl ? (
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "touch" }),
                    "border-pool-foam/40 text-pool-foam hover:bg-pool-foam/10",
                  )}
                >
                  <MessageCircle aria-hidden="true" />
                  {t.whatsapp}
                </a>
              ) : null}
            </div>
          </div>
          <WaveBand id="cta-waves" className="absolute inset-x-0 bottom-0" />
        </div>
      </Container>
    </section>
  );
}
