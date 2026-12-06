import { Languages } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { getOtherLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/cn";

type LanguageSwitchProps = {
  locale: Locale;
  t: Dictionary["language"];
  /** The page after the locale, e.g. "/book". Empty for the home page. */
  path?: string;
  className?: string;
};

// The label is written in the language it switches to ("العربية" on the
// English page), and tagged with that `lang` so screen readers pronounce it.
export function LanguageSwitch({ locale, t, path = "", className }: LanguageSwitchProps) {
  const target = getOtherLocale(locale);
  return (
    <Link
      href={`/${target}${path}`}
      hrefLang={target}
      title={t.switchTo}
      className={cn(buttonVariants({ variant: "outline", size: "touch" }), "text-sm", className)}
    >
      <Languages aria-hidden="true" />
      <span lang={target}>{t.label}</span>
    </Link>
  );
}
