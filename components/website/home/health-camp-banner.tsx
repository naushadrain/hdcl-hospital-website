import { useTranslations } from "next-intl";
import { ArrowRight, Droplet, HeartPulse, Tent } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default function HealthCampBanner() {
  const t = useTranslations("camp");

  return (
    <section id="camps" className="px-6 py-16">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-r from-brand-red to-[#c23a24] px-8 py-12 text-white shadow-xl md:px-14">
        {/* Decorative background icons */}
        <HeartPulse aria-hidden className="absolute -right-6 -bottom-8 text-white/10" size={220} strokeWidth={1.2} />
        <Droplet aria-hidden className="absolute top-6 right-48 hidden text-white/10 md:block" size={70} />

        <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-5">
            <div className="hidden shrink-0 rounded-2xl bg-white/15 p-4 sm:block">
              <Tent size={36} />
            </div>
            <div>
              <h2 className="text-2xl font-bold md:text-3xl">{t("title")}</h2>
              <p className="mt-2 max-w-xl text-white/90">{t("description")}</p>
            </div>
          </div>

          <Link
            href="/notices"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-brand-red shadow-md transition hover:bg-brand-dark hover:text-white"
          >
            {t("cta")} <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
