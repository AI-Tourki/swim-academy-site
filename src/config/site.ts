// Values that change per environment. Set them in .env.local (see README).
// Without them the site still works: the WhatsApp button is just hidden.
//
// siteUrl: your own domain if set, else the project's production domain that
// Vercel provides at build time (a bare hostname, so we add https://), else localhost.
const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteConfig = {
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelProductionHost ? `https://${vercelProductionHost}` : "http://localhost:3000"),
  whatsappUrl: process.env.NEXT_PUBLIC_WHATSAPP_URL ?? null,
} as const;
