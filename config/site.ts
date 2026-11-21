export const siteConfig = {
  name: "HDCL Hospital",
  shortName: "HDCL",
  tagline: "Care With Compassion",
  description:
    "HDCL Hospital provides quality healthcare through experienced medical professionals, modern facilities and compassionate care.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: "+977-XXXXXXXXXX",
  emergencyPhone: "+977-XXXXXXXXXX",
  email: "info@yourhospital.com",
  address: "Kathmandu, Nepal",
  hours: "Sun - Fri: 8:00 AM - 5:00 PM",
  copyrightYear: 2026,
} as const;

export type SiteConfig = typeof siteConfig;
