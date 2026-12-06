import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/cn";
import { LanguageSwitch } from "./language-switch";
import { getNavLinks } from "./nav-links";
import { Wordmark } from "./wordmark";

type SiteHeaderProps = {
  locale: Locale;
  dict: Dictionary;
  /** Passed on to the language switch so it keeps you on the same page. */
  path?: string;
  /** Hidden on /book itself: you are already booking. */
  showBookButton?: boolean;
};

// Phones: wordmark + language only (booking lives in the bottom bar, in thumb reach).
// Tablet: adds the Book button. Desktop: adds the section links.
export function SiteHeader({ locale, dict, path, showBookButton = true }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <Container className="flex h-16 items-center gap-4">
        <Wordmark href={`/${locale}`} />
        <nav aria-label={dict.nav.label} className="ms-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {getNavLinks(dict.nav, locale).map((link) => (
              <li key={link.href}>
                <a href={link.href} className={cn(buttonVariants({ variant: "ghost", size: "touch" }), "text-sm")}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ms-auto flex items-center gap-2 lg:ms-0">
          <LanguageSwitch locale={locale} t={dict.language} path={path} />
          {showBookButton ? (
            <Link href={`/${locale}/book`} className={cn(buttonVariants({ size: "touch" }), "hidden md:inline-flex")}>
              {dict.nav.book}
            </Link>
          ) : null}
        </div>
      </Container>
    </header>
  );
}
