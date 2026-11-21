import { useTranslations } from "next-intl";
import { FlaskConical, Heart, Stethoscope, type LucideIcon } from "lucide-react";
import SectionContainer from "@/components/shared/section-container";
import SectionHeading from "@/components/shared/section-heading";
import { departments } from "@/lib/constants";

const icons: Record<string, LucideIcon> = {
  heart: Heart,
  stethoscope: Stethoscope,
  flask: FlaskConical,
};

export default function DepartmentSection() {
  const t = useTranslations("home");

  return (
    <SectionContainer id="departments">
      <SectionHeading eyebrow={t("departmentsEyebrow")} title={t("departmentsTitle")} />
      <div className="grid gap-6 md:grid-cols-3">
        {departments.map((d) => {
          const Icon = icons[d.icon] ?? Stethoscope;
          return (
            <div key={d.slug} className="rounded-2xl border border-gray-100 p-7 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-light text-brand-red">
                <Icon size={30} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{d.name}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">{d.description}</p>
            </div>
          );
        })}
      </div>
    </SectionContainer>
  );
}
