import { useTranslations } from "next-intl";
import { CheckCircle2 } from "lucide-react";
import SectionContainer from "@/components/shared/section-container";
import SectionHeading from "@/components/shared/section-heading";
import { facilities } from "@/lib/constants";

export default function FacilitiesSection() {
  const t = useTranslations("home");

  return (
    <SectionContainer id="facilities">
      <SectionHeading eyebrow={t("facilitiesEyebrow")} title={t("facilitiesTitle")} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {facilities.map((f) => (
          <li key={f} className="flex items-center gap-3 rounded-xl bg-gray-50 px-5 py-4 text-sm font-medium text-gray-800">
            <CheckCircle2 className="shrink-0 text-emerald-500" size={20} />
            {f}
          </li>
        ))}
      </ul>
    </SectionContainer>
  );
}
