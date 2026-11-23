import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";
import AutoCarousel from "@/components/shared/auto-carousel";
import SectionContainer from "@/components/shared/section-container";
import SectionHeading from "@/components/shared/section-heading";
import { doctors } from "@/lib/constants";
import type { Doctor } from "@/zod/doctor.schema";

function initials(name: string) {
  const parts = name.replace("Dr. ", "").split(" ");
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-6/7 overflow-hidden bg-linear-to-br from-brand to-brand-dark">
        {doctor.photo ? (
          <Image
            src={doctor.photo}
            alt={doctor.name}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center text-white">
            <span className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white/30 bg-white/10 text-4xl font-bold">
              {initials(doctor.name)}
            </span>
          </div>
        )}
        {doctor.role && (
          <span className="absolute top-3 left-3 rounded-full bg-brand-red px-3 py-1 text-xs font-semibold text-white shadow">
            {doctor.role}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col border-t-4 border-brand p-4 text-center">
        <h3 className="text-lg font-semibold text-gray-900">{doctor.name}</h3>
        <p className="text-sm font-medium text-brand-red">{doctor.specialization}</p>
        {doctor.qualification && <p className="mt-2 text-sm leading-5 text-gray-700">{doctor.qualification}</p>}
        {doctor.highlights && doctor.highlights.length > 0 && (
          <ul className="mt-2 space-y-1 text-left text-xs leading-5 text-gray-500">
            {doctor.highlights.map((h) => (
              <li key={h} className="flex gap-1.5">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-brand" />
                {h}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export default function DoctorSection() {
  const t = useTranslations();

  return (
    <SectionContainer id="doctors" className="bg-brand-light">
      <SectionHeading eyebrow={t("home.doctorsEyebrow")} title={t("home.doctorsTitle")} />
      <AutoCarousel
        label={t("home.doctorsTitle")}
        prevLabel={t("common.previous")}
        nextLabel={t("common.next")}
        interval={4000}
      >
        {doctors.map((d) => (
          <DoctorCard key={d.id} doctor={d} />
        ))}
      </AutoCarousel>
    </SectionContainer>
  );
}
