import CtaBand from "@/components/shared/cta-band";
import PageHeader, { pageMetadata } from "@/components/shared/page-header";
import DepartmentSection from "@/components/website/home/department-section";
import VisitingScheduleSection from "@/components/website/home/visiting-schedule-section";

export const generateMetadata = () => pageMetadata("departments");

export default function DepartmentsPage() {
  return (
    <>
      <PageHeader page="departments" />
      <DepartmentSection />
      <VisitingScheduleSection />
      <CtaBand />
    </>
  );
}
