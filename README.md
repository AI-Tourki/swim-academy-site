# Swim Academy — marketing site

The public website for Swim Academy (children's swim classes in Kuwait), built from the
[Swim Academy design system](https://claude.ai/artifact/NhJHTG7VXu5H5rtK4eTLfC).
English and Arabic (full RTL), phone-first, light and dark.

Next.js 16 (App Router, Cache Components) · TypeScript strict · Tailwind CSS v4 · lucide-react · cva

```bash
npm install
npm run dev      # http://localhost:3000 → redirects to /en or /ar
npm run build    # prerenders /en and /ar as static pages
```

## Environment

Create `.env.local` (both are public, neither is a secret):

| variable | what it does | when unset |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Base for canonical and hreflang links | `http://localhost:3000` |
| `NEXT_PUBLIC_WHATSAPP_URL` | A `https://wa.me/965…` link for the closing section | The WhatsApp button is hidden |

## How it is put together

```
src/
  proxy.ts                 "/" → /en or /ar from the browser's Accept-Language
  app/
    globals.css            design tokens (copied from tokens.json) + Tailwind theme
    [lang]/layout.tsx      ROOT layout: sets <html lang dir>, loads Nunito + Tajawal
    [lang]/page.tsx        the one-page site, section by section
  i18n/
    dictionaries/en.ts     all English copy; its type is the contract
    dictionaries/ar.ts     typed as that contract, so a missing key fails the build
  components/
    ui/                    primitives: buttonVariants, Badge, Card, ChoiceTileGroup…
    brand/                 the system's own pieces: NextLessonHero, SeasonTile, DiscountBanner
    illustrations/         the system's SVGs as components, in fixed pool-* colours
    layout/                header, footer, language switch, phone booking bar
    sections/              hero, steps, groups, seasons, family, FAQ, closing CTA
```

- **Only one client component:** `sections/groups-explorer.tsx` (the "Which group fits?"
  picker). Everything else is a Server Component, so the dictionaries never reach the browser.
- **RTL comes from `dir="rtl"` on `<html>`.** Layout uses logical utilities (`ms-`, `pe-`,
  `start-`, `end-`, `text-start`) so nothing needs an Arabic-only override, and directional
  icons flip with `rtl:-scale-x-100`.
- **Arabic typography:** `html:lang(ar)` switches to Tajawal and raises line-heights to 1.7
  by overriding Tailwind's `--text-*--line-height` variables, so `text-sm` etc. just work.
- **Dark mode** follows the OS (`prefers-color-scheme`): no toggle, no flash.

## Where this extends the design system

The system describes a 448px phone app. A website needed a few additions, kept in the
system's spirit:

- Container up to `max-w-6xl` on desktop (phones keep the 24px page padding).
- Bigger headings from tablet up (display 30px → 48/60px, sections 24px → 36px).
- Card padding 16px on phones (system value), 24px from tablet up.
- `DiscountBanner`'s icon disc uses `pool-foam` instead of `card`: in dark mode `card` is deep
  teal and the teal icon disappeared. Worth fixing in the design system too.

## Before launch

Prices, season dates, group names and ages, and the FAQ policies (make-up lessons, ages) are
**placeholders** in `src/i18n/dictionaries/`. Confirm them, and have a native speaker review
the Arabic copy.
