import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, locales, type Locale } from "@/i18n/config";

// Sends "/" (and any path without /en or /ar) to the visitor's language.
// A Kuwaiti phone set to Arabic lands on /ar; everyone else on /en.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`));
  if (hasLocale) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request.headers.get("accept-language"))}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

// Reads "ar-KW,ar;q=0.9,en;q=0.8" and returns the best supported language.
// Two locales do not justify the negotiator + intl-localematcher packages.
function preferredLocale(header: string | null): Locale {
  if (!header) return defaultLocale;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag = "", ...params] = part.trim().split(";");
      const qParam = params.find((param) => param.trim().startsWith("q="));
      const q = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1;
      return { language: tag.toLowerCase().split("-")[0] ?? "", q: Number.isNaN(q) ? 0 : q };
    })
    .sort((a, b) => b.q - a.q);

  for (const { language } of ranked) {
    if (isLocale(language)) return language; // the type guard narrows string → Locale
  }
  return defaultLocale;
}

export const config = {
  // Skip Next internals, API routes and any file with an extension (icon.svg, robots.txt…).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
