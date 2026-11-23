import CtaBand from "@/components/shared/cta-band";
import PageHeader, { pageMetadata } from "@/components/shared/page-header";
import DoctorSection from "@/components/website/home/doctor-section";
import VisitingScheduleSection from "@/components/website/home/visiting-schedule-section";

export const generateMetadata = () => pageMetadata("doctors");

export default function DoctorsPage() {
  return (
    <>
      <PageHeader page="doctors" />
      <DoctorSection />
      <VisitingScheduleSection />
      <CtaBand />
    </>
  );
}
