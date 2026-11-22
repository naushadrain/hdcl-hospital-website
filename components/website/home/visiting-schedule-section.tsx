import Image from "next/image";
import { useTranslations } from "next-intl";
import { CalendarClock, CalendarDays, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import SectionContainer from "@/components/shared/section-container";
import SectionHeading from "@/components/shared/section-heading";
import { siteConfig } from "@/config/site";
import { doctors, visitingSchedule } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function VisitingScheduleSection() {
  const t = useTranslations("schedule");

  const rows = visitingSchedule.flatMap((row) => {
    const doctor = doctors.find((d) => d.id === row.doctorId);
    return doctor ? [{ ...row, doctor }] : [];
  });

  return (
    <SectionContainer id="schedule">
      <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

      <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-brand text-sm text-white">
            <tr>
              <th scope="col" className="px-5 py-4 font-semibold">{t("doctor")}</th>
              <th scope="col" className="hidden px-5 py-4 font-semibold sm:table-cell">{t("specialty")}</th>
              <th scope="col" className="px-5 py-4 font-semibold">{t("visitingSchedule")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ doctor, specialty, schedule }) => (
              <tr key={doctor.id} className="border-t border-gray-100 even:bg-gray-50/60">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    {doctor.photo && (
                      <Image
                        src={doctor.photo}
                        alt=""
                        width={48}
                        height={48}
                        className="h-12 w-12 shrink-0 rounded-full object-cover object-top ring-2 ring-brand-light"
                      />
                    )}
                    <div>
                      <p className="font-semibold text-gray-900">{doctor.name}</p>
                      {/* On phones the specialty column is hidden, so show it here */}
                      <p className="text-xs text-brand-red sm:hidden">{t(specialty)}</p>
                    </div>
                  </div>
                </td>
                <td className="hidden px-5 py-4 text-sm text-gray-700 sm:table-cell">{t(specialty)}</td>
                <td className="px-5 py-4">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium sm:rounded-full",
                      schedule === "regularOpd"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-brand-red/10 text-brand-red",
                    )}
                  >
                    {schedule === "regularOpd" ? <CalendarDays size={13} /> : <CalendarClock size={13} />}
                    {t(schedule)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex flex-col gap-3 border-t border-gray-100 bg-brand-light px-5 py-4 text-sm text-gray-700 md:flex-row md:items-center md:justify-between">
          <p>
            {t.rich("note", {
              notices: (chunks) => (
                <Link href="/notices" className="font-semibold text-brand hover:underline">
                  {chunks}
                </Link>
              ),
            })}
          </p>
          <div className="flex shrink-0 gap-2">
            <a href={`tel:${siteConfig.phone}`} className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 font-semibold text-brand shadow-sm hover:bg-brand hover:text-white">
              <Phone size={14} /> {siteConfig.phone}
            </a>
            <a href={`tel:${siteConfig.mobile}`} className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 font-semibold text-brand shadow-sm hover:bg-brand hover:text-white">
              <Phone size={14} /> {siteConfig.mobile}
            </a>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
