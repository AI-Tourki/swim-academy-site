import { notFound } from "next/navigation";
import { MobileBookBar } from "@/components/layout/mobile-book-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { CtaSection } from "@/components/sections/cta-section";
import { FamilySection } from "@/components/sections/family-section";
import { FaqSection } from "@/components/sections/faq-section";
import { GroupsSection } from "@/components/sections/groups-section";
import { HeroSection } from "@/components/sections/hero-section";
import { SeasonsSection } from "@/components/sections/seasons-section";
import { StepsSection } from "@/components/sections/steps-section";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

// Each section gets only its slice of the dictionary, never the whole thing.
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const bookHref = `/${lang}/book`;

  return (
    <>
      <SkipLink label={dict.nav.skip} />
      <SiteHeader locale={lang} dict={dict} />
      <main id="main">
        <HeroSection t={dict.hero} bookHref={bookHref} />
        <StepsSection t={dict.steps} />
        <GroupsSection t={dict.groups} />
        <SeasonsSection t={dict.seasons} bookHref={bookHref} />
        <FamilySection t={dict.family} />
        <FaqSection t={dict.faq} />
        <CtaSection t={dict.cta} bookHref={bookHref} />
      </main>
      <SiteFooter locale={lang} dict={dict} />
      <MobileBookBar label={dict.nav.book} href={bookHref} />
    </>
  );
}
