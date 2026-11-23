import { useTranslations } from "next-intl";
import { CalendarDays, HeartPulse, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import Reveal from "./reveal";

/** "Book an appointment / Call us" band used at the bottom of inner pages. */
export default function CtaBand() {
  const t = useTranslations("cta");

  return (
    <section className="px-6 pb-16">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl bg-brand px-7 py-12 text-center text-white md:px-16">
          <HeartPulse aria-hidden className="absolute -top-6 -left-6 text-white/10" size={160} />
          <h2 className="relative text-3xl font-bold">{t("title")}</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-blue-100">{t("description")}</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-3.5 font-semibold text-white shadow-lg transition hover:bg-white hover:text-brand-red"
            >
              <CalendarDays size={18} /> {t("book")}
            </Link>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center gap-2 rounded-full border-2 border-white px-7 py-3.5 font-semibold transition hover:bg-white hover:text-brand"
            >
              <Phone size={18} /> {siteConfig.phone}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
