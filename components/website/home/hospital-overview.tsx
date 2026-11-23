import { useTranslations } from "next-intl";
import AnimatedCounter from "@/components/shared/animated-counter";
import { stats } from "@/lib/constants";

export default function HospitalOverview() {
  const t = useTranslations();

  return (
    <section className="relative overflow-hidden bg-brand py-14 text-white">
      <div aria-hidden className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/5" />
      <div className="relative mx-auto max-w-7xl px-6">
        <h2 className="sr-only">{t("home.overviewTitle")}</h2>
        <dl className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.key} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-blue-100">{t(`stats.${s.key}`)}</dt>
              <dd className="text-4xl font-bold md:text-5xl">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
