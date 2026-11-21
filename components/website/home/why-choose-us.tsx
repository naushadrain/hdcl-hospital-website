import { useTranslations } from "next-intl";
import { Award, HandHeart, HeartPulse, Tent } from "lucide-react";

const items = [
  { icon: Award, key: "why1" },
  { icon: HandHeart, key: "why2" },
  { icon: HeartPulse, key: "why3" },
  { icon: Tent, key: "why4" },
] as const;

export default function WhyChooseUs() {
  const t = useTranslations("home");

  return (
    <section className="bg-brand-dark py-16 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-3 text-center text-sm font-semibold tracking-wider text-blue-300 uppercase">{t("whyEyebrow")}</p>
        <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">{t("whyTitle")}</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, key }) => (
            <div key={key} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <Icon className="mb-4 text-brand-red" size={30} />
              <p className="font-medium">{t(key)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
