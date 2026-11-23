import Image from "next/image";
import { useTranslations } from "next-intl";
import { MapPin, Phone, Smartphone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { socialLinks } from "@/config/social";

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="border-t-4 border-brand-red bg-brand-dark text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          {/* White card so the blue/red logo stays readable on the dark footer */}
          <div className="inline-block rounded-xl bg-white px-4 py-3">
            <Image src={siteConfig.logo} alt={siteConfig.name} width={979} height={241} className="h-11 w-auto" />
          </div>
          <p className="mt-2 text-sm font-medium text-white">{siteConfig.nameNp}</p>
          <p className="mt-3 text-sm leading-6">{t("footer.about")}</p>
          {socialLinks.length > 0 && (
            <div className="mt-4 flex gap-4 text-sm">
              {socialLinks.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="hover:text-white">
                  {s.name}
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h4 className="font-semibold text-white">{t("footer.quickLinks")}</h4>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {footerNav.map((item) => (
              <li key={item.key}>
                <Link href={item.href} className="hover:text-white">
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">{t("footer.contact")}</h4>
          <ul className="mt-3 space-y-3 text-sm">
            <li className="flex gap-2">
              <MapPin size={15} className="mt-0.5 shrink-0" />
              <span>
                {siteConfig.address}, {siteConfig.district}
              </span>
            </li>
            <li>
              <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 hover:text-white">
                <Phone size={15} /> {t("common.phone")}: {siteConfig.phone}
              </a>
            </li>
            <li>
              <a href={`tel:${siteConfig.mobile}`} className="flex items-center gap-2 hover:text-white">
                <Smartphone size={15} /> {t("common.mobile")}: {siteConfig.mobile}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">
        © {siteConfig.copyrightYear} {siteConfig.name} ({siteConfig.shortName}). {t("footer.rights")}
      </div>
    </footer>
  );
}
