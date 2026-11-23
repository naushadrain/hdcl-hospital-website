import NextLink from "next/link";
import { MapPin, Phone, Smartphone } from "lucide-react";
import { useTranslations } from "next-intl";
import { siteConfig } from "@/config/site";
import LanguageSwitcher from "./language-switcher";

export default function Topbar() {
  const t = useTranslations("common");

  return (
    <div className="hidden bg-brand-dark text-white md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2.5 text-sm">
        <div className="flex items-center gap-6">
          <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 hover:text-blue-200">
            <Phone size={14} />
            <span>{siteConfig.phone}</span>
          </a>
          <a href={`tel:${siteConfig.mobile}`} className="flex items-center gap-2 hover:text-blue-200">
            <Smartphone size={14} />
            <span>{siteConfig.mobile}</span>
          </a>
          <div className="hidden items-center gap-2 lg:flex">
            <MapPin size={14} />
            <span>{siteConfig.address}</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* <NextLink href="/admin/login" className="hover:text-blue-300">
            {t("login")}
          </NextLink> */}
          {/* <span className="text-gray-400">|</span> */}
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  );
}
