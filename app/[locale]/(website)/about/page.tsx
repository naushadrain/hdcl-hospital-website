import CtaBand from "@/components/shared/cta-band";
import PageHeader, { pageMetadata } from "@/components/shared/page-header";
import DoctorSection from "@/components/website/home/doctor-section";
import HospitalOverview from "@/components/website/home/hospital-overview";
import WelcomeSection from "@/components/website/home/welcome-section";
import WhyChooseUs from "@/components/website/home/why-choose-us";

export const generateMetadata = () => pageMetadata("about");

export default function AboutPage() {
  return (
    <>
      <PageHeader page="about" />
      <WelcomeSection />
      <HospitalOverview />
      <WhyChooseUs />
      <DoctorSection />
      <CtaBand />
    </>
  );
}
