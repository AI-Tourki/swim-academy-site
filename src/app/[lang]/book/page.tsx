import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookingFlow } from "@/components/booking/booking-flow";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { Container } from "@/components/ui/container";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata({ params }: PageProps<"/[lang]/book">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { booking } = getDictionary(lang);
  return {
    title: booking.metaTitle,
    description: booking.intro,
    alternates: {
      canonical: `/${lang}/book`,
      languages: { en: "/en/book", ar: "/ar/book" },
    },
  };
}

// A Server Component: it reads the dictionary and hands the client-side flow
// only the slices it needs (booking copy, groups, seasons), never the whole site's text.
export default async function BookPage({ params }: PageProps<"/[lang]/book">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SkipLink label={dict.nav.skip} />
      <SiteHeader locale={lang} dict={dict} path="/book" showBookButton={false} />
      <main id="main">
        <Container className="flex max-w-2xl flex-col gap-8 pt-8 md:py-16">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-extrabold md:text-4xl">{dict.booking.title}</h1>
            <p className="text-muted-foreground">{dict.booking.intro}</p>
          </div>
          <BookingFlow
            t={dict.booking}
            groups={dict.groups.items}
            seasons={dict.seasons}
            homeHref={`/${lang}`}
          />
        </Container>
      </main>
    </>
  );
}
