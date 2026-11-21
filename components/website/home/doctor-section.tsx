import Image from "next/image";
import { useTranslations } from "next-intl";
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
    <div className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-brand to-brand-dark">
        {doctor.photo ? (
          <Image
            src={doctor.photo}
            alt={doctor.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl font-bold text-white">
            {initials(doctor.name)}
          </div>
        )}
        {doctor.role && (
          <span className="absolute top-3 left-3 rounded-full bg-brand-red px-3 py-1 text-xs font-semibold text-white shadow">
            {doctor.role}
          </span>
        )}
      </div>

      <div className="border-t-4 border-brand p-5 text-center">
        <h3 className="text-lg font-semibold text-gray-900">{doctor.name}</h3>
        <p className="text-sm font-medium text-brand-red">{doctor.specialization}</p>
        {doctor.qualification && <p className="mt-2 text-sm text-gray-700">{doctor.qualification}</p>}
        {doctor.background && <p className="mt-2 text-xs leading-5 text-gray-500">{doctor.background}</p>}
      </div>
    </div>
  );
}

export default function DoctorSection() {
  const t = useTranslations("home");

  return (
    <SectionContainer id="doctors" className="bg-brand-light">
      <SectionHeading eyebrow={t("doctorsEyebrow")} title={t("doctorsTitle")} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {doctors.map((d) => (
          <DoctorCard key={d.id} doctor={d} />
        ))}
      </div>
    </SectionContainer>
  );
}
