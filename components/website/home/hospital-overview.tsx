import { useTranslations } from "next-intl";
import { stats } from "@/lib/constants";

export default function HospitalOverview() {
  const t = useTranslations("home");

  return (
    <section className="bg-brand py-14 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="sr-only">{t("overviewTitle")}</h2>
        <dl className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-blue-100">{s.label}</dt>
              <dd className="text-4xl font-bold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
