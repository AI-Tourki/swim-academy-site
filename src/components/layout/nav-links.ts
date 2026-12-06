import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export type NavLink = { href: string; label: string };

// One list for header and footer, so the section ids live in one place.
// "/en#groups" (not "#groups") so the links also work from /en/book; on the home
// page the browser sees the same path and just scrolls.
export function getNavLinks(nav: Dictionary["nav"], locale: Locale): NavLink[] {
  return [
    { href: `/${locale}#how-it-works`, label: nav.steps },
    { href: `/${locale}#groups`, label: nav.groups },
    { href: `/${locale}#seasons`, label: nav.seasons },
    { href: `/${locale}#faq`, label: nav.faq },
  ];
}
