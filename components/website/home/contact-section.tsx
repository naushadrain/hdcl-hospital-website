import { useTranslations } from "next-intl";
import { ExternalLink, MapPin, Phone, Siren, Smartphone } from "lucide-react";
import SectionContainer from "@/components/shared/section-container";
import SectionHeading from "@/components/shared/section-heading";
import { siteConfig } from "@/config/site";
import ContactForm from "./contact-form";

export default function ContactSection() {
  const t = useTranslations();

  return (
    <SectionContainer id="contact" className="bg-brand-light">
      <SectionHeading
        eyebrow={t("contact.eyebrow")}
        title={t("contact.title")}
        description={t("contact.description")}
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <ContactForm />

        <div className="flex flex-col gap-6">
          {/* Emergency contact */}
          <div className="rounded-2xl bg-brand-red p-6 text-white">
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Siren size={20} /> {t("contact.emergencyTitle")}
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 rounded-xl bg-white/15 px-4 py-3 font-semibold hover:bg-white/25">
                <Phone size={18} /> {siteConfig.phone}
              </a>
              <a href={`tel:${siteConfig.mobile}`} className="flex items-center gap-2 rounded-xl bg-white/15 px-4 py-3 font-semibold hover:bg-white/25">
                <Smartphone size={18} /> {siteConfig.mobile}
              </a>
            </div>
          </div>

          {/* Address + map */}
          <div className="flex flex-1 flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="flex items-start justify-between gap-4 p-5">
              <div className="flex gap-2 text-sm text-gray-700">
                <MapPin size={18} className="mt-0.5 shrink-0 text-brand-red" />
                <div>
                  <p className="font-semibold text-gray-900">{t("contact.address")}</p>
                  <p>{siteConfig.address}, {siteConfig.district}</p>
                </div>
              </div>
              <a
                href={siteConfig.mapLink}
                target="_blank"
                rel="noreferrer"
                className="flex shrink-0 items-center gap-1 text-sm font-medium text-brand hover:underline"
              >
                {t("contact.openMap")} <ExternalLink size={14} />
              </a>
            </div>
            <iframe
              title={`${siteConfig.name} location map`}
              src={siteConfig.mapEmbedUrl}
              className="min-h-72 w-full flex-1 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
