import { useTranslations } from "next-intl";
import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { socialLinks } from "@/config/social";

export default function Footer() {
  const t = useTranslations();

  return (
    <footer id="contact" className="bg-[#0B2340] text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold text-white">{siteConfig.name}</h3>
          <p className="mt-3 text-sm leading-6">{t("footer.about")}</p>
          <div className="mt-4 flex gap-4 text-sm">
            {socialLinks.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="hover:text-white">
                {s.name}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-white">{t("footer.quickLinks")}</h4>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {mainNav.map((item) => (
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
            <li className="flex items-center gap-2"><MapPin size={15} /> {siteConfig.address}</li>
            <li className="flex items-center gap-2"><Phone size={15} /> {siteConfig.phone}</li>
            <li className="flex items-center gap-2"><Mail size={15} /> {siteConfig.email}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">
        © {siteConfig.copyrightYear} {siteConfig.name}. {t("footer.rights")}
      </div>
    </footer>
  );
}
