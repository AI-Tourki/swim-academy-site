import type { Metadata, Viewport } from "next";
import { Nunito, Tajawal } from "next/font/google";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getDirection, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import "../globals.css";

// Three weights only (500 / 700 / 800), as the design system says.
const nunito = Nunito({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

// Prerender /en and /ar at build time.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    metadataBase: new URL(siteConfig.siteUrl),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", ar: "/ar", "x-default": "/en" },
    },
    openGraph: { title: meta.title, description: meta.description, locale: lang, type: "website" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3fafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0b2a2f" },
  ],
};

// This is the ROOT layout (there is no app/layout.tsx), so each language
// renders its own <html lang dir>. That is what flips the whole page to RTL.
export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} dir={getDirection(lang)} className={`${nunito.variable} ${tajawal.variable} antialiased`}>
      <body className="min-h-dvh bg-background text-foreground">{children}</body>
    </html>
  );
}
