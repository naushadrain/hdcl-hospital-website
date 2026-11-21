import { useTranslations } from "next-intl";
import { Activity, ClipboardList, FlaskConical, HeartPulse, ShieldCheck, Users } from "lucide-react";
import SectionContainer from "@/components/shared/section-container";
import SectionHeading from "@/components/shared/section-heading";
import { services } from "@/lib/constants";

const icons = {
  clipboard: ClipboardList,
  heartPulse: HeartPulse,
  activity: Activity,
  flask: FlaskConical,
  shield: ShieldCheck,
  users: Users,
};

export default function ServiceSection() {
  const t = useTranslations("home");

  return (
    <SectionContainer id="services" className="bg-gray-50">
      <SectionHeading eyebrow={t("servicesEyebrow")} title={t("servicesTitle")} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => {
          const Icon = icons[s.icon];
          return (
            <div key={s.title} className="rounded-2xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="mb-5 inline-flex rounded-xl bg-brand-red/10 p-3 text-brand-red">
                <Icon size={26} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">{s.description}</p>
            </div>
          );
        })}
      </div>
    </SectionContainer>
  );
}
