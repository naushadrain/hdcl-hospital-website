import Image from "next/image";
import { hospitalBuilding } from "@/lib/images";
import { useTranslations } from "next-intl";
import { Activity, CalendarDays, FlaskConical, HeartPulse, Phone, ShieldCheck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";

const features = [
  { icon: HeartPulse, title: "f1Title", description: "f1Desc" },
  { icon: Activity, title: "f2Title", description: "f2Desc" },
  { icon: FlaskConical, title: "f3Title", description: "f3Desc" },
] as const;

export default function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="relative overflow-hidden bg-brand-light">
      <div className="mx-auto grid min-h-150 max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:py-20">
        {/* Left Content */}
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-brand shadow-sm">
            <ShieldCheck size={17} />
            {t("badge")}
          </div>

          <h1 className="text-4xl leading-tight font-bold tracking-tight text-gray-900 md:text-6xl">
            {t("title1")}
            <br />
            <span className="text-brand-red">{t("title2")}</span> <span className="text-brand">{t("title3")}</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-gray-600">{t("description")}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-brand-red px-7 py-4 font-semibold text-white shadow-lg transition hover:bg-brand"
            >
              <CalendarDays size={19} />
              {t("cta")}
            </Link>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center gap-3 rounded-full border-2 border-brand bg-white px-7 py-4 font-semibold text-brand transition hover:bg-brand hover:text-white"
            >
              <Phone size={19} />
              {t("callNow")}
            </a>
          </div>
        </div>

        {/* Right Image — hospital building */}
        <div className="relative mx-auto h-80 w-full max-w-xl overflow-hidden rounded-3xl shadow-xl md:h-120">
          <Image
            src={hospitalBuilding}
            placeholder="blur"
            alt={`${siteConfig.name} building`}
            fill
            priority
            sizes="(min-width: 1024px) 576px, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Feature Cards */}
      <div className="mx-auto grid max-w-6xl gap-4 px-6 pb-12 md:grid-cols-3">
        {features.map(({ icon: Icon, title, description }) => (
          <div key={title} className="rounded-2xl border-t-4 border-brand-red bg-white p-6 shadow-sm">
            <Icon className="mb-4 text-brand" size={32} />
            <h3 className="font-bold text-gray-900">{t(title)}</h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">{t(description)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
