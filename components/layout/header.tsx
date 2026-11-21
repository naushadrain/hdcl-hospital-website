import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import Navbar from "./navbar";
import MobileNav from "./mobile-nav";

export default function Header() {
  const t = useTranslations("common");

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur">
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo (cropped version of public/logo.png) */}
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${siteConfig.name} home`}>
          <Image
            src={siteConfig.logo}
            alt={`${siteConfig.shortName} - ${siteConfig.name}`}
            width={979}
            height={241}
            priority
            className="h-11 w-auto md:h-12"
          />
        </Link>

        <Navbar />

        <div className="hidden items-center gap-5 lg:flex">
          <Link
            href="/#contact"
            className="rounded-full bg-brand-red px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand"
          >
            {t("contactUs")}
          </Link>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
