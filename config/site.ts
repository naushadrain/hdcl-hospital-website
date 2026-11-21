export const siteConfig = {
  name: "Heart & Diabetes Center Lahan",
  nameNp: "कार्डियो डाईभेटिक सेन्टर मुटु अस्पताल",
  shortName: "HDCL",
  tagline: "Heart & Diabetes Centre Lahan",
  description:
    "A specialized cardio-diabetic center in Lahan, Siraha providing expert cardiac and diabetes care, supported by the Nepal Heart Disease Relief Association (NHDRA).",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  logo: "/logo-wide.png",
  phone: "033-590107",
  mobile: "9801324349",
  address: "Champapur, Lahan, near Nirmala Mata Temple",
  district: "Siraha, Nepal",
  supportedBy: "Nepal Heart Disease Relief Association (NHDRA)",
  // Google Maps embed (no API key needed). Update the query if the pin is off.
  mapEmbedUrl:
    "https://www.google.com/maps?q=Nirmala+Mata+Temple,+Champapur,+Lahan,+Nepal&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Nirmala+Mata+Temple+Champapur+Lahan+Nepal",
  copyrightYear: 2026,
} as const;

export type SiteConfig = typeof siteConfig;
