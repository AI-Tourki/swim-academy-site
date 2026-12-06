import { Container } from "@/components/ui/container";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { LanguageSwitch } from "./language-switch";
import { getNavLinks } from "./nav-links";
import { Wordmark } from "./wordmark";

type SiteFooterProps = {
  locale: Locale;
  dict: Dictionary;
};

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  return (
    <footer className="border-t border-border pt-10 pb-32 md:pb-10">
      <Container className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-2">
          <Wordmark href={`/${locale}`} className="self-start" />
          <p className="text-sm text-muted-foreground">{dict.footer.tagline}</p>
        </div>
        <nav aria-label={dict.nav.footerLabel}>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-1 sm:flex sm:flex-wrap">
            {getNavLinks(dict.nav, locale).map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-touch items-center rounded-md text-sm font-bold outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <LanguageSwitch locale={locale} t={dict.language} />
          <p className="text-sm text-muted-foreground">{dict.footer.rights}</p>
        </div>
      </Container>
    </footer>
  );
}
