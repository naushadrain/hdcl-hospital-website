import Image from "next/image";
import { useTranslations } from "next-intl";
import { Eye, Target } from "lucide-react";
import SectionContainer from "@/components/shared/section-container";
import SectionHeading from "@/components/shared/section-heading";
import { siteConfig } from "@/config/site";

export default function WelcomeSection() {
  const t = useTranslations("home");

  return (
    <SectionContainer id="about">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="flex aspect-[4/3] flex-col items-center justify-center gap-4 rounded-3xl bg-brand-light p-10">
          <Image src={siteConfig.logo} alt={siteConfig.name} width={979} height={241} className="h-auto w-full max-w-md" />
          <p className="text-center text-lg font-semibold text-brand">{siteConfig.nameNp}</p>
        </div>
        <div>
          <SectionHeading align="left" eyebrow={t("welcomeEyebrow")} title={t("welcomeTitle")} className="mb-6" />
          <p className="leading-8 text-gray-600">{t("welcomeText")}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border-l-4 border-brand-red bg-gray-50 p-5">
              <h3 className="flex items-center gap-2 font-semibold text-gray-900">
                <Target size={18} className="text-brand-red" /> {t("missionTitle")}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{t("missionText")}</p>
            </div>
            <div className="rounded-2xl border-l-4 border-brand bg-gray-50 p-5">
              <h3 className="flex items-center gap-2 font-semibold text-gray-900">
                <Eye size={18} className="text-brand" /> {t("visionTitle")}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">{t("visionText")}</p>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
